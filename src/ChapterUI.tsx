import type { KeyboardEvent, MouseEvent } from 'react'
import { Arrow, number, seekScene } from './ui'

export function ChapterLabel({ index, children }: { index: string; children: string }) {
  return <div className="chapter-label" data-reveal="rise"><span aria-hidden="true">{index}</span><i aria-hidden="true" />{children}</div>
}

export function changeWithKeys(event: KeyboardEvent, scene: string, count: number) {
  const el = document.getElementById(scene)
  if (!el) return
  const current = Number(el.dataset.step || 0)
  const key = event.key
  const to = key === 'Home' ? 0 : key === 'End' ? count - 1
    : ['ArrowRight', 'ArrowDown'].includes(key) ? current + 1
    : ['ArrowLeft', 'ArrowUp'].includes(key) ? current - 1 : null
  if (to === null) return
  event.preventDefault()
  const i = Math.max(0, Math.min(count - 1, to))
  seekScene(scene, i, true)
}

export function StepControls({ scene, count, noun }: { scene: string; count: number; noun: string }) {
  function shift(event: MouseEvent<HTMLButtonElement>) {
    const index = Number(document.getElementById(scene)?.dataset.step || 0)
    seekScene(scene, index + Number(event.currentTarget.dataset.shift))
  }

  return (
    <div className="step-controls" role="group" aria-label={`${noun} navigation`}>
      <span className="sr-only" role="status" data-announcement="" />
      <span className="sequence-count" aria-hidden="true"><b data-counter="">01</b><i />{number(count - 1)}</span>
      <button data-shift="-1" aria-label={`Previous ${noun}`} onClick={shift}><Arrow angle={180} /></button>
      <button data-shift="1" aria-label={`Next ${noun}`} onClick={shift}><Arrow /></button>
    </div>
  )
}