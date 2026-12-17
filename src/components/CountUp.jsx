import { useEffect, useRef, useState } from 'react'

/** Animates a stat value like "04", "40+", "100%", "24/7" counting up on reveal. */
export default function CountUp({ value, duration = 1600, className = '' }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? value
      : null,
  )

  const match = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  const prefix = match?.[1] ?? ''
  const target = match ? parseFloat(match[2]) : 0
  const suffix = match?.[3] ?? ''
  const pad = match && match[2].startsWith('0') && match[2].length > 1 ? match[2].length : 0

  useEffect(() => {
    const el = ref.current
    if (!el || !match) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 4)
          const current = Math.round(target * eased)
          setDisplay(`${prefix}${pad ? String(current).padStart(pad, '0') : current}${suffix}`)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span ref={ref} className={className}>
      {display ?? `${prefix}${pad ? '0'.padStart(pad, '0') : 0}${suffix}`}
    </span>
  )
}
