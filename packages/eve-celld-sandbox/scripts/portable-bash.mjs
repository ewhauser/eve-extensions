import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

// just-bash 3.6.0's public Bash.exec loses the distinction between a normal
// shell exit and an interpreter failure. The transactional host needs it.
// This build-only patch rethrows the seven typed ExecutionLimitError result
// conversions, plus lexer, stack, and cleanup failures. No upstream package is edited.
// The digest and exact occurrence counts make an upgrade fail closed.
export const portableBash = {
  name: "celld-just-bash-failure-semantics",
  setup(build) {
    build.onLoad(
      { filter: /just-bash\/dist\/bundle\/browser\.js$/ },
      async ({ path }) => {
        let source = await readFile(path, "utf8");
        const digest = createHash("sha256").update(source).digest("hex");
        if (
          digest !==
          "38f1ad1e3283980ecdf68cede8a4eed028c6dff6e8c31793dec1e0af529c446e"
        )
          throw new Error(
            "just-bash portable bundle changed; review the failure-semantics patch before upgrading",
          );
        function replace(before, after, count) {
          if (source.split(before).length - 1 !== count)
            throw new Error(`just-bash patch mismatch: ${before}`);
          source = source.split(before).join(after);
        }
        replace(
          "exitCode:C.EXIT_CODE",
          'exitCode:(()=>{throw new C("celld: interpreter execution limit exceeded","commands")})()',
          7,
        );
        replace(
          "if(w instanceof RangeError)return a(",
          "if(w instanceof RangeError)throw w;if(false)return a(",
          1,
        );
        replace(
          "if(w instanceof In)return a(",
          "if(w instanceof In)throw w;if(false)return a(",
          1,
        );
        replace(
          "try{await r.close()}catch{i={...s,stderr:",
          "try{await r.close()}catch(error){throw error;i={...s,stderr:",
          1,
        );
        return { contents: source, loader: "js" };
      },
    );
  },
};
