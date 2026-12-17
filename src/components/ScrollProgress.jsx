import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
        setVisible(window.scrollY > 400)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={`Back to top — ${Math.round(progress * 100)}% scrolled`}
      className={`group fixed right-5 bottom-6 z-[60] flex flex-col items-center gap-2.5 rounded-full border border-ink/10 bg-white/80 px-2.5 py-3.5 shadow-lg shadow-ink/10 backdrop-blur-md transition-all duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] md:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span className="font-display text-[11px] leading-none text-ink tabular-nums">
        {Math.round(progress * 100)}
      </span>
      <span className="relative block h-16 w-1 overflow-hidden rounded-full bg-ink/10">
        <span
          className="absolute bottom-0 left-0 w-full rounded-full bg-accent transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="h-3.5 w-3.5 text-ink/60 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
