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

/**
 * Timezones that map to the European Economic Area, the UK, Switzerland and the
 * UK crown dependencies — the places where consent for advertising cookies is
 * required before an ad loads. A heuristic, not a geolocation lookup: it never
 * sends a request, and a wrong answer errs toward asking (stricter), never
 * toward serving.
 */
const CONSENT_REGION_TZ = new Set([
  'Europe/Amsterdam', 'Europe/Andorra', 'Europe/Athens', 'Europe/Berlin', 'Europe/Bratislava',
  'Europe/Brussels', 'Europe/Bucharest', 'Europe/Budapest', 'Europe/Busingen', 'Europe/Copenhagen',
  'Europe/Dublin', 'Europe/Gibraltar', 'Europe/Guernsey', 'Europe/Helsinki', 'Europe/Isle_of_Man',
  'Europe/Jersey', 'Europe/Kaliningrad', 'Europe/Lisbon', 'Europe/Ljubljana', 'Europe/London',
  'Europe/Luxembourg', 'Europe/Madrid', 'Europe/Malta', 'Europe/Monaco', 'Europe/Oslo', 'Europe/Paris',
  'Europe/Podgorica', 'Europe/Prague', 'Europe/Riga', 'Europe/Rome', 'Europe/San_Marino',
  'Europe/Sarajevo', 'Europe/Skopje', 'Europe/Sofia', 'Europe/Stockholm', 'Europe/Tallinn',
  'Europe/Tirane', 'Europe/Vaduz', 'Europe/Vatican', 'Europe/Vienna', 'Europe/Vilnius',
  'Europe/Warsaw', 'Europe/Zagreb', 'Europe/Zurich',
  'Atlantic/Canary', 'Atlantic/Faroe', 'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Arctic/Longyearbyen',
])

/** True where the visitor must be asked before an advertising cookie is set. */
export function inConsentRegion(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    return CONSENT_REGION_TZ.has(tz)
  } catch {
    return false
  }
}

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
