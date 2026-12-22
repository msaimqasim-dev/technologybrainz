import { useRef, useState } from 'react'
import { Arrow, Dialog, number } from './ui'

type GalleryItem = {
  title: string
  preview: string
  alt: string
  category?: string
  year?: string
}

type GalleryProps = {
  items: GalleryItem[]
  initial: number
  kind: 'project' | 'brand'
  close: () => void
}

export function Gallery({ items, initial, kind, close }: GalleryProps) {
  const [active, setActive] = useState(initial)
  const item = items[active]
  const origin = useRef(0)

  function navigate(by: number) {
    setActive(current => (current + by + items.length) % items.length)
  }

  return (
    <Dialog label={kind === 'project' ? 'Project gallery' : 'Brand gallery'} className="media-dialog" close={close}
      onKey={key => {
        if (key === 'ArrowLeft') navigate(-1)
        if (key === 'ArrowRight') navigate(1)
      }}
    >
      <figure className="project-gallery" onTouchStart={e => { origin.current = e.touches[0].clientX }} onTouchEnd={e => {
        const delta = e.changedTouches[0].clientX - origin.current
        if (Math.abs(delta) > 65) navigate(delta > 0 ? -1 : 1)
      }}>
        <div className="gallery-image">
          <img key={item.title} src={`/images/work/${item.preview}.webp`} alt={item.alt} />
        </div>
        <figcaption>
          <div aria-live="polite" aria-atomic="true">
            <h3>{item.title}</h3>
            {item.category && <p>{item.category} / {item.year}</p>}
          </div>
          <div className="gallery-controls flex items-center gap-3">
            <span>{number(active)} / {number(items.length - 1)}</span>
            <button onClick={() => navigate(-1)} aria-label={`Previous ${kind}`}><Arrow angle={180} /></button>
            <button onClick={() => navigate(1)} aria-label={`Next ${kind}`}><Arrow /></button>
          </div>
        </figcaption>
      </figure>
    </Dialog>
  )
}