/**
 * Fails the build when a Markdown link points at an internal URL that does not
 * exist.
 *
 * Two posts linked to each other as `/splitting-a-pdf-for-uploads` instead of
 * `/blog/splitting-a-pdf-for-uploads`, so every visitor and every crawler that
 * followed the "related reading" sentence got a 404. A broken internal link is
 * cheap to publish and expensive to notice, so it is checked here.
 *
 * Routes are derived the same way gen-sitemap.mjs derives them: the tool list
 * from src/lib/tools.ts, the Markdown posts, the static pages, and the Arabic
 * mirrors under /ar.
 */
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const problems = []

const toolSlugs = [...(await readFile(path.join(root, 'src/lib/tools.ts'), 'utf8')).matchAll(/slug:\s*'([^']+)'/g)].map(
  (m) => m[1],
)
const postSlugs = (await readdir(path.join(root, 'src/content/blog')))
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''))

const STATIC_PATHS = ['', 'pdf-tools', 'blog', 'about', 'help', 'contact', 'privacy', 'terms']

const routes = new Set()
for (const p of STATIC_PATHS) routes.add(`/${p}`)
for (const s of toolSlugs) {
  routes.add(`/${s}`)
  routes.add(`/ar/${s}`)
}
for (const s of postSlugs) {
  routes.add(`/blog/${s}`)
  routes.add(`/ar/blog/${s}`)
}
for (const p of ['', 'pdf-tools', 'blog', 'about', 'help', 'contact', 'privacy', 'terms']) routes.add(`/ar/${p}`)

const normalize = (href) => {
  const clean = href.split('#')[0].split('?')[0]
  return clean.length > 1 ? clean.replace(/\/$/, '') : clean
}

async function scan(dir) {
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, file.name)
    if (file.isDirectory()) {
      await scan(full)
      continue
    }
    if (!file.name.endsWith('.md')) continue
    const text = await readFile(full, 'utf8')
    for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) {
      const href = normalize(m[1])
      if (/\.(png|jpg|jpeg|svg|webp|pdf|txt|xml|ico)$/.test(href)) continue
      if (!routes.has(href)) problems.push(`${path.relative(root, full)} → ${href}`)
    }
  }
}

await scan(path.join(root, 'src/content/blog'))

if (problems.length) {
  console.error(`check-links: ${problems.length} broken internal link(s)`)
  for (const p of problems) console.error('  ' + p)
  process.exit(1)
}
console.log(`check-links: all internal Markdown links resolve (${routes.size} routes)`)
