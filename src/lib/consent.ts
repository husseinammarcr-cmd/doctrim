/**
 * Advertising consent.
 *
 * The privacy policy promises that no advertising cookie is set before the
 * visitor agrees. That promise is only worth anything if the ad script is
 * physically absent until then, so this module is the single switch:
 * `installAds()` refuses to inject anything unless `consent() === 'granted'`.
 *
 * Stored in localStorage, not a cookie: nothing is sent to the server, nothing
 * rides along with requests, and clearing site data resets the choice.
 */

export const CONSENT_KEY = 'dt_ads_consent'

export type Consent = 'granted' | 'denied' | null

export function consent(): Consent {
  if (typeof localStorage === 'undefined') return null
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(v: Exclude<Consent, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, v)
  } catch {
    /* private mode with storage disabled — the banner simply shows again */
  }
  window.dispatchEvent(new CustomEvent('dt:consent', { detail: v }))
}
