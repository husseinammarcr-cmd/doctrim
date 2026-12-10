/**
 * Where the browser looks for the DocTrim API.
 *
 * On any deployed host — doctrim.com, www.doctrim.com, *.pages.dev — the answer
 * is "right here": `functions/api/[[path]].js` proxies /api/* to the VPS, so the
 * page only ever talks to its own origin. That removes CORS and the third-party
 * `sslip.io` hostname, which some ISP and DNS filters block outright — the
 * failure users saw as Safari's "Load failed".
 *
 * This used to be keyed off `pages.dev` alone, so the custom domain silently
 * fell back to calling the VPS directly: on a filtered network that is exactly
 * the "Could not reach the server" error the proxy exists to prevent. The rule
 * is now inverted — same origin everywhere, VITE_API_URL only for a local
 * dev/preview server, which is the only place it is needed.
 */
const ENV_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || ''

const host = typeof location !== 'undefined' ? location.hostname : ''
const port = typeof location !== 'undefined' ? location.port : ''

/** Vite dev server, `python -m http.server`, or anything on a non-standard port. */
const IS_LOCAL =
  /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(host) ||
  /\.(local|localhost)$/.test(host) ||
  (port !== '' && port !== '80' && port !== '443')

/** Base URL for API calls; '' means same origin. */
export const API_BASE = IS_LOCAL && ENV_BASE ? ENV_BASE : ''

export function serverConfigured(): boolean {
  // Every deployed build has the /api proxy; a local preview needs VITE_API_URL.
  // A production build counts even when it is served from 127.0.0.1, because
  // scripts/prerender.py renders the production bundle on localhost — without
  // this the prerendered HTML for every server tool said "this tool is on the
  // way", which is what Google indexed.
  return !IS_LOCAL || ENV_BASE.length > 0 || Boolean(import.meta.env.PROD)
}
