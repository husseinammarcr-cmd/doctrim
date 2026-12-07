/**
 * Writes ads.txt for AdSense (required for full ad revenue) and robots.txt.
 *
 *   ADSENSE_PUB=pub-1234567890123456 SITE_URL=https://example.com npm run ads
 *
 * With no ADSENSE_PUB nothing is written — a placeholder ads.txt is worse than
 * none, because it tells buyers this domain is not authorised.
 */
import { writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = (process.env.SITE_URL || 'https://doctrim.pages.dev').replace(/\/$/, '')
const raw = (process.env.ADSENSE_PUB || '').trim().replace(/^ca-/, '')
const pub = /^pub-\d{10,}$/.test(raw) ? raw : ''

for (const dir of ['public', 'dist']) {
  await mkdir(path.join(root, dir), { recursive: true })
  if (pub) {
    await writeFile(
      path.join(root, dir, 'ads.txt'),
      `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`,
    )
  }
  if (!pub) await rm(path.join(root, dir, 'ads.txt'), { force: true })
  await writeFile(path.join(root, dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
}
console.log(pub ? `ads.txt written for ${pub}` : 'ads.txt skipped (no ADSENSE_PUB)')
console.log(`robots.txt written for ${SITE}`)
