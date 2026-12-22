import { useEffect, useRef } from 'react'
import type { StockImage } from '../media/stockManifest'
import { delay } from '../ui'
import type { ValueMarkName } from './content'

/* The -560 and -1100 variants of a stock photograph are sized by its longest side. */
export function photoSources({ path, width, height }: StockImage) {
  const base = path.replace('.webp', '')
  const at = (side: number) => Math.round(width * side / Math.max(width, height))
  return {
    src: `${base}-1100.webp`,
    srcSet: `${base}-560.webp ${at(560)}w, ${base}-1100.webp ${at(1100)}w, ${path} ${width}w`,
    width,
    height,
  }
}

export function WordText({ text, highlight, accent = 'blue', className = '', id }: {
  text: string
  highlight?: string
  accent?: 'blue' | 'yellow'
  className?: string
  id?: string
}) {
  const words = text.split(' ')
  const from = highlight ? text.indexOf(highlight) : -1
  const to = from >= 0 ? from + (highlight?.length || 0) : -1
  let cursor = 0
  return (
    <h2 id={id} className={className} data-reveal="words">
      {words.map((word, i) => {
        const start = text.indexOf(word, cursor)
        cursor = start + word.length
        const active = from >= 0 && start < to && start + word.length > from
        return (
          <span key={`${word}-${i}`}>
            {i > 0 && ' '}
            <span className="word-mask">
              <span className={active ? `about-accent-${accent}` : undefined} style={delay(i)}>{word}</span>
            </span>
          </span>
        )
      })}
    </h2>
  )
}

/* Keeps hyphenated words such as "e-commerce" on one line. */
export function Keep({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) => i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part)
}

export function StatCount({ amount }: { amount: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const element = ref.current!
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const start = performance.now()
      function step(now: number) {
        const p = Math.min(1, (now - start) / 1400)
        element.textContent = (amount * (1 - (1 - p) ** 3)).toFixed(Number.isInteger(amount) ? 0 : 1)
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(element)
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [amount])
  return <span ref={ref}>{amount}</span>
}

/* Four marks drawn on the same 64-unit grid, solid like the brand's burst. */
export function ValueMark({ name }: { name: ValueMarkName }) {
  return (
    <svg className="about-mark" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      {name === 'leaves' && (
        <>
          <path d="M3 3h13.5A13.5 13.5 0 0 1 30 16.500V30H16.500A13.500 13.500 0 0 1 3 16.500Z" />
          <path d="M61 3v13.500A13.500 13.500 0 0 1 47.500 30H34V16.500A13.500 13.500 0 0 1 47.500 3Z" />
          <path d="M61 61H47.500A13.500 13.500 0 0 1 34 47.500V34h13.500A13.500 13.500 0 0 1 61 47.500Z" />
          <path d="M3 61V47.500A13.500 13.500 0 0 1 16.500 34H30v13.500A13.500 13.500 0 0 1 16.500 61Z" />
        </>
      )}
      {name === 'lines' && (
        <>
          <rect x="29" y="6" width="32" height="13" rx="6.500" />
          <rect x="3" y="25.500" width="58" height="13" rx="6.500" />
          <rect x="16" y="45" width="45" height="13" rx="6.500" />
        </>
      )}
      {name === 'target' && (
        <>
          <path fillRule="evenodd" d="M32 3a29 29 0 1 1 0 58 29 29 0 0 1 0-58Zm0 11a18 18 0 1 0 0 36 18 18 0 0 0 0-36Z" />
          <circle cx="32" cy="32" r="8.500" />
        </>
      )}
      {name === 'halves' && (
        <>
          <path d="M30 3v50A25 25 0 0 1 30 3Z" />
          <path d="M34 11v50a25 25 0 0 0 0-50Z" />
        </>
      )}
    </svg>
  )
}
