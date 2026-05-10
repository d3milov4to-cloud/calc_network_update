import { useEffect, useRef } from 'react'

// Renders an AdSense ad slot. Falls back gracefully if AdSense isn't loaded yet.
export default function AdUnit({ slot, format = 'auto', layout = '' }) {
  const ref = useRef(null)
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID

  useEffect(() => {
    if (!adsenseId || !slot) return
    try {
      // eslint-disable-next-line no-undef
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (e) {
      // Silent — AdSense will retry on its own
    }
  }, [adsenseId, slot])

  // If no AdSense configured yet, render an invisible placeholder
  // so layout doesn't shift when ads activate
  if (!adsenseId || !slot) {
    return <div style={{ minHeight: '90px' }} aria-hidden="true" />
  }

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block', minHeight: '90px' }}
      data-ad-client={adsenseId}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
      {...(layout && { 'data-ad-layout': layout })}
      ref={ref}
    />
  )
}
