import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'

export const number = (index: number) => String(index + 1).padStart(2, '0')
export const delay = (index: number) => ({ '--i': index } as CSSProperties)

export function seekScene(id: string, index: number, focus = false) {
  document.dispatchEvent(new CustomEvent('tb:seek-scene', { detail: { id, index, focus } }))
}

export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ transform: `rotate(${angle}deg)` }}>
      <path d="M3.5 12h16.6M12.4 4.3l7.7 7.7-7.7 7.7" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Burst() {
  return (
    <svg className="burst" aria-hidden="true" viewBox="0 0 100 100" fill="currentColor">
      {Array.from({ length: 6 }, (_, index) => (
        <rect key={index} x="43.5" width="13" height="100" transform={`rotate(${index * 30} 50 50)`} />
      ))}
    </svg>
  )
}

export function Logo() {
  return (
    <a className="wordmark inline-flex items-center" href="#home" aria-label="Technology Brainz home">
      <img src="/images/technology-brainz.png" alt="" width="114" height="150" />
      <span>Technology<br />Brainz</span>
    </a>
  )
}

export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

type ActionProps = {
  children: ReactNode
  href: string
  tone?: 'ink' | 'blue'
  angle?: number
}

export function Action({ children, href, tone = 'ink', angle = -45 }: ActionProps) {
  return (
    <a href={href} className={`action action-${tone}`}>
      <Roll>{children}</Roll>
      <span className="action-icon"><Arrow angle={angle} /></span>
    </a>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="label" data-reveal="rise"><Burst />{children}</div>
}

export function Heading({ children, className = '' }: { children: string; className?: string }) {
  return (
    <h2 className={`heading ${className}`} data-reveal="words">
      {children.split(' ').map((word, i) => (
        <span key={i}>{i > 0 && ' '}<span className="word-mask"><span style={delay(i)}>{word}</span></span></span>
      ))}
    </h2>
  )
}

type DialogProps = {
  children: ReactNode
  label: string
  className: string
  close: () => void
  onKey?: (key: string) => void
}

export function Dialog({ children, label, className, close, onKey }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = ref.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={ref}
      data-lenis-prevent=""
      aria-label={label}
      className={className}
      onKeyDown={event => onKey?.(event.key)}
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === event.currentTarget) close() }}
    >
      <button className="dialog-close" onClick={close} aria-label={`Close ${label.toLowerCase()}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      {children}
    </dialog>
  )
}