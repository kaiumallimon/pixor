import { useEffect, useRef, useState } from 'react'

// PIXOR cursor: a pixel square with a dither-particle trail,
// expanding into a rotating Tiny5 "PIXOR • VIEW •" disc over projects.
export default function Cursor() {
  const canvasRef = useRef(null)
  const squareRef = useRef(null)
  const [label, setLabel] = useState('')
  const [onAccent, setOnAccent] = useState(false)
  const [hoveringUi, setHoveringUi] = useState(false)
  const stateRef = useRef({ label: '', onAccent: false })
  useEffect(() => {
    stateRef.current = { label, onAccent, hoveringUi }
  }, [label, onAccent, hoveringUi])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    document.documentElement.classList.add('custom-cursor')

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const pos = { x: -100, y: -100 }
    const smooth = { x: -100, y: -100 }
    let particles = []
    let lastSpawn = { x: -100, y: -100 }
    let hovering = false
    let raf

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      hovering = Boolean(
        e.target.closest('a, button, [role="button"], input, textarea, select, label'),
      )
      setHoveringUi(hovering)
      const labelled = e.target.closest('[data-cursor]')
      setLabel(labelled ? labelled.dataset.cursor : '')
      let accent = Boolean(e.target.closest('[data-cursor-surface="accent"]'))
      let node = e.target
      while (node && node !== document.body) {
        const bg = getComputedStyle(node).backgroundColor
        const m = bg.match(/rgba?\((\d+), (\d+), (\d+)/)
        if (m && +m[1] > 170 && +m[2] < 130 && +m[3] < 110) {
          accent = true
          break
        }
        node = node.parentElement
      }
      setOnAccent(accent)

      // Spawn dither pixels along the path
      const dx = pos.x - lastSpawn.x
      const dy = pos.y - lastSpawn.y
      if (dx * dx + dy * dy > 90) {
        lastSpawn = { ...pos }
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: pos.x + (Math.random() - 0.5) * 22,
            y: pos.y + (Math.random() - 0.5) * 22,
            size: 2 + Math.random() * 4,
            life: 1,
            decay: 0.03 + Math.random() * 0.03,
            red: Math.random() > 0.45,
          })
        }
        if (particles.length > 140) particles = particles.slice(-140)
      }
    }

    let frame = 0
    const loop = () => {
      frame += 1
      if (frame % 2 === 0 && pos.x > 0) {
        let node = document.elementFromPoint(pos.x, pos.y)
        let accent = Boolean(node?.closest?.('[data-cursor-surface="accent"]'))
        while (node && node !== document.body) {
          const bg = getComputedStyle(node).backgroundColor
          const m = bg.match(/rgba?\((\d+), (\d+), (\d+)/)
          if (m && +m[1] > 170 && +m[2] < 130 && +m[3] < 110) {
            accent = true
            break
          }
          node = node.parentElement
        }
        setOnAccent(accent)
        const el = document.elementFromPoint(pos.x, pos.y)
        const labelled = el?.closest?.('[data-cursor]')
        setLabel(labelled ? labelled.dataset.cursor : '')
        setHoveringUi(Boolean(el?.closest?.('a, button, [role="button"], input, textarea, select, label')))
      }
      smooth.x += (pos.x - smooth.x) * 0.22
      smooth.y += (pos.y - smooth.y) * 0.22

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles = particles.filter((p) => p.life > 0)
      for (const p of particles) {
        p.life -= p.decay
        ctx.fillStyle = stateRef.current.onAccent && !stateRef.current.hoveringUi
          ? `rgba(255, 255, 255, ${p.life * 0.85})`
          : p.red
            ? `rgba(245, 51, 31, ${p.life * 0.75})`
            : `rgba(171, 174, 159, ${p.life * 0.65})`
        const s = p.size * p.life
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s)
      }

      if (squareRef.current) {
        squareRef.current.style.transform = `translate(${smooth.x}px, ${smooth.y}px) translate(-50%, -50%)`
        const dot = squareRef.current.firstElementChild
        if (dot && !stateRef.current.label) {
          const size = hovering ? 48 : stateRef.current.onAccent ? 22 : 14
          dot.style.width = `${size}px`
          dot.style.height = `${size}px`
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[89]"
      />
      <div
        ref={squareRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[90] will-change-transform ${
          hoveringUi && !onAccent && !label ? 'mix-blend-difference' : ''
        }`}
      >
        {label ? (
          <div className="relative flex size-24 -translate-x-0 items-center justify-center rounded-full bg-accent text-white shadow-2xl shadow-accent/40">
            <svg viewBox="0 0 100 100" className="cursor-spin absolute inset-0 h-full w-full">
              <defs>
                <path id="cursor-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
              </defs>
              <text className="fill-white font-display text-[11px] tracking-[0.32em]">
                <textPath href="#cursor-circle">PIXOR • VIEW CASE • PIXOR •</textPath>
              </text>
            </svg>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="h-6 w-6"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </div>
        ) : (
          <div
            style={{ width: 14, height: 14 }}
            className={`rounded-full transition-[width,height,background-color] duration-300 ${
              onAccent || hoveringUi ? 'bg-white' : 'bg-accent'
            }`}
          />
        )}
      </div>
    </>
  )
}
