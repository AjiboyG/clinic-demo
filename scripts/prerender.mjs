import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const ssrEntry = path.join(root, ".ssr", "entry-server.js");
const htmlPath = path.join(root, "docs", "index.html");

const { render } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(htmlPath, "utf8");
const appHtml = render();
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error("Could not find the root placeholder in docs/index.html");
}

const html = template.replace(marker, `<div id="root">${appHtml}</div>`);
fs.writeFileSync(htmlPath, html);
console.log(`Prerendered docs/index.html (${html.length} bytes)`);
