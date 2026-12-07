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

import { consent, inConsentRegion } from './consent'

const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const ADSENSE_CLIENT = clean(import.meta.env.VITE_ADSENSE_CLIENT)
export const SLOT_TOOL = clean(import.meta.env.VITE_ADSENSE_SLOT_TOOL)
export const SLOT_ARTICLE = clean(import.meta.env.VITE_ADSENSE_SLOT_ARTICLE)

export const adsEnabled = () => /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT)

/**
 * Whether an ad may load right now.
 *
 * Outside the consent region ads load straight away — that is how nearly every
 * publisher works, and the privacy policy says so. Inside the EEA, UK and
 * Switzerland nothing is requested until the visitor allows it. A refusal is
 * honoured everywhere, not just in the region that asked.
 */
export const adsAllowed = () =>
  adsEnabled() && consent() !== 'denied' && (!inConsentRegion() || consent() === 'granted')

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

let installed = false

/**
 * Loads the AdSense library once, after the page is interactive.
 *
 * Gated on advertising consent: the script is not created — so no request is
 * made and no cookie can be set — until the visitor allows ads. Granting after
 * the page is already open installs it immediately.
 */
export function installAds() {
  if (installed || !adsEnabled() || typeof document === 'undefined') return
  if (!adsAllowed()) {
    window.addEventListener('dt:consent', () => installAds(), { once: true })
    return
  }
  installed = true
  const s = document.createElement('script')
  s.async = true
  s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
  document.head.appendChild(s)
  document.dispatchEvent(new CustomEvent('dt:ads-ready'))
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
