import { useEffect, useRef, useState } from 'react'

/**
 * BlurText — React Bits style: words reveal with blur → sharp,
 * fading and rising in sequence when scrolled into view.
 */
export default function BlurText({
  text,
  delay = 60,
  startDelay = 0,
  duration = 700,
  className = '',
  as: Tag = 'p',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block will-change-[filter,transform,opacity]"
          style={{
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(12px)',
            transform: visible ? 'translateY(0)' : 'translateY(14px)',
            transition: `opacity ${duration}ms ease ${startDelay + i * delay}ms, filter ${duration}ms ease ${startDelay + i * delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${startDelay + i * delay}ms`,
          }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
