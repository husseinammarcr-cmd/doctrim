// IndexNow: tell Bing / Yandex / Seznam that the URLs in the sitemap exist.
// Run after a deploy: node scripts/indexnow.mjs
// The key file must be live at /<key>.txt before this is called.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';

const SITE = (process.env.SITE_URL || 'https://doctrim.com').replace(/\/+$/, '');
const HOST = new URL(SITE).host;
const KEY_FILE = 'public/indexnow.key';
const BATCH = 500;

function key() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  if (existsSync(KEY_FILE)) return readFileSync(KEY_FILE, 'utf8').trim();
  const k = randomBytes(16).toString('hex');
  writeFileSync(KEY_FILE, k + '\n');
  writeFileSync(`public/${k}.txt`, k + '\n');
  console.log(`generated key ${k} → public/${k}.txt (commit both files)`);
  return k;
}

const k = key();
// the key must be served from the site root
if (!existsSync(`public/${k}.txt`)) {
  writeFileSync(`public/${k}.txt`, k + '\n');
  console.log(`wrote public/${k}.txt`);
}

let sitemap = '';
try {
  sitemap = readFileSync('dist/sitemap.xml', 'utf8');
} catch {
  console.error('dist/sitemap.xml missing — build first');
  process.exit(1);
}
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) {
  console.error('no <loc> entries in sitemap');
  process.exit(1);
}

let ok = 0;
for (let i = 0; i < urls.length; i += BATCH) {
  const chunk = urls.slice(i, i + BATCH);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: k,
      keyLocation: `${SITE}/${k}.txt`,
      urlList: chunk,
    }),
  });
  const body = (await res.text()).slice(0, 200);
  console.log(`batch ${i / BATCH + 1}: ${res.status} ${res.statusText} — ${chunk.length} urls ${body ? `· ${body}` : ''}`);
  if (res.ok) ok += chunk.length;
}
console.log(`submitted ${ok}/${urls.length} urls for ${HOST}`);
