// Build step: pre-render every page (homepage and one page per project) into
// static HTML, so each page's text, title and tags are in the HTML itself
// (for Google, Bing, AI assistants and link previews).
// Runs after `vite build` and `vite build --ssr`; see package.json.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { pages } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`);
}

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replace the content="" of one <meta> (or href="" of a <link>) and fail loudly if it is missing.
function setTag(html, pattern, attr, value) {
  const re = new RegExp(`(<${pattern}[^>]*?\\s${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: tag not found: ${pattern}`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

function applyHead(html, head) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(head.title)}</title>`);
  out = setTag(out, 'meta name="description"', 'content', head.description);
  out = setTag(out, 'link rel="canonical"', 'href', head.url);
  out = setTag(out, 'meta property="og:type"', 'content', 'article');
  out = setTag(out, 'meta property="og:url"', 'content', head.url);
  out = setTag(out, 'meta property="og:title"', 'content', head.title);
  out = setTag(out, 'meta property="og:description"', 'content', head.description);
  out = setTag(out, 'meta name="twitter:title"', 'content', head.title);
  out = setTag(out, 'meta name="twitter:description"', 'content', head.description);
  const json = JSON.stringify(head.jsonLd, null, 2).replace(/</g, '\\u003c');
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json">\n${json}\n  </script>`
  );
  return out;
}

for (const page of pages) {
  const appHtml = await page.render();
  let html = template.replace(marker, () => `<div id="root">${appHtml}</div>`);
  if (page.head) html = applyHead(html, page.head);
  const outPath = path.join(distDir, page.file);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  console.log(`prerender: ${page.path.padEnd(22)} ${(appHtml.length / 1024).toFixed(1)} KB -> dist/${page.file}`);
}

await rm(ssrDir, { recursive: true, force: true });
