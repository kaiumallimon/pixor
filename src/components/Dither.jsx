import { useEffect, useRef } from 'react'

// Animated Bayer-dither wave field (React Bits "Dither" inspired),
// rendered on a low-res canvas and scaled up for chunky pixels.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

export default function Dither({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let t = 0

    const resize = () => {
      const parent = canvas.parentElement
      canvas.width = Math.max(160, Math.floor(parent.clientWidth / 6))
      canvas.height = Math.max(90, Math.floor(parent.clientHeight / 6))
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const { width: w, height: h } = canvas
      const img = ctx.createImageData(w, h)
      const data = img.data
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const nx = x / w
          const ny = y / h
          // Layered sine waves, drifting slowly
          let v =
            Math.sin(nx * 6.0 + t * 0.7 + Math.sin(ny * 4.0 + t * 0.4) * 1.6) * 0.5 +
            Math.sin(ny * 8.0 - t * 0.5 + Math.sin(nx * 3.0) * 1.2) * 0.35 +
            Math.sin((nx + ny) * 5.0 + t * 0.3) * 0.25
          v = v * 0.5 + 0.5
          // Fade toward the top so headline stays clean
          v *= 0.25 + ny * 0.95
          const threshold = (BAYER[y % 4][x % 4] + 0.5) / 16
          const i = (y * w + x) * 4
          if (v > threshold) {
            // Mix accent red into sage by wave height
            const mix = Math.min(1, Math.max(0, (v - 0.45) * 1.8))
            data[i] = 171 + (245 - 171) * mix
            data[i + 1] = 174 + (51 - 174) * mix
            data[i + 2] = 159 + (31 - 159) * mix
            data[i + 3] = 255
          }
        }
      }
      ctx.putImageData(img, 0, 0)
      t += 0.012
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-45 blur-[10px] ${className}`}
      style={{
        imageRendering: 'pixelated',
        maskImage:
          'radial-gradient(ellipse 90% 75% at 50% 65%, black 30%, transparent 78%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 90% 75% at 50% 65%, black 30%, transparent 78%)',
      }}
    />
  )
}
