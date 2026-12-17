import { useEffect, useState } from 'react'
import { team } from '../data/content'
import Reveal from './Reveal'
import CountUp from './CountUp'
import SectionHeading from './SectionHeading'

const bios = [
  'Sets the creative bar. Fifteen years turning ambiguous briefs into identities people remember.',
  'Owns systems thinking — grids, tokens, and the rules that let brands scale without breaking.',
  'Turns research into positioning. Every brand decision traces back to a market truth.',
  'Directs motion and film. Believes every transition should earn its frames.',
]

const socials = [
  {
    name: 'LinkedIn',
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
  },
  {
    name: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.73 1.69 4.88 4.88.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.18-1.63 4.73-4.88 4.88-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.73-1.7-4.88-4.88C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.86 2.38 7.11 2.23 8.38 2.17 8.76 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z',
  },
  {
    name: 'X',
    path: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z',
  },
]

export default function Team() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      const r = document.querySelector('[data-autocycle="'+path.split('/')[-1].replace('.jsx','').lower()+'"]')?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      setActive((a) => (a + 1) % team.members.length)
    }, 4000)
    return () => clearInterval(id)
  }, [paused])

  const member = team.members[active]

  return (
    <section data-theme="dark" className="relative bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-12 md:py-28">
        <SectionHeading sans={team.titleSans} serif={team.titleSerif} dark />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="max-w-lg text-[15px] leading-relaxed text-white/60">{team.intro}</p>
          </Reveal>

          <Reveal delay={120}>
            <dl className="flex gap-16 md:justify-end">
              {team.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-5xl font-semibold tracking-[-0.03em] tabular-nums md:text-6xl">
                    <CountUp value={stat.value} />
                  </dd>
                  <dt className="mt-2 text-[13px] text-white/50">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/12 pt-8">
          <h3 className="text-2xl font-medium tracking-[-0.02em]">Leadership</h3>
          <a href="#contact" className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
            Join the team
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>

        <div
          className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {team.members.map((m, i) => {
            const isActive = i === active
            return (
              <Reveal key={m.name} delay={i * 110}>
                <figure
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Show ${m.name}`}
                  onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
                  className="group cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden rounded-card transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'ring-2 ring-accent ring-offset-4 ring-offset-ink' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className={`aspect-[3/4] w-full object-cover transition duration-700 ${
                        isActive ? 'scale-[1.04] saturate-100' : 'saturate-[0.55]'
                      }`}
                    />
                    <span
                      className={`absolute top-4 left-4 font-display text-lg transition-opacity duration-500 ${
                        isActive ? 'text-accent opacity-100' : 'opacity-0'
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <figcaption className="mt-4">
                    <p
                      className={`font-semibold tracking-[-0.01em] transition-colors duration-500 ${
                        isActive ? 'text-accent' : ''
                      }`}
                    >
                      {m.name}
                    </p>
                    <p className="mt-0.5 text-[13px] text-white/50">{m.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>

        {/* Active member detail */}
        <div
          key={member.name}
          className="service-pop mt-12 grid gap-8 rounded-card bg-white/5 p-7 ring-1 ring-white/10 md:grid-cols-[1fr_auto] md:items-center md:p-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div>
            <p className="font-display text-lg text-accent">
              0{active + 1} — {member.role}
            </p>
            <h4 className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{member.name}</h4>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">
              {bios[active]}
            </p>
          </div>
          <div className="flex gap-2.5">
            {socials.map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={`${member.name} on ${social.name}`}
                className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2">
          {team.members.map((m, i) => (
            <button
              key={m.name}
              aria-label={`Show ${m.name}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? 'w-10 bg-accent' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
