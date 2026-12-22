import { useState } from 'react'
import { brands } from './content'
import { Gallery } from './Gallery'
import { Arrow, delay } from './ui'

function Clients() {
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <section className="clients site-width" id="clients" tabIndex={-1} aria-labelledby="trust-title">
      <h2 id="trust-title">Brands in our work <Arrow /></h2>
      <div className="brand-set" data-reveal="marks">
        {brands.map(({ title, preview, mark, width, height }, i) => (
          <button key={preview} className={`brand-${preview}`} style={delay(i)} aria-haspopup="dialog"
            onClick={() => setViewing(i)} aria-label={`View ${title} artwork`}>
            <img src={`/images/brands/${mark}`} width={width} height={height} alt={title} />
          </button>
        ))}
      </div>
      {viewing !== null && <Gallery items={brands} initial={viewing} kind="brand" close={() => setViewing(null)} />}
    </section>
  )
}

export { Clients }
export { About, Services } from './ReferenceSections'
