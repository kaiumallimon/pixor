import { manifesto } from '../data/content'
import Reveal from './Reveal'
import CountUp from './CountUp'
import BlurText from './BlurText'

export default function Manifesto() {
  return (
    <section id="studio" className="relative bg-paper">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-12 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="label flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-accent" />
              {manifesto.label}
            </p>
          </Reveal>

          <BlurText
            text={manifesto.statement}
            delay={55}
            className="text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.25] font-medium tracking-[-0.02em]"
          />
        </div>

        <Reveal delay={100}>
          <dl className="hairline mt-20 grid grid-cols-2 gap-10 border-t pt-10 lg:grid-cols-4">
            {manifesto.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-2 block text-[13px] text-olive">{stat.label}</dt>
                <dd className="order-1 text-5xl font-semibold tracking-[-0.03em] tabular-nums md:text-6xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {manifesto.images.map((src, i) => (
            <Reveal key={src} delay={i * 140}>
              <div className="group overflow-hidden rounded-card">
                <img
                  src={src}
                  alt="PIXOR team collaborating"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover saturate-[0.75] transition duration-700 group-hover:scale-[1.03] group-hover:saturate-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
