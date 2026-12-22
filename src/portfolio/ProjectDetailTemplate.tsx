import { useEffect, useState } from 'react'
import { Contact, Footer } from '../Contact'
import { ChapterLabel } from '../ChapterUI'
import { contact } from '../content'
import { Action, Arrow, Burst, Dialog, Roll, delay, number } from '../ui'
import { usePageMotion } from '../services/usePageMotion'
import { nextProject, type ProjectDetail } from './projects'
import './portfolio.css'
import './project-detail.css'

const detailNav = [
  { title: 'Home', href: '/', id: 'home' },
  { title: 'About', href: '/about', id: 'about' },
  { title: 'Services', href: '/services', id: 'services' },
  { title: 'Work', href: '/portfolio', id: 'work' },
]

function BrandMark({ href = '/', label = 'Technology Brainz home' }: { href?: string; label?: string }) {
  return (
    <a className="wordmark inline-flex items-center" href={href} aria-label={label}>
      <img src="/images/technology-brainz.png" alt="" width="114" height="150" />
      <span>Technology<br />Brainz</span>
    </a>
  )
}

function DetailHeader() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const closeMenu = () => setIsOpen(false)
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="site-width header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main">
            {detailNav.map(({ title, href, id }, i) => (
              <a key={id} href={href} aria-current={id === 'work' ? 'page' : undefined}>
                <Roll>{title}</Roll><sup aria-hidden="true">{number(i)}</sup>
              </a>
            ))}
          </nav>
          <div className="header-actions flex items-center justify-end">
            <Action href="/contact" tone="blue">Let&apos;s talk</Action>
            <button
              className="menu-toggle"
              onClick={() => setIsOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              aria-label="Open navigation menu"
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      {isOpen && (
        <Dialog label="Navigation menu" className="mobile-menu" close={() => setIsOpen(false)}>
          <div className="site-width flex min-h-full flex-col" onClick={event => {
            if ((event.target as Element).closest('a')) setIsOpen(false)
          }}>
            <BrandMark />
            <nav className="my-auto" aria-label="Mobile">
              {[...detailNav, { title: 'Contact', href: '#contact', id: 'contact' }].map(({ title, href, id }, i) => (
                <a key={id} href={href} style={delay(i)} aria-current={id === 'work' ? 'page' : undefined}>
                  {title}<sup aria-hidden="true">{number(i)}</sup>
                  <Arrow angle={-45} />
                </a>
              ))}
            </nav>
            <a className="mobile-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </Dialog>
      )}
    </>
  )
}

function WordText({ text, highlight, className = '', id }: { text: string; highlight?: string; className?: string; id?: string }) {
  const words = text.split(' ')
  const from = highlight ? text.indexOf(highlight) : -1
  const to = from >= 0 && highlight ? from + highlight.length : -1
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
            <span className="word-mask"><span className={active ? 'pd-accent-blue' : undefined} style={delay(i)}>{word}</span></span>
          </span>
        )
      })}
    </h2>
  )
}

function ProjectHero({ project }: { project: ProjectDetail }) {
  return (
    <section id="home" className="pd-hero" data-hero-stage="" tabIndex={-1} aria-label={project.title}>
      <div className="site-width">
        <div className="pd-hero-top">
          <p className="agency-line pd-hero-eyebrow"><Burst />Portfolio</p>
          <a className="pd-back-link" href="/portfolio">
            <Roll>All projects</Roll><Arrow angle={-45} />
          </a>
        </div>
        <h1 className="pd-hero-title">{project.title}</h1>
        <div className="pd-hero-meta">
          <dl>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
            <div><dt>Discipline</dt><dd>Portfolio</dd></div>
          </dl>
          <p className="pd-hero-summary">{project.summary}</p>
        </div>
        <figure className="pd-hero-figure">
          <div className="pd-frame pd-hero-frame" data-reveal="image">
            <div className="pd-parallax" data-parallax="0.05">
              <img src={project.hero.src} alt={project.hero.alt} width={project.hero.width || 1350} height="945" fetchPriority="high" />
            </div>
          </div>
        </figure>
        <div className="pd-hero-foot">
          <span className="pd-hero-folio">
            {project.overview.services.length} services delivered <i aria-hidden="true" /> {project.showcase.length} views
          </span>
          <a href="#overview" className="scroll-hint">
            <span><Arrow angle={90} /></span><Roll>Scroll to explore</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectOverview({ project }: { project: ProjectDetail }) {
  const { overview } = project
  return (
    <section id="overview" className="pd-overview" tabIndex={-1} aria-labelledby="pd-overview-heading">
      <div className="site-width pd-overview-grid">
        <div className="pd-overview-copy">
          <ChapterLabel index="01">Project overview</ChapterLabel>
          <WordText id="pd-overview-heading" className="heading pd-overview-heading" text="About this project." />
          <p className="copy pd-overview-lead" data-reveal="rise">{overview.introduction}</p>
        </div>
        <div className="pd-overview-facts">
          {overview.client && (
            <div className="pd-fact" data-reveal="rise">
              <h3 className="fine-label">Client</h3>
              <p>{overview.client}</p>
            </div>
          )}
          <div className="pd-fact" data-reveal="rise">
            <h3 className="fine-label">Services provided</h3>
            <ul className="pd-fact-list">
              {overview.services.map(service => <li key={service}><span aria-hidden="true" />{service}</li>)}
            </ul>
          </div>
          <div className="pd-fact" data-reveal="rise">
            <h3 className="fine-label">Category</h3>
            <p>{project.category}{project.year ? ` · ${project.year}` : ''}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ConditionalSection({ eyebrow, heading, body, points, index, tone = 'light' }: {
  eyebrow: string
  heading: string
  body: string
  points?: string[]
  index: string
  tone?: 'light' | 'tint' | 'dark'
}) {
  return (
    <section className={`pd-block pd-block-${tone}`} tabIndex={-1} aria-labelledby={`pd-${eyebrow.replace(/\s+/g, '-')}`}>
      <div className="site-width pd-block-grid">
        <div>
          <ChapterLabel index={index}>{eyebrow}</ChapterLabel>
          <WordText className="heading pd-block-heading" text={heading} />
        </div>
        <div className="pd-block-body">
          <p className="copy pd-block-copy" data-reveal="rise">{body}</p>
          {points && points.length > 0 && (
            <ul className="pd-point-list" data-reveal="rise">
              {points.map(point => <li key={point}><span aria-hidden="true" />{point}</li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

function ProjectShowcase({ project }: { project: ProjectDetail }) {
  return (
    <section id="showcase" className="pd-showcase" tabIndex={-1} aria-label="Project showcase">
      <div className="site-width">
        <ChapterLabel index="04">Project showcase</ChapterLabel>
        <WordText className="heading pd-showcase-heading" text="Inside the work." highlight="work." />
        <div className="pd-showcase-list">
          {project.showcase.map((media, i) => (
            <figure key={`${media.src}-${i}`} className={`pd-shot ${i % 3 === 0 ? 'pd-shot-wide' : ''}`} data-reveal="image" style={delay(i % 3)}>
              <div className="pd-frame pd-shot-frame">
                <div className="pd-parallax" data-parallax={i % 2 === 0 ? '0.07' : '0.1'}>
                  <img src={media.src} alt={media.alt} width={media.width || 1350} height="945" loading="lazy" decoding="async" />
                </div>
              </div>
              {media.caption && (
                <figcaption className="pd-photo-cap">
                  <strong>{media.caption}</strong>
                  <span>{number(i)} / {number(project.showcase.length - 1)}</span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectOutcome({ project }: { project: ProjectDetail }) {
  const { outcome } = project
  if (!outcome) return null
  return (
    <section id="outcome" className="pd-outcome" tabIndex={-1} aria-labelledby="pd-outcome-heading">
      <div className="site-width pd-outcome-grid">
        <div className="pd-outcome-copy">
          <ChapterLabel index="05">The outcome</ChapterLabel>
          <WordText id="pd-outcome-heading" className="heading pd-outcome-heading" text="What was delivered." />
          {outcome.note && <p className="copy pd-outcome-note" data-reveal="rise">{outcome.note}</p>}
        </div>
        <ul className="pd-outcome-list" data-reveal="rise">
          {outcome.deliverables.map((item, i) => (
            <li key={item} style={delay(i)}>
              <span className="pd-outcome-num" aria-hidden="true">{number(i)}</span>
              <span className="pd-outcome-item">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function NextProjectCard({ project }: { project: ProjectDetail }) {
  return (
    <section id="next" className="pd-next" tabIndex={-1} aria-labelledby="pd-next-heading">
      <div className="site-width">
        <ChapterLabel index="06">Next project</ChapterLabel>
        <WordText id="pd-next-heading" className="heading pd-next-heading" text="Keep exploring." highlight="exploring." />
        <a href={`/portfolio/${project.slug}`} className="pd-next-card" data-reveal="rise">
          <span className="pd-next-thumb" aria-hidden="true">
            <img src={project.hero.src} alt="" width="1350" height="945" loading="lazy" decoding="async" />
          </span>
          <span className="pd-next-meta">
            <span className="pd-next-cat">{project.category}</span>
            <span className="pd-next-title">{project.title}</span>
            <span className="pd-next-cta"><Roll>View project</Roll><Arrow angle={-45} /></span>
          </span>
        </a>
      </div>
    </section>
  )
}

export default function ProjectDetailTemplate({ project }: { project: ProjectDetail }) {
  usePageMotion('project-detail-page')
  const following = nextProject(project.slug)

  useEffect(() => {
    const canonical = `https://technologybrainz.com/portfolio/${project.slug}`
    document.title = project.seoTitle
    const set = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector)
      el?.setAttribute(attr, value)
    }
    set('meta[name="description"]', 'content', project.seoDescription)
    set('link[rel="canonical"]', 'href', canonical)
    set('meta[property="og:title"]', 'content', project.seoTitle)
    set('meta[property="og:description"]', 'content', project.seoDescription)
    set('meta[property="og:url"]', 'content', canonical)
    set('meta[property="og:image"]', 'content', `https://technologybrainz.com${project.hero.src}`)
    set('meta[property="og:image:alt"]', 'content', project.hero.alt)
    document.querySelector('meta[name="robots"]')?.remove()
  }, [project])

  return (
    <div className="project-detail-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <DetailHeader />
      <main id="main" tabIndex={-1}>
        <ProjectHero project={project} />
        <ProjectOverview project={project} />
        {project.challenge && (
          <ConditionalSection
            index="02"
            eyebrow="The challenge"
            heading={project.challenge.heading}
            body={project.challenge.body}
            tone="tint"
          />
        )}
        {project.approach && (
          <ConditionalSection
            index="03"
            eyebrow="Our approach"
            heading={project.approach.heading}
            body={project.approach.body}
            points={project.approach.points}
            tone="light"
          />
        )}
        <ProjectShowcase project={project} />
        <ProjectOutcome project={project} />
        <NextProjectCard project={following} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
