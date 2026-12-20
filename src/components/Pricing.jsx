import { useEffect, useState } from 'react'
import { pricing } from '../data/content'
import Reveal from './Reveal'
import CountUp from './CountUp'

export default function Pricing() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const plan = pricing.plans[active]

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      const r = document.querySelector('[data-autocycle="'+path.split('/')[-1].replace('.jsx','').lower()+'"]')?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      setActive((a) => (a + 1) % pricing.plans.length)
    }, 5000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-[1320px] px-6 pt-8 pb-20 md:px-12 md:pt-12 md:pb-28">
        <p
          aria-hidden
          className="mb-10 text-[clamp(4rem,13.5vw,13rem)] leading-[0.95] font-semibold tracking-[-0.04em] whitespace-nowrap text-ink/6 select-none md:mb-14"
        >
          Pricing.
        </p>

        <div
          className="grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Reveal>
            <div
              className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-col"
              role="tablist"
              aria-label="Pricing plans"
            >
              {pricing.plans.map((item, i) => (
                <button
                  key={item.tab}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`relative overflow-hidden rounded-xl px-4 py-3.5 text-center text-[15px] font-medium tracking-[-0.01em] transition-all duration-500 sm:text-base lg:px-5 lg:py-4 lg:text-left lg:text-lg ${
                    i === active
                      ? 'bg-ink text-white'
                      : 'text-taupe hover:bg-ink/5 hover:text-ink'
                  }`}
                >
                  {item.tab}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <article className="relative overflow-hidden rounded-card bg-ink p-6 text-white sm:p-8 md:p-12">
              <div
                key={plan.tab}
                className="service-pop grid gap-10 md:grid-cols-2 md:gap-12"
              >
                <div>
                  <p className="text-sm text-white/50">{plan.kicker}</p>
                  <p className="mt-3 text-[clamp(2.75rem,12vw,5.5rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                    <CountUp key={plan.price} value={plan.price} duration={700} />
                  </p>

                  <ul className="mt-10 space-y-3.5">
                    {plan.features.map((feature, i) => (
                      <li
                        key={feature}
                        className="service-pop flex items-center gap-3 text-[15px]"
                        style={{ animationDelay: `${120 + i * 70}ms` }}
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden
                            className="h-3 w-3"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start md:items-end md:text-right">
                  <p className="max-w-xs text-[15px] leading-relaxed text-white/60">{plan.note}</p>
                  <a
                    href="#contact"
                    className="group mt-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    {pricing.cta}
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

                  <p className="mt-auto pt-10 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl md:pt-16">
                    {plan.signatureSans}{' '}
                    <span className="font-serif font-normal text-sage-deep italic">
                      {plan.signatureSerif}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
