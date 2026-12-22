import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ChapterLabel, StepControls, changeWithKeys } from './ChapterUI'
import { process as stages, services } from './content'
import { getServiceDetail } from './services/services'
import { Action, Arrow, Burst, Heading, Roll, delay, number, seekScene } from './ui'

const folios = [
  { image: 'stock/agency/creative-team-dark-studio', caption: 'Years of experience', alt: 'Creative team collaborating in a dark-toned studio', x: 0, y: 0, angle: 0, depth: 3 },
  { image: 'stock/design/blue-notebook-stationery', caption: 'Brand identity', alt: 'Blue notebook and stationery on a yellow background', x: -125, y: 17, angle: -16, depth: 2 },
  { image: 'stock/design/ui-designer-desktop', caption: 'Digital design', alt: 'UI designer working at a desktop', x: -237, y: 64, angle: -30, depth: 1 },
  { image: 'stock/agency/brainstorming-glass-board', caption: 'Discovery & strategy', alt: 'Team brainstorming ideas on a glass board', x: 125, y: 17, angle: 16, depth: 2 },
  { image: 'stock/automation/kanban-workflow-dashboards', caption: 'AI & automation', alt: 'Kanban and workflow dashboards on screen', x: 237, y: 64, angle: 30, depth: 1 },
]

function StudioFan() {
  const track = useRef<HTMLDivElement>(null)
  const stops = useRef<number[]>([0])
  const [index, setIndex] = useState(0)
  const [pages, setPages] = useState(1)

  useLayoutEffect(() => {
    const node = track.current!
    function measure() {
      const first = node.children[0] as HTMLElement
      const end = Math.max(0, node.scrollWidth - node.clientWidth)
      const positions = Array.from(node.children, child => Math.min(end, Math.max(0, (child as HTMLElement).offsetLeft - first.offsetLeft)))
      stops.current = [...new Set(positions)]
      setPages(stops.current.length)
      onScroll()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(node)
    measure()
    return () => resize.disconnect()
  }, [])

  function browse(to: number) {
    const node = track.current!
    const next = Math.max(0, Math.min(stops.current.length - 1, to))
    node.scrollTo({ left: stops.current[next], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  function onScroll() {
    const node = track.current!
    const x = node.scrollLeft
    setIndex(stops.current.reduce((best, stop, i, all) => Math.abs(x - stop) < Math.abs(x - all[best]) ? i : best, 0))
  }

  return (
    <div className="fan-field" data-film="fan">
      <div className="fan-pin">
        <div className="fan-measure" data-ruler="">
          <div className="fan-pictures" ref={track} onScroll={onScroll} role="group" aria-label="Studio imagery" tabIndex={pages > 1 ? 0 : -1}
            onKeyDown={event => {
              if (pages <= 1) return
              const to = event.key === 'ArrowLeft' ? index - 1 : event.key === 'ArrowRight' ? index + 1 : event.key === 'Home' ? 0 : event.key === 'End' ? pages - 1 : null
              if (to !== null) { event.preventDefault(); browse(to) }
            }}>
            {folios.map((item, i) => (
              <figure key={item.image} className="fan-picture" style={{ '--x': `${item.x}%`, '--y': `${item.y}%`, '--r': `${item.angle}deg`, '--layer': item.depth } as CSSProperties}>
                <img src={`/images/${item.image}.webp`} alt={item.alt} loading="lazy" decoding="async"
                  srcSet={`/images/${item.image}-1100.webp 1100w, /images/${item.image}.webp 1600w`}
                  sizes="(max-width: 599px) 72vw, (max-width: 991px) 43vw, 22vw" />
                {item.caption && <figcaption>{i === 0 && <strong>12<span>+</span></strong>}<span>{item.caption}</span></figcaption>}
              </figure>
            ))}
          </div>
        </div>
        <div className="fan-base site-width">
          <Action href="#services" tone="blue" angle={90}>Our services</Action>
          <div className="fan-controls" role="group" aria-label="Studio image navigation">
            <span aria-live="polite">{number(index)} / {String(pages).padStart(2, '0')}</span>
            <button disabled={index === 0} aria-label="Previous studio image" onClick={() => browse(index - 1)}><Arrow angle={180} /></button>
            <button disabled={index >= pages - 1} aria-label="Next studio image" onClick={() => browse(index + 1)}><Arrow /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="studio-about" tabIndex={-1} aria-labelledby="studio-title">
      <div className="studio-intro site-width">
        <div>
          <ChapterLabel index="01">About Technology Brainz</ChapterLabel>
          <h2 id="studio-title" className="studio-title heading" data-reveal="words">
            <span className="word-mask"><span style={delay(0)}>One digital team</span></span>{' '}
            <span className="word-mask"><span style={delay(2)}>since 2012.</span></span>
          </h2>
        </div>
        <div className="studio-overview" data-reveal="rise">
          <p className="copy">Our designers, developers and marketing specialists work with startups, service businesses and <span className="whitespace-nowrap">e-commerce</span> brands to build custom websites and reach the right audience online.</p>
          <h3 className="fine-label">Core disciplines</h3>
          <ul>{['Web design', 'Development', 'Digital marketing'].map(text => <li key={text}><span aria-hidden="true" />{text}</li>)}</ul>
        </div>
      </div>
      <StudioFan />
    </section>
  )
}

function Disciplines({ items }: { items: string[] }) {
  return <ul className="discipline-list">{items.map(text => <li key={text}><span aria-hidden="true" />{text}</li>)}</ul>
}

function ServiceArt() {
  const frame = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    // Native lazy loading treats all five superimposed pictures as visible.
    // Warm the set just ahead of the scene, without competing with the hero.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, { rootMargin: '480px 0px' })
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])
  return <div ref={frame} className="service-art" aria-hidden="true">
    {near && services.map((s, i) => <img key={s.image} style={delay(i)} src={`/images/${s.image}.webp`} alt="" decoding="async" />)}
  </div>
}

export function Services() {
  return (
    <section id="services" className="expertise-chapter" tabIndex={-1} aria-label="Services and expertise">
      <div className="expertise-title site-width">
        <ChapterLabel index="02">What we do</ChapterLabel>
        <Heading>Services &amp; expertise.</Heading>
      </div>
      <div className="expertise-film" id="services-scene" data-film="services" data-step="0">
        <div className="expertise-pin" data-pin="">
          <div className="expertise-frame site-width">
            <div className="expertise-rail">
              <span className="fine-label">Complete digital expertise</span>
              <StepControls scene="services-scene" count={services.length} noun="service" />
            </div>
            <div className="expertise-grid">
              <div className="expertise-wheel" data-dial="" tabIndex={-1} role="group" aria-label="Choose a service" onKeyDown={e => changeWithKeys(e, 'services-scene', services.length)}>
                <div className="dial-rim" aria-hidden="true">
                  <svg viewBox="0 0 200 200" fill="none">
                    <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth=".55" />
                    {Array.from({ length: 72 }, (_, i) => <path key={i} d={`M100 5v${i % 6 === 0 ? 7 : 3}`} stroke="currentColor" strokeWidth={i % 6 === 0 ? 1.1 : .6} transform={`rotate(${i * 5} 100 100)`} />)}
                  </svg>
                </div>
                <div className="dial-hub" aria-hidden="true"><Burst /></div>
                {services.map((service, i) => (
                  <button key={service.title} className="dial-spoke" style={delay(i)} data-spoke="" data-choice={i}
                    tabIndex={i === 0 ? 0 : -1} aria-pressed={i === 0} aria-controls={`expertise-${i}`} onClick={() => seekScene('services-scene', i)}>
                    <small>{number(i)}</small><span>{service.title}</span>
                  </button>
                ))}
              </div>
              <ServiceArt />
              <div className="expertise-pages">
                {services.map((service, i) => (
                  <article key={service.title} id={`expertise-${i}`} data-panel="" data-current={i === 0 ? '' : undefined} aria-hidden={i !== 0}>
                    <div className="panel-folio">Service <span>/</span> {number(i)}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Disciplines items={service.capabilities} />
                    {(() => {
                      const slug = service.title === 'Branding' ? 'digital-marketing'
                        : service.title === 'Web & UI/UX design' ? 'web-development'
                        : service.title === 'Development' ? 'web-development'
                        : service.title === 'Digital marketing' ? 'digital-marketing'
                        : 'seo'
                      return getServiceDetail(slug) ? (
                        <a className="expertise-detail-link" href={`/services/${slug}`}>
                          <Roll>Explore service</Roll><Arrow angle={-45} />
                        </a>
                      ) : null
                    })()}
                  </article>
                ))}
              </div>
            </div>
            <div className="expertise-meter" aria-hidden="true">
              {services.map((s, i) => <span key={s.title} style={delay(i)} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="method-chapter" id="process" tabIndex={-1} aria-label="Our work process">
      <div className="method-header site-width">
        <ChapterLabel index="04">Our process</ChapterLabel>
        <Heading>How we work.</Heading>
      </div>
      <div className="method-film" id="process-scene" data-film="process" data-step="0">
        <div className="method-pin" data-pin="">
          <div className="method-board site-width">
            <div className="method-index" aria-hidden="true">Step <span className="digit-window"><span>{stages.map((s, i) => <b key={s.title}>{number(i)}</b>)}</span></span></div>
            <div className="method-photos" aria-hidden="true">
              {stages.map((s, i) => <div className="method-frame" style={delay(i)} key={s.image}><img src={`/images/${s.image}.webp`} alt="" loading="lazy" decoding="async" /></div>)}
            </div>
            <div className="method-pages">
              {stages.map((s, i) => (
                <article data-panel="" key={s.title} data-current={i === 0 ? '' : undefined}>
                  <div className="method-mobile-image" data-reveal="image"><img src={`/images/${s.image}.webp`} alt={s.alt} loading="lazy" /></div>
                  <div className="method-copy">
                    <div className="panel-folio">Stage {number(i)} <span>/</span> 03</div>
                    <h3>{s.title}</h3>
                    <p className="copy">{s.description}</p>
                    <Disciplines items={s.capabilities} />
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="method-nav site-width">
            <div className="method-line" aria-hidden="true"><span /></div>
            <StepControls scene="process-scene" count={stages.length} noun="stage" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Stars() {
  return <span className="story-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <svg key={i} viewBox="0 0 24 24" fill="currentColor"><path d="m12 1 3.4 7.3 8 1-5.9 5.7 1.5 8.1-7-4-7 4 1.5-8.1L.6 9.3l8-1z" /></svg>)}</span>
}

function SourceLink({ about = false }: { about?: boolean }) {
  return (
    <a className="story-source" href={`https://technologybrainz.com/${about ? 'about.html' : ''}`} target="_blank" rel="noreferrer">
      <img src="/images/technology-brainz.png" width="114" height="150" alt="" />
      <span>Technology Brainz<small>Published client feedback</small></span>
      <span className="sr-only">Read the {about ? 'review score' : 'satisfaction figure'} on the agency website (opens in a new tab).</span>
      <Arrow angle={-45} />
    </a>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="stories-chapter" tabIndex={-1} aria-label="Client feedback">
      <div className="site-width">
        <div className="stories-header">
          <ChapterLabel index="05">Client reviews</ChapterLabel>
          <Heading>Client stories.</Heading>
        </div>
        <div className="stories-flow" data-film="stories">
          <div className="story-rail" aria-hidden="true"><i /><span data-stop=".23">01</span><span data-stop=".65">02</span></div>
          <article className="story story-one" data-reveal="story">
            <div className="story-banner"><span className="fine-label">Client reviews</span><span aria-hidden="true">(01)</span></div>
            <div className="story-score">4.9<span className="score-base">/ 5</span></div>
            <Stars />
            <h3>170+ clients worldwide</h3>
            <p>Helping businesses grow with custom websites, SEO, branding and digital marketing solutions.</p>
            <SourceLink about />
          </article>
          <article className="story story-two" data-reveal="story">
            <div className="story-banner"><span className="fine-label">Across our services</span><span aria-hidden="true">(02)</span></div>
            <div className="story-score">98<span>%</span></div>
            <h3>Client satisfaction</h3>
            <p>Across design, development and marketing projects.</p>
            <div className="story-photo"><img src="/images/stock/agency/office-collaboration.webp" alt="Professionals collaborating around a table in a bright office (illustrative stock photography)" loading="lazy" /></div>
            <SourceLink />
          </article>
        </div>
      </div>
    </section>
  )
}