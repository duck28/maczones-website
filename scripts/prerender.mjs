import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = path.resolve(import.meta.dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const rawTemplate = await fs.readFile(path.join(distDir, "index.html"), "utf8");
const ssrModuleUrl = pathToFileURL(path.join(ssrDir, "entry-prerender.js")).href;
const { renderHome, renderNotFound, generateMarkdown } = await import(ssrModuleUrl);

const homeHtml = rawTemplate.replace('<div id="root"></div>', `<div id="root">${renderHome()}</div>`);
await fs.writeFile(path.join(distDir, "index.html"), homeHtml, "utf8");
console.log("Prerendered / -> dist/index.html");

const notFoundHtml = rawTemplate
  .replace(/<title>[\s\S]*?<\/title>/, "<title>404 — Page Not Found | Zonesmith</title>")
  .replace('<div id="root"></div>', `<div id="root">${renderNotFound()}</div>`);
await fs.writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");
console.log("Prerendered 404 -> dist/404.html");

const { llmsTxt, llmsFullTxt, indexMd } = generateMarkdown();
await fs.writeFile(path.join(distDir, "llms.txt"), llmsTxt, "utf8");
await fs.writeFile(path.join(distDir, "llms-full.txt"), llmsFullTxt, "utf8");
await fs.mkdir(path.join(distDir, "md"), { recursive: true });
await fs.writeFile(path.join(distDir, "md", "index.md"), indexMd, "utf8");
console.log("Generated dist/llms.txt, dist/llms-full.txt, dist/md/index.md");

await fs.rm(ssrDir, { recursive: true, force: true });
