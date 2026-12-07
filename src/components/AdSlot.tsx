import { useEffect, useRef, useState } from 'react'
import { adsAllowed, pushAd } from '../lib/ads'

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
 * Renders nothing at all when ads are not configured, or when the visitor is
 * in a region that requires consent and has not given it — an <ins> with no
 * library behind it is just an empty frame.
 */
export default function AdSlot({ slot, format = 'auto', className = '', label = 'Advertisement' }: Props) {
  const ref = useRef<HTMLModElement | null>(null)
  const pushed = useRef(false)
  const [live, setLive] = useState(() => adsAllowed())

  useEffect(() => {
    const sync = () => setLive(adsAllowed())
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
