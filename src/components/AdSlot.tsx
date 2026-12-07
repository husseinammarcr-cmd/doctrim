import { useEffect, useRef, useState } from 'react'
import { adsEnabled, pushAd } from '../lib/ads'
import { consent } from '../lib/consent'

type Props = {
  /** AdSense slot id (the numeric id from the ad unit). */
  slot: string
  /** 'auto' lets Google size it; a fixed height keeps layout stable. */
  format?: 'auto' | 'rectangle' | 'horizontal'
  className?: string
  label?: string
}

/**
 * One AdSense unit.
 *
 * Renders nothing at all when ads are not configured or not yet consented —
 * an <ins> with no library behind it is just an empty frame, and the policy
 * promise is that no ad request happens before the visitor agrees.
 */
export default function AdSlot({ slot, format = 'auto', className = '', label = 'Advertisement' }: Props) {
  const ref = useRef<HTMLModElement | null>(null)
  const pushed = useRef(false)
  const [live, setLive] = useState(() => adsEnabled() && consent() === 'granted')

  useEffect(() => {
    if (!adsEnabled()) return
    const sync = () => setLive(consent() === 'granted')
    window.addEventListener('dt:ads-ready', sync)
    window.addEventListener('dt:consent', sync)
    sync()
    return () => {
      window.removeEventListener('dt:ads-ready', sync)
      window.removeEventListener('dt:consent', sync)
    }
  }, [])

  useEffect(() => {
    if (!live || !slot || pushed.current) return
    pushed.current = true
    pushAd()
  }, [live, slot])

  if (!live || !slot) return null

  return (
    <div className={`w-full ${className}`} aria-label={label} role="complementary">
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
