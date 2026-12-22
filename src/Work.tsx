import { useEffect, useRef, useState } from 'react'
import { projects, results } from './content'
import { Gallery } from './Gallery'
import { ChapterLabel } from './ChapterUI'
import { Arrow, Heading, Label, delay, number } from './ui'

export function Work() {
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <section id="work" className="featured-chapter" tabIndex={-1} aria-label="Featured projects">
      <div className="feature-heading site-width">
        <ChapterLabel index="03">Portfolio</ChapterLabel>
        <h2 className="heading" data-reveal="feature-title" aria-label="Featured projects.">
          {['Featured', 'projects.'].map((word, k) => <span key={word} aria-hidden="true">{k > 0 && ' '}<span className="feature-word">{word.split('').map((letter, i) => <span key={i} style={delay(k * 8 + i)}>{letter}</span>)}</span></span>)}
        </h2>
      </div>
      <div className="feature-deck site-width" data-film="portfolio">
        {projects.map((project, i) => (
          <article key={project.title} className="feature-sheet" style={delay(i)} data-project="" data-reveal="sheet">
            <div className="feature-peel">
              <div className={`feature-face feature-${project.image}`}>
                <div className="feature-info">
                  <div className="feature-caption"><span className="feature-no">({number(i).padStart(3, '0')})</span><h3>{project.title}</h3></div>
                  <span className="feature-link">View project <span><Arrow angle={-45} /></span></span>
                </div>
                <div className="feature-image">
                  <img src={`/images/work/${project.image}.webp`} alt={project.alt} loading="lazy" decoding="async"
                    srcSet={`/images/work/${project.image}-sm.webp 730w, /images/work/${project.image}.webp ${project.width}w`}
                    sizes="(max-width: 767px) 82vw, 38vw" />
                </div>
                <dl className="feature-meta">
                  <div><dt>Year</dt><dd>{project.year}</dd></div>
                  <div><dt>Discipline</dt><dd>{project.category}</dd></div>
                </dl>
                <button className="project-open" aria-label={`View ${project.title}`} aria-haspopup="dialog" onClick={() => setViewing(i)} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {viewing !== null && <Gallery items={projects} initial={viewing} kind="project" close={() => setViewing(null)} />}
    </section>
  )
}

function Count({ amount }: { amount: number }) {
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
        const p = Math.min(1, (now - start) / 1150)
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

export function Results() {
  return (
    <section className="results">
      <div className="site-width">
        <Label>Results</Label>
        <Heading>Our work in numbers.</Heading>
        <dl className="result-values grid grid-cols-2 lg:grid-cols-4" data-reveal="rise">
          {results.map(result => (
            <div key={result.label}>
              <dt>{result.label}</dt>
              <dd>
                <span className="sr-only">{result.amount}{result.suffix}</span>
                <span aria-hidden="true"><Count amount={result.amount} /><span className="text-yellow">{result.suffix}</span></span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}