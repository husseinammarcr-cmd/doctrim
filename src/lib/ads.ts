/**
 * AdSense wiring.
 *
 * The publisher id and the slot ids come from build-time env vars so the same
 * source builds both an ad-free preview and the monetised site:
 *
 *   VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
 *   VITE_ADSENSE_SLOT_TOOL=1234567890     (below a tool)
 *   VITE_ADSENSE_SLOT_ARTICLE=1234567890  (inside a blog post)
 *
 * With no client id nothing is injected at all — no third-party request, no
 * empty boxes, no layout shift. That is the default for local dev.
 */

const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const ADSENSE_CLIENT = clean(import.meta.env.VITE_ADSENSE_CLIENT)
export const SLOT_TOOL = clean(import.meta.env.VITE_ADSENSE_SLOT_TOOL)
export const SLOT_ARTICLE = clean(import.meta.env.VITE_ADSENSE_SLOT_ARTICLE)

export const adsEnabled = () => /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT)

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

let installed = false

/** Loads the AdSense library once, after the page is interactive. */
export function installAds() {
  if (installed || !adsEnabled() || typeof document === 'undefined') return
  installed = true
  const s = document.createElement('script')
  s.async = true
  s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
  document.head.appendChild(s)
}

/** Queues a single ad unit. Safe to call twice; Google ignores repeat pushes. */
export function pushAd() {
  if (!adsEnabled()) return
  try {
    ;(window.adsbygoogle = window.adsbygoogle || []).push({})
  } catch {
    /* an ad blocker or a blocked script — never let it break the tool */
  }
}
