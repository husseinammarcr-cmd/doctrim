import { useEffect, useRef } from 'react'
import { adsEnabled, pushAd } from '../lib/ads'

type Props = {
  /** AdSense slot id (the numeric id from the ad unit). */
  slot: string
  /** 'auto' lets Google size it; a fixed height keeps layout stable. */
  format?: 'auto' | 'rectangle' | 'horizontal'
  className?: string
  label?: string
}

/**
 * One AdSense unit. Renders nothing at all when ads are not configured, so the
 * page keeps its layout and no empty frame appears.
 */
export default function AdSlot({ slot, format = 'auto', className = '', label = 'Advertisement' }: Props) {
  const ref = useRef<HTMLModElement | null>(null)
  const pushed = useRef(false)

  useEffect(() => {
    if (!adsEnabled() || !slot || pushed.current) return
    pushed.current = true
    pushAd()
  }, [slot])

  if (!adsEnabled() || !slot) return null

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
