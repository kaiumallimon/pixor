import { useEffect, useState } from 'react'
import { nav } from '../data/content'
import GradualBlur from './GradualBlur'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [blurProgress, setBlurProgress] = useState(0)
  const [isOverDark, setIsOverDark] = useState(true)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          const y = window.scrollY
          const t = Math.min(Math.max(y / 85, 0), 1)
          setBlurProgress(t * t * (3 - 2 * t))
          let overDark = false
          document.querySelectorAll('[data-theme="dark"]').forEach((el) => {
            const rect = el.getBoundingClientRect()
            if (rect.top <= 45 && rect.bottom >= 35) overDark = true
          })
          setIsOverDark(overDark)
          ticking = false
        })
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <GradualBlur
        position="top"
        height="6.5rem"
        strength={2.8}
        layers={8}
        curve="ease-out"
        tint="rgba(17, 14, 13, 0.45)"
        zIndex={40}
        className="transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ opacity: isOverDark ? blurProgress : 0 }}
      />
      <GradualBlur
        position="top"
        height="6.5rem"
        strength={2.8}
        layers={8}
        curve="ease-out"
        tint="rgba(245, 243, 234, 0.75)"
        zIndex={40}
        className="transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ opacity: isOverDark ? 0 : blurProgress }}
      />

      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${isOverDark && !open ? 'text-white' : 'text-ink'}`}>
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 md:px-12">
          <a
            href="#top"
            className="flex items-center gap-2 font-display text-2xl tracking-[0.04em]"
          >
            <span className="size-2 rounded-full bg-accent" />
            {nav.brand}
          </a>

          <nav className="ml-auto hidden items-center gap-12 pr-12 md:flex">
            {nav.links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium transition-colors hover:text-accent"
              >
                {link}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className={`group hidden h-9 items-center justify-center gap-2 rounded-full border px-4 text-xs font-medium backdrop-blur-md transition-all duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] select-none md:inline-flex ${
              isOverDark
                ? 'border-white/15 bg-white/[0.03] text-white/90 hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                : 'border-ink/15 bg-ink/[0.03] text-ink/90 hover:border-ink/30 hover:bg-ink/[0.08] hover:text-ink'
            }`}
          >
            {nav.cta}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className={`h-3.5 w-3.5 transition-all duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent ${isOverDark ? 'text-white/60' : 'text-ink/60'}`}
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`relative z-[60] flex size-11 items-center justify-center rounded-full border transition-colors duration-500 md:hidden ${open ? 'border-white/25 text-white' : isOverDark ? 'border-white/25' : 'border-ink/15'}`}
          >
            <span
              className={`absolute h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-1'}`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-1'}`}
            />
          </button>
        </div>
      </header>

      {/* Full-screen menu modal — small screens */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        className={`fixed inset-0 z-[55] flex flex-col bg-ink text-white transition-all duration-500 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute top-5 right-6 flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-accent hover:border-accent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
            className="h-5 w-5"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
          {nav.links.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              className={`text-5xl font-semibold tracking-[-0.03em] transition-all duration-500 hover:text-accent ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              {link}
              <span className="font-serif font-normal text-sage-deep italic">.</span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? '420ms' : '0ms' }}
            className={`mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-500 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            {nav.cta}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="h-4 w-4"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </nav>

        <p className="px-8 pb-10 font-display text-2xl tracking-[0.04em] text-white/40">
          {nav.brand}
        </p>
      </div>
    </>
  )
}
