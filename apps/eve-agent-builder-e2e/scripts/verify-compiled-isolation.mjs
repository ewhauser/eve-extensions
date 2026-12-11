import { readFileSync } from "node:fs";

const output = new URL("../.output/.eve/", import.meta.url);
const discovery = JSON.parse(
  readFileSync(new URL("discovery/agent-discovery-manifest.json", output), "utf8"),
);
const entry = readFileSync(new URL("compile/agent-entry.mjs", output), "utf8");
// Read the emitted graph without importing its authored modules.
const serialized = /^export const agentEntry = createAgentEntry\((.*)\);$/m.exec(entry)?.[1];
if (serialized === undefined) throw new Error("Missing Eve compiled agent entry data");
const { hostMetadata, nodes } = JSON.parse(serialized);

const failures = [];
const requiredDisabled = [
  "bash",
  "edit_file",
  "read_file",
  "web_fetch",
  "web_search",
  "write_file",
].sort();
const expectedChildren = ["active-runner", "implementor", "pm", "qa", "test-runner"];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function resourcesOf(node, kind) {
  return node.resources.filter((resource) => resource.kind === kind);
}

function hasSource(node, kind, logicalPath) {
  return resourcesOf(node, kind).some(({ source }) => source.logicalPath === logicalPath);
}

function hasRootInstruction(node) {
  return resourcesOf(node, "instructions").some(({ staticValue }) =>
    staticValue?.content.includes("ROOT_PRIVATE_INSTRUCTION_03"),
  );
}

assert(discovery.kind === "eve-agent-discovery-manifest", "missing Eve discovery manifest");
assert(hostMetadata.diagnosticsSummary.errors === 0, "compiled graph contains errors");
assert(hostMetadata.diagnosticsSummary.warnings === 0, "compiled graph contains warnings");
const root = nodes.__root__;
assert(hasRootInstruction(root), "root instruction canary missing");
assert(hasSource(root, "tool", "tools/root-private.ts"), "root tool canary missing");
assert(hasSource(root, "connection", "connections/root-private-connection.ts"), "root connection canary missing");
assert(hasSource(root, "skill", "skills/root-private/SKILL.md"), "root skill canary missing");
assert(hasSource(root, "sandbox", "sandbox/sandbox.ts"), "root sandbox canary missing");

for (const name of expectedChildren) {
  const nodeId = `subagents/${name}`;
  const child = nodes[nodeId];
  const meta = hostMetadata.nodes[nodeId];
  const diagnostics = discovery.subagents.find(({ subagentId }) => subagentId === name)
    ?.manifest.diagnosticsSummary;
  assert(child !== undefined && meta !== undefined, `declared child ${name} missing`);
  if (child === undefined || meta === undefined) continue;
  assert(diagnostics?.errors === 0, `${name} manifest contains errors`);
  assert(diagnostics?.warnings === 0, `${name} manifest contains warnings`);
  assert(resourcesOf(child, "connection").length === 0, `${name} inherited a root connection`);
  assert(resourcesOf(child, "skill").length === 0, `${name} inherited a root skill`);
  const sandboxes = resourcesOf(child, "sandbox");
  assert(
    sandboxes.length === 1 && sandboxes[0].source.sourceId === "eve:defaults:sandbox.ts",
    `${name} did not retain only Eve's isolated default sandbox`,
  );
  assert(meta.sandboxWorkspaces.length === 0, `${name} inherited a root sandbox workspace`);
  assert(!hasRootInstruction(child), `${name} inherited root instructions`);
  const disabled = meta.sourceComposition.entries
    .filter(({ kind, source }) => kind === "disabled" && source.logicalPath.startsWith("tools/"))
    .map(({ source }) => source.logicalPath.slice("tools/".length, -".ts".length))
    .sort();
  assert(
    JSON.stringify(disabled) === JSON.stringify(requiredDisabled),
    `${name} did not explicitly disable every unmounted Eve framework tool`,
  );
  const tools = resourcesOf(child, "tool");
  assert(
    tools.length === 1 && tools[0].source.logicalPath === "tools/agent-builder.ts" &&
      tools[0].staticValue === undefined,
    `${name} has an unexpected tool source`,
  );
  const mountedInstructions = resourcesOf(child, "instructions")
    .filter(({ staticValue }) => staticValue === undefined);
  const instructionsKind = ["active-runner", "test-runner"].includes(name) ? "saved" : "draft";
  assert(
    mountedInstructions.length === 1 &&
      mountedInstructions[0].source.logicalPath === `instructions/10-${instructionsKind}.ts`,
    `${name} lacks its one saved-context mount`,
  );
  assert(meta.extensionMounts.length === 0, `${name} gained a duplicate extension config mount`);
}

if (failures.length > 0) {
  throw new Error(`Built host isolation verification failed:\n- ${failures.join("\n- ")}`);
}
console.log(`Verified Eve 1.11.0 compiled isolation for ${expectedChildren.join(", ")}.`);
