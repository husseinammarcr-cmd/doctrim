/**
 * Writes ads.txt for AdSense (required for full ad revenue) and robots.txt.
 *
 *   ADSENSE_PUB=pub-1234567890123456 SITE_URL=https://example.com npm run ads
 *
 * The publisher ID is committed as the default because the build runs on
 * Cloudflare Pages with no environment variables: without it every deploy
 * deleted ads.txt from dist and the live site lost its AdSense authorisation.
 * Nothing is ever deleted here — an existing ads.txt stays published unless a
 * different publisher ID is supplied.
 */
import { writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = (process.env.SITE_URL || 'https://doctrim.com').replace(/\/$/, '')
const raw = (process.env.ADSENSE_PUB || 'pub-2521379140148689').trim().replace(/^ca-/, '')
const pub = /^pub-\d{10,}$/.test(raw) ? raw : ''

for (const dir of ['public', 'dist']) {
  await mkdir(path.join(root, dir), { recursive: true })
  if (pub) {
    await writeFile(
      path.join(root, dir, 'ads.txt'),
      `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`,
    )
  }
  // No `rm` here: a deploy without the variable used to delete the file that
  // was already published, which silently de-authorised every seller.
  await writeFile(path.join(root, dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
}
console.log(pub ? `ads.txt written for ${pub}` : 'ads.txt skipped (no ADSENSE_PUB)')
console.log(`robots.txt written for ${SITE}`)
