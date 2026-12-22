import { useEffect, useMemo, useState } from 'react'
import { Contact, Footer } from '../Contact'
import { ChapterLabel } from '../ChapterUI'
import { contact } from '../content'
import { Action, Arrow, Burst, Dialog, Heading, Roll, delay, number } from '../ui'
import { usePageMotion } from '../services/usePageMotion'
import { galleryArtwork, projectCategories, projectDetails, type ProjectCategory } from './projects'
import './portfolio.css'

const portfolioNav = [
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

function PortfolioHeader() {
  const [isOpen, setIsOpen] = useState(false)

  useHeaderMenu(setIsOpen)

  return (
    <>
      <header className="site-header">
        <div className="site-width header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main">
            {portfolioNav.map(({ title, href, id }, i) => (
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
              {[...portfolioNav, { title: 'Contact', href: '#contact', id: 'contact' }].map(({ title, href, id }, i) => (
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

function useHeaderMenu(setIsOpen: (open: boolean) => void) {
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const closeMenu = () => setIsOpen(false)
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [setIsOpen])
}

function PortfolioHero() {
  return (
    <section id="home" className="pf-hero" data-hero-stage="" tabIndex={-1} aria-label="Portfolio">
      <div className="site-width">
        <div className="pf-hero-top">
          <p className="agency-line pf-hero-eyebrow"><Burst />Portfolio</p>
        </div>
        <h1 className="pf-hero-title">
          <span className="hero-line"><span>Good ideas.</span></span>{' '}
          <span className="hero-line pf-hero-blue"><span>Exceptional execution.<Burst /></span></span>
        </h1>
        <div className="pf-hero-body">
          <p className="pf-hero-lead">
            Explore our work across design, development, and digital marketing, bringing business ideas to life through creativity and technology.
          </p>
          <div className="pf-hero-actions">
            <Action href="#work" tone="blue" angle={90}>View selected work</Action>
          </div>
        </div>
        <div className="pf-hero-strip">
          {projectDetails.map((project, i) => (
            <a key={project.slug} href={`/portfolio/${project.slug}`} className="pf-strip-item" style={delay(i)}>
              <span className="pf-strip-thumb">
                <img src={project.hero.src} alt="" width="240" height="168" loading="lazy" decoding="async" />
              </span>
              <span className="pf-strip-label">{project.category}</span>
            </a>
          ))}
        </div>
        <div className="pf-hero-foot">
          <span className="pf-hero-folio">{projectDetails.length} featured projects <i aria-hidden="true" /> {galleryArtwork.length} brand artworks</span>
          <a href="#work" className="scroll-hint">
            <span><Arrow angle={90} /></span><Roll>Scroll to explore</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectFilters({ active, setActive, counts }: {
  active: ProjectCategory | 'all'
  setActive: (value: ProjectCategory | 'all') => void
  counts: Record<string, number>
}) {
  return (
    <div className="pf-filters" role="group" aria-label="Filter projects by category">
      {projectCategories.filter(({ value }) => value === 'all' || (counts[value] ?? 0) > 0).map(({ label, value }) => {
        const isActive = active === value
        return (
          <button
            key={value}
            type="button"
            className="pf-filter"
            aria-pressed={isActive}
            onClick={() => setActive(value)}
          >
            <Roll>{label}</Roll>
            <sup aria-hidden="true">{counts[value] ?? 0}</sup>
          </button>
        )
      })}
    </div>
  )
}

function ProjectCard({ project, index }: { project: (typeof projectDetails)[number]; index: number }) {
  const wide = index % 3 === 0
  const smVariant = project.cardSmall ?? project.card.src
  return (
    <article className={`pf-project ${wide ? 'pf-project-wide' : ''}`} data-reveal="rise" style={delay(index % 3)}>
      <a href={`/portfolio/${project.slug}`} className="pf-project-link">
        <div className="pf-project-media" data-reveal="image">
          <img
            src={project.card.src}
            alt={project.card.alt}
            width={project.card.width || 1350}
            height="945"
            loading="lazy"
            decoding="async"
            srcSet={`${smVariant} 730w, ${project.card.src} ${project.card.width || 1350}w`}
            sizes="(max-width: 767px) 100vw, (max-width: 1100px) 60vw, 52vw"
          />
          <span className="pf-project-cta" aria-hidden="true">
            <span className="pf-project-cta-label">View project</span>
            <span className="pf-project-cta-icon"><Arrow angle={-45} /></span>
          </span>
        </div>
        <div className="pf-project-meta">
          <div className="pf-project-caption">
            <span className="pf-project-category">{project.category}</span>
            <h3 className="pf-project-title">{project.title}</h3>
            <p className="pf-project-summary">{project.summary}</p>
          </div>
          <div className="pf-project-side">
            {project.year && <span className="pf-project-year">{project.year}</span>}
            <span className="pf-project-count">({number(index)})</span>
          </div>
        </div>
      </a>
    </article>
  )
}

function ProjectShowcase({ active, setActive, counts }: {
  active: ProjectCategory | 'all'
  setActive: (value: ProjectCategory | 'all') => void
  counts: Record<string, number>
}) {
  const filtered = useMemo(
    () => (active === 'all' ? projectDetails : projectDetails.filter(project => project.category === active)),
    [active],
  )

  return (
    <section id="work" className="pf-showcase" tabIndex={-1} aria-labelledby="pf-work-heading">
      <div className="site-width">
        <ChapterLabel index="01">Project showcase</ChapterLabel>
        <Heading className="pf-work-heading">Selected work.</Heading>
        <ProjectFilters active={active} setActive={setActive} counts={counts} />
        <p className="pf-filter-status" role="status" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
          {active === 'all' ? '' : ` in ${active}`}
        </p>

        <div className="pf-project-grid" key={active}>
          {filtered.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}
        </div>

        {filtered.length === 0 && (
          <p className="pf-empty">No projects are published in this category yet.</p>
        )}

        <div className="pf-gallery">
          <div className="pf-gallery-head">
            <ChapterLabel index="02">Brand artwork</ChapterLabel>
            <p className="pf-gallery-note">
              Published identity and web artwork from the Technology Brainz portfolio. Shown as brand work, not as named client projects.
            </p>
          </div>
          <ul className="pf-gallery-grid">
            {galleryArtwork.map((item, i) => (
              <li key={item.src} style={delay(i)} data-reveal="image">
                <img src={item.src} alt={item.alt} width="1350" height="945" loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function PortfolioPage() {
  usePageMotion('portfolio-page')
  const [active, setActive] = useState<ProjectCategory | 'all'>('all')

  useEffect(() => {
    document.title = 'Portfolio | Technology Brainz'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', 'Explore Technology Brainz work across web development, e-commerce, branding, digital marketing and SEO.')
    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.setAttribute('href', 'https://technologybrainz.com/portfolio')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const ogUrl = document.querySelector('meta[property="og:url"]')
    ogTitle?.setAttribute('content', 'Portfolio | Technology Brainz')
    ogDescription?.setAttribute('content', 'Explore Technology Brainz work across web development, e-commerce, branding, digital marketing and SEO.')
    ogUrl?.setAttribute('content', 'https://technologybrainz.com/portfolio')
    document.querySelector('meta[name="robots"]')?.remove()
  }, [])

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: projectDetails.length }
    for (const { value } of projectCategories) {
      if (value === 'all') continue
      base[value] = projectDetails.filter(project => project.category === value).length
    }
    return base
  }, [])

  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <PortfolioHeader />
      <main id="main" tabIndex={-1}>
        <PortfolioHero />
        <ProjectShowcase active={active} setActive={setActive} counts={counts} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
