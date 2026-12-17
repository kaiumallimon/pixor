import Reveal from './Reveal'
import BlurText from './BlurText'

export default function SectionHeading({ sans, serif, cta, href = '#contact', dark = false }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <h2
        className={`text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] ${
          dark ? 'text-white' : ''
        }`}
      >
        <BlurText as="span" text={sans} delay={70} className="block" />
        <BlurText
          as="span"
          text={serif}
          delay={70}
          startDelay={sans.split(' ').length * 70}
          className={`block font-serif font-normal italic ${dark ? 'text-sage-deep' : 'text-olive'}`}
        />
      </h2>

      {cta && (
        <Reveal delay={120}>
          <a
            href={href}
            className={`group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium text-white transition-colors ${
              dark ? 'bg-white !text-ink hover:bg-accent hover:!text-white' : 'bg-ink hover:bg-accent'
            }`}
          >
            {cta}
            <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </Reveal>
      )}
    </div>
  )
}
