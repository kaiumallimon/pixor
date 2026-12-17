import { useEffect, useState } from 'react'
import { services } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Services() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      const r = document.querySelector('[data-autocycle="'+path.split('/')[-1].replace('.jsx','').lower()+'"]')?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      setActive((a) => (a + 1) % services.items.length)
    }, 4000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section id="services" className="relative bg-white">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-12 md:py-28">
        <SectionHeading sans={services.titleSans} serif={services.titleSerif} cta={services.cta} />

        <div
          className="mt-16 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:flex"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {services.items.map((service, i) => {
            const isActive = i === active
            return (
              <Reveal key={service.title} delay={i * 110} className={`h-full transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] xl:min-w-0 ${isActive ? 'xl:flex-[1.6]' : 'xl:flex-1'}`}>
                <article
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`${service.title} service`}
                  onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
                  className={`relative flex h-full min-h-80 cursor-pointer flex-col overflow-hidden rounded-card p-7 transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] xl:min-h-[30rem] ${
                    isActive ? 'bg-accent text-white' : 'bg-sage hover:bg-sage-deep/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`font-display text-lg ${isActive ? 'text-white/80' : 'text-olive'}`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`flex size-10 items-center justify-center rounded-full border transition-all duration-500 ${
                        isActive
                          ? 'rotate-45 border-white/40 bg-white text-accent'
                          : 'border-accent/50 text-accent'
                      }`}
                    >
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
                    </span>
                  </div>

                  <h3
                    className={`text-[1.65rem] leading-tight font-semibold tracking-[-0.02em] transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'mt-8' : 'mt-auto pt-10'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <div
                    className={`grid transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-2 pt-6">
                        {service.tags.map((tag, t) => (
                          <span
                            key={tag}
                            className="service-pop rounded-full border border-white/40 px-3 py-1 text-[11px] font-medium tracking-wide"
                            style={{ animationDelay: `${t * 70}ms` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <ul className="mt-8 space-y-2.5">
                        {service.points.map((point, p) => (
                          <li
                            key={point}
                            className="service-pop flex items-center gap-2.5 text-sm"
                            style={{ animationDelay: `${150 + p * 80}ms` }}
                          >
                            <span className="size-1.5 rounded-full bg-white" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-8 flex items-center gap-2">
          {services.items.map((service, i) => (
            <button
              key={service.title}
              aria-label={`Show ${service.title}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? 'w-10 bg-accent' : 'w-2 bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
          <span className="ml-4 text-[13px] text-taupe">
            {services.items[active].title} — hover or tap to explore
          </span>
        </div>
      </div>
    </section>
  )
}
