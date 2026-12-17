import { useEffect, useState } from 'react'
import { work } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const ratios = {
  'Kyu Architecture': 'aspect-[6/5]',
  'Wild Comport': 'aspect-[3/4]',
  'Ospace Living': 'aspect-square',
  'Vantge Systems': 'aspect-square',
}

const details = {
  'Kyu Architecture':
    'A digital identity and WebGL experience for a Kyoto architecture studio — real-time 3D walkthroughs, material studies, and a portfolio that behaves like the buildings it shows.',
  'Wild Comport':
    'E-commerce experience for a botanical skincare label. Editorial product storytelling, subscription flows, and a checkout that lifted repeat orders.',
  'Ospace Living':
    'Brand strategy and identity for a modular living startup — naming, visual system, and launch campaign across print and digital.',
  'Vantge Systems':
    'SaaS product design for an operations platform — design system, dashboard UX, and a component library the in-house team still builds on.',
}

function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="group cursor-pointer"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      data-cursor="View"
      onKeyDown={(e) => e.key === 'Enter' && onOpen(project)}
    >
      <div className="relative overflow-hidden rounded-card">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`${ratios[project.title]} w-full object-cover saturate-[0.8] transition duration-700 group-hover:scale-[1.05] group-hover:saturate-100`}
        />
        <span className="absolute right-4 bottom-4 flex size-11 translate-y-2 items-center justify-center rounded-full bg-accent text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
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
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
        <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase backdrop-blur">
          View case
        </span>
      </div>

      <div className="hairline mt-5 flex items-start justify-between gap-4 border-t pt-4">
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-1 text-[13px] text-olive">{project.category}</p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="flex items-center gap-4 text-[10px] font-medium tracking-[0.14em] text-taupe uppercase">
            <span>{project.tag}</span>
            <span>{project.year}</span>
          </div>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [kyu, wild, ospace, vantge] = work.projects
  const filters = ['All', ...new Set(work.projects.map((p) => p.tag))]
  const filtered =
    filter === 'All' ? work.projects : work.projects.filter((p) => p.tag === filter)

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const step = (dir) => {
    const i = work.projects.findIndex((p) => p.title === selected.title)
    const next = (i + dir + work.projects.length) % work.projects.length
    setSelected(work.projects[next])
  }

  return (
    <section id="work" className="relative overflow-hidden bg-[#eef0e4]">
      <div className="relative mx-auto max-w-[1320px] px-6 py-20 md:px-12 md:py-28">
        <SectionHeading sans={work.titleSans} serif={work.titleSerif} cta={work.cta} href="#work" />

        {/* Filters */}
        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  filter === f
                    ? 'bg-ink text-white'
                    : 'bg-white/60 text-olive hover:bg-white hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {filter === 'All' ? (
          <>
            <div className="mt-14 flex flex-col gap-14 md:flex-row md:gap-6">
              <Reveal className="md:w-[58%]">
                <ProjectCard project={kyu} onOpen={setSelected} />
              </Reveal>
              <Reveal delay={140} className="md:w-[42%]">
                <ProjectCard project={wild} onOpen={setSelected} />
              </Reveal>
            </div>

            <div aria-hidden className="relative z-0 mt-8 h-[13.5vw] max-h-56 min-h-24 select-none">
              <span className="absolute top-0 -left-[1vw] text-[clamp(6rem,19vw,18rem)] leading-[0.82] font-semibold tracking-[-0.045em] whitespace-nowrap text-ink/6">
                Projects
              </span>
            </div>

            <div className="relative z-10 -mt-[2.5vw] flex flex-col gap-14 md:flex-row md:gap-6">
              <Reveal className="md:w-[42%]">
                <ProjectCard project={ospace} onOpen={setSelected} />
              </Reveal>
              <Reveal delay={140} className="md:w-[58%]">
                <ProjectCard project={vantge} onOpen={setSelected} />
              </Reveal>
            </div>
          </>
        ) : (
          <div key={filter} className="mt-14 grid gap-10 sm:grid-cols-2">
            {filtered.map((project, i) => (
              <Reveal key={project.title} delay={i * 110}>
                <ProjectCard project={project} onOpen={setSelected} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Case-study modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} case study`}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/70 p-3 backdrop-blur-sm sm:items-center md:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] bg-cream"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selected.image}
                alt={selected.title}
                className="aspect-[16/9] w-full object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-accent"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="h-5 w-5">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.14em] text-taupe uppercase">
                <span className="rounded-full bg-accent px-3 py-1 text-white">{selected.tag}</span>
                <span>{selected.year}</span>
                <span>{selected.category}</span>
              </div>
              <h3 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">{selected.title}</h3>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-olive">
                {details[selected.title]}
              </p>

              <div className="mt-10 flex items-center justify-between border-t border-ink/10 pt-6">
                <button
                  onClick={() => step(-1)}
                  className="text-sm font-medium text-olive transition-colors hover:text-accent"
                >
                  ← Previous
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
                >
                  Start yours
                </a>
                <button
                  onClick={() => step(1)}
                  className="text-sm font-medium text-olive transition-colors hover:text-accent"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
