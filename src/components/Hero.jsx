import { hero } from '../data/content'
import Reveal from './Reveal'
import BlurText from './BlurText'
import Dither from './Dither'

const marqueeItems = [
  'Brand Identity',
  'UI/UX Design',
  'Web Development',
  'Motion Direction',
  'Art Direction',
  'Design Systems',
]

export default function Hero() {
  return (
    <section
      data-theme="dark" className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white"
    >
      <Dither />
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 pt-32 pb-16 md:px-12">
        <Reveal>
          <p className="label flex items-center gap-2.5 text-white/60">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {hero.availability}
          </p>
        </Reveal>

        <h1 className="mt-8 text-[clamp(4.5rem,14.5vw,13.5rem)] leading-[0.88] font-semibold tracking-[-0.04em]">
          <BlurText as="span" text={hero.titleSans} delay={160} startDelay={1750} duration={900} className="block text-accent" />
          <BlurText
            as="span"
            text={hero.titleSerif}
            delay={160}
            startDelay={1970}
            duration={900}
            className="block font-serif font-normal text-white italic"
          />
        </h1>

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal delay={200}>
            <p className="max-w-md text-lg leading-relaxed text-white/60">{hero.intro}</p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
              {hero.meta.map((item) => (
                <div key={item.label} className="flex h-12 flex-col justify-center">
                  <p className="label text-white/40">{item.label}</p>
                  <p className="mt-1.5 text-[15px] leading-none font-medium">{item.value}</p>
                </div>
              ))}
              <a
                href="#studio"
                className="group inline-flex items-center gap-2 h-12 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-white"
              >
                {hero.scroll}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden border-y border-white/12 py-5">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span
                className={`text-2xl tracking-[-0.02em] md:text-3xl ${
                  i % 2 ? 'font-serif text-sage-deep italic' : 'font-semibold text-white'
                }`}
              >
                {item}
              </span>
              <span className="size-2 shrink-0 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
