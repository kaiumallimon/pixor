import { useEffect, useState } from 'react'

export default function Preloader() {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    const duration = 1500
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setLeaving(true), 180)
        setTimeout(() => {
          setDone(true)
          document.body.style.overflow = ''
        }, 1050)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = ''
    }
  }, [])

  if (done) return null

  return (
    <div aria-hidden className="fixed inset-0 z-[100]">
      {/* Curtain panels */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-ink transition-transform duration-700 [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] ${
          leaving ? '-translate-y-full' : ''
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-ink transition-transform duration-700 [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] ${
          leaving ? 'translate-y-full' : ''
        }`}
      />

      <div
        className={`relative flex h-full flex-col items-center justify-center transition-opacity duration-300 ${
          leaving ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="flex items-center gap-3 font-display text-5xl tracking-[0.08em] text-white md:text-6xl">
          <span className="size-2.5 animate-pulse rounded-full bg-accent" />
          {'PIXOR'.split('').map((letter, i) => (
            <span
              key={i}
              className="preloader-letter inline-block"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {letter}
            </span>
          ))}
        </p>
        <p className="mt-4 text-[11px] font-medium tracking-[0.3em] text-white/50 uppercase">
          Visual Intelligence
        </p>

        <div className="mt-12 h-0.5 w-56 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: `${count}%` }}
          />
        </div>
        <p className="mt-4 font-display text-lg text-white/70 tabular-nums">{count}%</p>
      </div>
    </div>
  )
}
