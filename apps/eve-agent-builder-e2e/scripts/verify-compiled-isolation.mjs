import { readFileSync } from "node:fs";

const output = new URL("../.output/.eve/", import.meta.url);
const discovery = JSON.parse(
  readFileSync(new URL("discovery/agent-discovery-manifest.json", output), "utf8"),
);
const entry = readFileSync(new URL("compile/agent-entry.mjs", output), "utf8");
// Read the emitted graph without importing its authored modules.
const serialized = /^export const agentEntryData = (.*);$/m.exec(entry)?.[1];
if (serialized === undefined) throw new Error("Missing Eve compiled agent entry data");
const { hostMetadata, nodeSlots, staticResources } = JSON.parse(serialized);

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

function hasRootInstruction(nodeId, node) {
  return node.instructions.some(({ kind, sourceId }) => {
    if (kind !== "static") return false;
    const key = nodeId === "__root__" ? sourceId : `${nodeId}::${sourceId}`;
    return staticResources[key]?.content.includes("ROOT_PRIVATE_INSTRUCTION_03");
  });
}

function isDisabledTool(meta, node, name) {
  const sourceId = node.tools[name];
  const binding = meta.bindings[sourceId];
  const path = binding?.backing.sourcePath;
  if (binding?.owner.kind !== "application" || !path?.startsWith("eve-app-root:agent/")) {
    return false;
  }
  const source = readFileSync(new URL(`../${path.slice("eve-app-root:".length)}`, import.meta.url), "utf8");
  return /^export default disableTool\(\);$/m.test(source);
}

assert(discovery.kind === "eve-agent-discovery-manifest", "missing Eve discovery manifest");
assert(hostMetadata.diagnosticsSummary.errors === 0, "compiled graph contains errors");
assert(hostMetadata.diagnosticsSummary.warnings === 0, "compiled graph contains warnings");
const root = nodeSlots.__root__;
assert(hasRootInstruction("__root__", root), "root instruction canary missing");
assert(root.tools["root-private"] === "tools/root-private.ts", "root tool canary missing");
assert(root.connections["root-private-connection"] === "connections/root-private-connection.ts", "root connection canary missing");
assert(root.skills["root-private"]?.sourceId === "skills/root-private/SKILL.md", "root skill canary missing");
assert(root.sandboxSourceId === "sandbox/sandbox.ts", "root sandbox canary missing");

for (const name of expectedChildren) {
  const nodeId = `subagents/${name}`;
  const child = nodeSlots[nodeId];
  const meta = hostMetadata.nodes[nodeId];
  const diagnostics = discovery.subagents.find(({ subagentId }) => subagentId === name)
    ?.manifest.diagnosticsSummary;
  assert(child !== undefined && meta !== undefined, `declared child ${name} missing`);
  if (child === undefined || meta === undefined) continue;
  assert(diagnostics?.errors === 0, `${name} manifest contains errors`);
  assert(diagnostics?.warnings === 0, `${name} manifest contains warnings`);
  assert(Object.keys(child.connections).length === 0, `${name} inherited a root connection`);
  assert(Object.keys(child.skills).length === 0, `${name} inherited a root skill`);
  assert(
    child.sandboxSourceId === "eve:defaults:sandbox.ts",
    `${name} did not retain only Eve's isolated default sandbox`,
  );
  assert(meta.sandboxWorkspaces.length === 0, `${name} inherited a root sandbox workspace`);
  assert(!hasRootInstruction(nodeId, child), `${name} inherited root instructions`);
  const toolNames = Object.keys(child.tools);
  const disabled = toolNames.filter((tool) => isDisabledTool(meta, child, tool)).sort();
  assert(
    JSON.stringify(disabled) === JSON.stringify(requiredDisabled),
    `${name} did not explicitly disable every unmounted Eve framework tool`,
  );
  assert(
    toolNames.length === requiredDisabled.length + 1 &&
      child.tools["agent-builder"] === "tools/agent-builder.ts",
    `${name} has an unexpected tool source`,
  );
  const mountedInstructions = child.instructions.filter(({ kind }) => kind === "module");
  const instructionsKind = ["active-runner", "test-runner"].includes(name) ? "saved" : "draft";
  assert(
    mountedInstructions.length === 1 &&
      mountedInstructions[0].sourceId === `instructions/10-${instructionsKind}.ts`,
    `${name} lacks its one saved-context mount`,
  );
  assert(meta.extensionMounts.length === 0, `${name} gained a duplicate extension config mount`);
}

if (failures.length > 0) {
  throw new Error(`Built host isolation verification failed:\n- ${failures.join("\n- ")}`);
}
console.log(`Verified Eve 1.27.0 compiled isolation for ${expectedChildren.join(", ")}.`);
