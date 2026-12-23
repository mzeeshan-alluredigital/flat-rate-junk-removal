import { build } from "esbuild";
import { spawnSync } from "node:child_process";
await build({
  entryPoints: [
    "src/pages/home.jsx",
    "src/pages/new-home.jsx",
    "src/components.jsx",
  ],
  outdir: ".build/tests",
  bundle: true,
  splitting: true,
  platform: "node",
  format: "esm",
  packages: "external",
  outExtension: { ".js": ".mjs" },
});
const result = spawnSync(
  process.execPath,
  ["--test", "tests/interactions.test.mjs"],
  { stdio: "inherit" },
);
process.exitCode = result.status ?? 1;
