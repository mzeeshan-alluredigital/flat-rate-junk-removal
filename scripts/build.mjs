import fs from "node:fs/promises";
import { build } from "vite";
import metadata from "../src/page-meta.json" with { type: "json" };
await build({ base: "/", build: { target: "es2022", manifest: true } });
await build({
  build: {
    ssr: "src/server.jsx",
    outDir: ".build/server",
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "server.mjs" } },
  },
});
const { render } = await import("../.build/server/server.mjs");
const manifest = JSON.parse(
  await fs.readFile("dist/.vite/manifest.json", "utf8"),
);
const entry = manifest["index.html"];
for (const [key, meta] of Object.entries(metadata)) {
  const directory =
    "dist" + (meta.route === "/" ? "" : meta.route.slice(0, -1));
  await fs.mkdir(directory, { recursive: true });
  const html = `<!doctype html><html lang="en"><head>${meta.head}<meta name="generator" content="React 19.3.1"><link rel="modulepreload" href="/${entry.file}"></head><body${meta.bodyClass ? ` class="${meta.bodyClass}"` : ""}><div id="root" style="display:contents">${render(key)}</div><script type="module" src="/${entry.file}"></script></body></html>`;
  await fs.writeFile(directory + "/index.html", html);
  for (const alias of meta.aliases || []) {
    const aliasDirectory = "dist" + alias.replace(/\/$/, "");
    await fs.mkdir(aliasDirectory, { recursive: true });
    await fs.writeFile(aliasDirectory + "/index.html", html);
  }
}
console.log(`Prerendered ${Object.keys(metadata).length} React pages.`);
