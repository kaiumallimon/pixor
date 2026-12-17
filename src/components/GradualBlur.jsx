import { useMemo } from 'react'

/**
 * GradualBlur — ported from the arche-technologies header implementation.
 * Progressive blur strongest at the edge, easing out, with a tint wash
 * masked by a smootherstep curve so there's no hard boundary.
 */
const CURVES = {
  linear: (t) => t,
  bezier: (t) => t * t * (3 - 2 * t),
  'ease-in': (t) => t * t,
  'ease-out': (t) => 1 - (1 - t) * (1 - t),
  'ease-in-out': (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
}

const DIRECTIONS = { top: 'to top', bottom: 'to bottom', left: 'to left', right: 'to right' }
const clamp01 = (v) => Math.min(Math.max(v, 0), 1)

export default function GradualBlur({
  position = 'top',
  height = '6.5rem',
  strength = 2.8,
  layers = 8,
  curve = 'ease-out',
  exponential = true,
  tint = 'transparent',
  opacity = 1,
  zIndex = 40,
  className = '',
  style,
}) {
  const stack = useMemo(() => {
    const count = Math.min(Math.max(Math.round(layers) || 1, 1), 16)
    const shape = CURVES[curve] || CURVES.linear
    const maxBlur = Math.max(strength, 0) * 12
    const level = (u) => {
      const t = shape(clamp01(u))
      return maxBlur * (exponential ? (Math.pow(2, 4 * t) - 1) / 15 : t)
    }
    const direction = DIRECTIONS[position]
    const steps = []
    for (let i = 0; i < count; i++) {
      const from = level(i / count)
      const to = level((i + 1) / count)
      const radius = Math.sqrt(Math.max(to * to - from * from, 0))
      const filter = `blur(${radius.toFixed(3)}px)`
      const mask = `linear-gradient(${direction}, transparent ${((i / count) * 100).toFixed(2)}%, #000 ${(((i + 1) / count) * 100).toFixed(2)}%)`
      steps.push({
        position: 'absolute',
        inset: 0,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        maskImage: mask,
        WebkitMaskImage: mask,
      })
    }
    const stops = Array.from({ length: 9 }, (_, k) => {
      const u = k / 8
      const t = shape(u)
      const alpha = t * t * t * (t * (t * 6 - 15) + 10)
      return `rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(u * 100).toFixed(1)}%`
    }).join(', ')
    const tintMask = `linear-gradient(${direction}, ${stops})`
    const wash =
      tint && tint !== 'transparent'
        ? {
            position: 'absolute',
            inset: 0,
            background: tint,
            maskImage: tintMask,
            WebkitMaskImage: tintMask,
          }
        : null
    return { steps, wash }
  }, [layers, curve, strength, exponential, position, tint])

  return (
    <div
      aria-hidden
      className={className}
      style={{
        position: 'fixed',
        top: position === 'top' ? 0 : undefined,
        bottom: position === 'bottom' ? 0 : undefined,
        left: 0,
        right: 0,
        height,
        zIndex,
        opacity,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {stack.steps.map((s, i) => (
        <div key={i} style={s} />
      ))}
      {stack.wash && <div style={stack.wash} />}
    </div>
  )
}
