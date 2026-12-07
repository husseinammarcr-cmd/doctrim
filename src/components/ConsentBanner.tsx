import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { adsEnabled } from '../lib/ads'
import { consent, inConsentRegion, setConsent } from '../lib/consent'

/**
 * Shown once, before any ad script exists in the document.
 *
 * Only rendered in the EEA, the UK and Switzerland, and only when an ad is
 * actually configured. Everywhere else ads load without a prompt, which is what
 * the privacy policy now says. "Essential only" is a real decision here: it
 * keeps the ad library off the page entirely rather than pretending to disable
 * personalisation.
 */
export default function ConsentBanner() {
  const { t, href } = useI18n()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!adsEnabled()) return
    const ask = () => setOpen(true)
    if (inConsentRegion() && consent() === null) setOpen(true)
    window.addEventListener('dt:consent-open', ask)
    return () => window.removeEventListener('dt:consent-open', ask)
  }, [])

  if (!open) return null

  const decide = (v: 'granted' | 'denied') => {
    setConsent(v)
    setOpen(false)
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t('consent.title', 'Cookies and advertising')}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white/95 backdrop-blur"
    >
      <div className="container-x flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[62ch] text-[14px] leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">{t('consent.title', 'Cookies and advertising')}. </span>
          {t(
            'consent.body',
            'DocTrim ads are served by Google. Advertising cookies are set only if you allow them. Nothing else on the site tracks you, and the tools work exactly the same either way.'
          )}{' '}
          <Link to={href('/privacy')} className="font-semibold text-brand hover:underline">
            {t('consent.more', 'Privacy policy')}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide('denied')}
            className="rounded-lg border border-line px-4 py-2 text-[14px] font-semibold text-ink hover:bg-surface"
          >
            {t('consent.essential', 'Essential only')}
          </button>
          <button
            type="button"
            onClick={() => decide('granted')}
            className="rounded-lg bg-brand px-4 py-2 text-[14px] font-semibold text-white hover:opacity-90"
          >
            {t('consent.allow', 'Allow ads')}
          </button>
        </div>
      </div>
    </div>
  )
}
