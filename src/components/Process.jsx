import { useEffect, useState } from 'react'
import { process } from '../data/content'
import Reveal from './Reveal'
import BlurText from './BlurText'

const icons = [
  <svg key="define" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-7">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="0.5" fill="currentColor" />
  </svg>,
  <svg key="build" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-7">
    <path d="M12 3 21 8l-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </svg>,
  <svg key="test" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-7">
    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
    <path d="M20 3v4h-4" />
  </svg>,
]

const tags = [
  ['Research', 'Strategy', 'Roadmap'],
  ['Design', 'Development', 'Systems'],
  ['Testing', 'Iteration', 'Launch'],
]

export default function Process() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      const r = document.querySelector('[data-autocycle="'+path.split('/')[-1].replace('.jsx','').lower()+'"]')?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      setActive((a) => (a + 1) % process.steps.length)
    }, 4000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section className="relative bg-paper">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="label flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-accent" />
              {process.label}
            </p>
          </Reveal>
          <h2 className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            <BlurText as="span" text="How we" delay={70} className="block" />
            <BlurText
              as="span"
              text="work together."
              delay={70}
              startDelay={140}
              className="block font-serif font-normal text-olive italic"
            />
          </h2>
          <Reveal delay={200}>
            <a
              href="#services"
              className="group mt-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-accent"
            >
              {process.cta}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </Reveal>
        </div>

        <div
          className="flex flex-col gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {process.steps.map((step, i) => {
            const isActive = i === active
            return (
              <Reveal key={step.title} delay={i * 110}>
                <article
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`cursor-pointer overflow-hidden rounded-card p-7 transition-colors duration-500 md:p-9 ${
                    isActive ? 'bg-ink text-white' : 'bg-white hover:bg-sage'
                  }`}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-display text-lg ${isActive ? 'text-accent' : 'text-taupe'}`}
                      >
                        0{i + 1}
                      </span>
                      <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                        {step.title}
                      </h3>
                    </div>
                    <span className={isActive ? 'text-accent' : 'text-olive'}>{icons[i]}</span>
                  </div>

                  <div
                    className={`grid transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`max-w-xl pt-6 text-[15px] leading-relaxed ${
                          isActive ? 'text-white/65' : 'text-olive'
                        }`}
                      >
                        {step.text}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-6">
                        {tags[i].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium tracking-wide"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
