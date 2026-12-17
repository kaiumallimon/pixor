import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const CARD = 400
const GAP = 20

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)
  const max = testimonials.items.length - 3

  const move = useCallback(
    (dir) => setIndex((i) => Math.min(max, Math.max(0, i + dir))),
    [max],
  )

  // Autoplay — pauses on hover, touch, or drag
  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      const r = document.querySelector('[data-autocycle="testimonials"]')?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      setIndex((i) => (i >= max ? 0 : i + 1))
    }, 5500)
    return () => clearInterval(id)
  }, [paused, max])

  const onPointerDown = (e) => {
    drag.current = { startX: e.clientX, moved: false }
    setDragging(true)
    setPaused(true)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.startX
    if (Math.abs(dx) > 4) drag.current.moved = true
    setDragX(dx)
  }
  const endDrag = () => {
    if (!drag.current) return
    if (dragX < -60) move(1)
    else if (dragX > 60) move(-1)
    drag.current = null
    setDragging(false)
    setDragX(0)
    setPaused(false)
  }

  return (
    <section data-autocycle="testimonials" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-12 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading sans={testimonials.titleSans} serif={testimonials.titleSerif} />
          <Reveal delay={120}>
            <div className="flex items-center gap-5">
              <p className="text-sm font-medium text-taupe tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(testimonials.items.length).padStart(2, '0')}
              </p>
              <div className="flex gap-3">
                {[
                  { dir: -1, label: 'Previous testimonial', path: 'M19 12H5m7 7-7-7 7-7' },
                  { dir: 1, label: 'Next testimonial', path: 'M5 12h14m-7-7 7 7-7 7' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    aria-label={btn.label}
                    onClick={() => move(btn.dir)}
                    disabled={btn.dir < 0 ? index === 0 : index === max}
                    className="flex size-12 items-center justify-center rounded-full border border-ink/15 transition-colors hover:border-accent hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/15 disabled:hover:bg-transparent disabled:hover:text-ink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="h-5 w-5"
                    >
                      <path d={btn.path} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            className="mt-16 cursor-grab overflow-hidden active:cursor-grabbing"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false)
              endDrag()
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(1)
              if (e.key === 'ArrowLeft') move(-1)
            }}
          >
            <div
              className={`flex gap-5 ${dragging ? '' : 'transition-transform duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] will-change-transform'}`}
              style={{
                transform: `translateX(calc(-${index} * (min(${CARD}px, 85vw) + ${GAP}px) + ${dragX}px))`,
              }}
            >
              {testimonials.items.map((item, i) => (
                <article
                  key={item.name}
                  aria-hidden={i < index || i > index + 2}
                  className={`flex w-[min(400px,85vw)] shrink-0 flex-col rounded-card bg-white p-8 transition-all duration-700 select-none md:p-10 ${
                    i === index ? 'ring-1 ring-accent/40' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex gap-0.5 text-accent" aria-label={`Rated ${item.rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, s) => (
                        <svg key={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-4 w-4">
                          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
                        </svg>
                      ))}
                    </span>
                    <span className="text-sm font-semibold">{item.rating}</span>
                  </div>

                  <blockquote className="mt-6 text-lg leading-relaxed font-medium tracking-[-0.01em]">
                    “{item.quote}”
                  </blockquote>

                  <footer className="mt-auto border-l-2 border-accent pl-4">
                    <p className="pt-10 text-[15px] font-semibold">{item.name}</p>
                    <p className="text-[13px] text-olive">{item.role}</p>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Progress dots */}
        <div className="mt-10 flex items-center gap-2">
          {testimonials.items.map((item, i) => (
            <button
              key={item.name}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === index ? 'w-10 bg-accent' : 'w-2 bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
          <span className="ml-4 text-[13px] text-taupe">Drag, swipe, or use arrow keys</span>
        </div>
      </div>
    </section>
  )
}
