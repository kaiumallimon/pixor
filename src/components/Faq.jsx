import { useState } from 'react'
import { faq } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="relative">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Reveal>
            <p className="label mb-8 flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-accent" />
              {faq.label}
            </p>
          </Reveal>
          <SectionHeading sans={faq.titleSans} serif={faq.titleSerif} />
          <Reveal delay={120}>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-olive">
              Everything you need to know about how we work. Have more questions you can ask
              anytime.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-accent"
            >
              Contact Us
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

        <div className="flex flex-col gap-3">
          {faq.items.map((item, i) => {
            const isOpen = i === open
            return (
              <Reveal key={item.question} delay={i * 80}>
                <div
                  className={`rounded-card transition-colors duration-500 ${
                    isOpen ? 'bg-accent text-white' : 'bg-white'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                  >
                    <span className="text-[17px] font-semibold tracking-[-0.01em]">
                      {item.question}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-7 pb-7 text-[15px] leading-relaxed text-white/85">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
