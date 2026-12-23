import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { parse } from "parse5";
import meta from "../src/page-meta.json" with { type: "json" };
const walk = (node, fn) => {
  fn(node);
  node.childNodes?.forEach((n) => walk(n, fn));
};
for (const [key, page] of Object.entries(meta)) {
  const file = path.join("dist", page.route, "index.html");
  const html = fs.readFileSync(file, "utf8"),
    doc = parse(html);
  let h1 = 0,
    form = 0,
    legacy = 0;
  const ids = new Set();
  walk(doc, (n) => {
    if (n.tagName === "h1") h1++;
    if (n.tagName === "form") form++;
    const attr = Object.fromEntries(
      n.attrs?.map((a) => [a.name, a.value]) || [],
    );
    if (attr.id) {
      assert(!ids.has(attr.id), `${key}: duplicate id ${attr.id}`);
      ids.add(attr.id);
    }
    if (n.tagName === "script" && !attr.type) legacy++;
    if (["img", "script", "link", "source"].includes(n.tagName)) {
      const url = attr.src || attr.href;
      if (url?.startsWith("/") && !url.startsWith("//"))
        assert(
          fs.existsSync("dist" + url.split("?")[0]),
          `${key}: missing local resource ${url}`,
        );
    }
  });
  assert.equal(h1, 1, `${key}: one heading`);
  assert.equal(form, 1, `${key}: one quote form`);
  assert.equal(legacy, 0, `${key}: no legacy scripts`);
  assert(html.includes("React 19.3.1"));
  assert(!html.includes("dangerouslySetInnerHTML"));
  console.log(
    `✓ ${page.route} — prerendered content, form, metadata and local resources`,
  );
}
const react = JSON.parse(
  fs.readFileSync("node_modules/react/package.json"),
).version;
const dom = JSON.parse(
  fs.readFileSync("node_modules/react-dom/package.json"),
).version;
assert.equal(react, "19.3.1");
assert.equal(dom, react);
console.log(`✓ React and React DOM ${react}`);
