// Runs after `vite build`. Writes each page's HTML into dist, so search engines
// and AI crawlers can read the text and links without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dist = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const { render, PAGES, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, value) {
  if (html.match(new RegExp(pattern, "g"))?.length !== 1)
    throw new Error(`Expected exactly one match for ${pattern} in index.html`);
  return html.replace(pattern, (_, before, after) => before + value + after);
}

for (const page of PAGES) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE_URL + page.path;

  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, title);
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, description);
  for (const tag of ['property="og', 'name="twitter']) {
    html = replaceOnce(html, new RegExp(`(<meta ${tag}:title" content=")[^"]*(")`), title);
    html = replaceOnce(html, new RegExp(`(<meta\\s+${tag}:description"\\s+content=")[^"]*(")`), description);
  }

  const body = render(page.path);
  if (!body.includes("<main")) throw new Error(`${page.path} rendered without content`);
  html = replaceOnce(html, /(<div id="root">)(<\/div>)/, body);

  const file = path.join(dist, page.path, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

await rm(ssrDir, { recursive: true });
console.log(`Prerendered ${PAGES.length} pages.`);
