import { useEffect, useRef, useState } from 'react'
import { Contact, Footer } from '../Contact'
import { ChapterLabel } from '../ChapterUI'
import { contact } from '../content'
import { Action, Arrow, Burst, Dialog, Roll, delay, number } from '../ui'
import { getServiceDetail, type ServiceDetail } from './services'
import { getProjectDetail } from '../portfolio/projects'
import { usePageMotion } from './usePageMotion'
import './service-detail.css'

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
              <a key={id} href={href} aria-current={id === 'services' ? 'page' : undefined}>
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
                <a key={id} href={href} style={delay(i)} aria-current={id === 'services' ? 'page' : undefined}>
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

function WordHeading({ text, highlight, className = '', id }: {
  text: string
  highlight?: string
  className?: string
  id?: string
}) {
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
            <span className="word-mask">
              <span className={active ? 'sd-accent-blue' : undefined} style={delay(i)}>{word}</span>
            </span>
          </span>
        )
      })}
    </h2>
  )
}

function DetailHero({ service }: { service: ServiceDetail }) {
  const { hero } = service
  return (
    <section id="home" className="sd-hero" data-hero-stage="" tabIndex={-1} aria-label={service.name}>
      <div className="site-width">
        <div className="sd-hero-top">
          <p className="agency-line sd-hero-eyebrow"><Burst />Our Services</p>
          <a className="sd-back-link" href="/services">
            <Roll>All services</Roll><Arrow angle={-45} />
          </a>
        </div>
        <h1 className="sd-hero-title">{hero.heading}</h1>
        <div className="sd-hero-body">
          <p className="sd-hero-lead">{hero.description}</p>
          <div className="sd-hero-actions">
            <Action href={`/contact?service=${service.slug}`} tone="blue">Let&apos;s Talk</Action>
            <a className="sd-text-link" href="#capabilities">
              <Roll>Explore capabilities</Roll><Arrow angle={90} />
            </a>
          </div>
        </div>
        <figure className="sd-hero-figure">
          <div className="sd-frame sd-hero-frame" data-reveal="image">
            <div className="sd-parallax" data-parallax="0.06">
              <img src={hero.image.src} alt={hero.image.alt} style={{ objectPosition: hero.image.position || 'center center' }} fetchPriority="high" />
            </div>
          </div>
          <figcaption className="sd-photo-cap">
            <strong>{service.name}</strong>
            <span>Technology Brainz</span>
          </figcaption>
        </figure>
        <div className="sd-hero-foot">
          <span className="sd-hero-folio">{service.capabilities.length} capabilities <i aria-hidden="true" /> {service.process.length} stages</span>
          <a href="#introduction" className="scroll-hint">
            <span><Arrow angle={90} /></span><Roll>Scroll to explore</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}

function Introduction({ service }: { service: ServiceDetail }) {
  const { introduction } = service
  return (
    <section id="introduction" className="sd-intro" tabIndex={-1} aria-labelledby="intro-heading">
      <div className="site-width sd-intro-grid">
        <div className="sd-intro-copy">
          <ChapterLabel index="01">{introduction.eyebrow}</ChapterLabel>
          <WordHeading id="intro-heading" className="heading sd-intro-heading" text={introduction.heading} />
          <p className="copy sd-intro-lead" data-reveal="rise">{introduction.description}</p>
        </div>
        <figure className="sd-intro-fig">
          <div className="sd-frame sd-intro-frame" data-reveal="image">
            <div className="sd-parallax" data-parallax="0.09">
              <img src={introduction.image.src} alt={introduction.image.alt} style={{ objectPosition: introduction.image.position || 'center center' }} loading="lazy" decoding="async" />
            </div>
          </div>
          <figcaption className="sd-photo-cap">
            <strong>{service.shortName} in practice</strong>
            <span>Designed around your goals</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Capabilities({ service }: { service: ServiceDetail }) {
  const [active, setActive] = useState(0)
  const current = service.capabilities[active]

  return (
    <section id="capabilities" className="sd-capabilities" tabIndex={-1} aria-label={`${service.name} capabilities`}>
      <div className="site-width">
        <div className="sd-cap-head">
          <ChapterLabel index="02">Capabilities</ChapterLabel>
          <h2 className="heading sd-cap-title" data-reveal="words">
            <span className="word-mask"><span style={delay(0)}>What we</span></span>{' '}
            <span className="word-mask"><span className="sd-accent-blue" style={delay(1)}>deliver.</span></span>
          </h2>
        </div>

        <div className="sd-cap-layout">
          <div className="sd-cap-visual" aria-hidden="true">
            <div className="sd-cap-stage">
              {service.capabilities.map((cap, i) => (
                <div key={cap.title} className="sd-cap-shot" data-current={i === active || undefined}>
                  <img src={cap.image} alt="" style={{ objectPosition: cap.position || 'center center' }} loading="lazy" decoding="async" />
                </div>
              ))}
              <div className="sd-cap-meta">
                <span className="sd-cap-badge">{number(active)}</span>
                <span className="sd-cap-name" key={current.title}>{current.title}</span>
              </div>
            </div>
          </div>

          <ol className="sd-cap-list" data-reveal="rise">
            {service.capabilities.map((cap, i) => {
              const open = i === active
              return (
                <li
                  key={cap.title}
                  className="sd-cap-item"
                  data-open={open || undefined}
                  onMouseEnter={() => {
                    if (window.matchMedia('(hover: hover) and (min-width: 961px)').matches) setActive(i)
                  }}
                >
                  <button
                    type="button"
                    className="sd-cap-btn"
                    aria-expanded={open}
                    aria-controls={`sd-cap-panel-${i}`}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="sd-cap-num" aria-hidden="true">{number(i)}</span>
                    <span className="sd-cap-label">{cap.title}</span>
                    <span className="sd-cap-plus" aria-hidden="true" />
                  </button>
                  <div id={`sd-cap-panel-${i}`} className="sd-cap-panel" role="region" aria-label={cap.title} inert={!open}>
                    <div className="sd-cap-panel-inner">
                      <p className="copy">{cap.description}</p>
                      <div className="sd-cap-mobile-shot">
                        <img src={cap.image} alt={cap.alt} style={{ objectPosition: cap.position || 'center center' }} loading="lazy" decoding="async" />
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function ServiceProcess({ service }: { service: ServiceDetail }) {
  const listRef = useRefList()
  return (
    <section id="process" className="sd-process" data-scene="" tabIndex={-1} aria-labelledby="sd-process-heading">
      <div className="site-width">
        <ChapterLabel index="03">Our process</ChapterLabel>
        <WordHeading id="sd-process-heading" className="heading sd-process-heading" text="How the work comes together." highlight="together." />
        <ol className="sd-process-list" ref={listRef}>
          <span className="sd-process-rail" aria-hidden="true"><i /></span>
          {service.process.map((step, i) => (
            <li key={step.title} className="sd-process-step" data-reveal="rise">
              <span className="sd-process-dot" aria-hidden="true" />
              <span className="sd-process-num" aria-hidden="true">{number(i)}</span>
              <div className="sd-process-body">
                <h3>{step.title}</h3>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Small helper hook for the scroll-lit timeline dots.
function useRefList() {
  const ref = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>('.sd-process-step') || [])
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-lit') })
    }, { rootMargin: '-15% 0px -15% 0px' })
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  return ref
}

function Benefits({ service }: { service: ServiceDetail }) {
  return (
    <section id="benefits" className="sd-benefits" tabIndex={-1} aria-labelledby="benefits-heading">
      <div className="site-width">
        <div className="sd-benefits-grid">
          <div className="sd-benefits-copy">
            <ChapterLabel index="04">Benefits</ChapterLabel>
            <WordHeading id="benefits-heading" className="heading sd-benefits-heading" text="What this brings to your business." highlight="business." />
            <p className="copy sd-benefits-lead" data-reveal="rise">
              Thoughtful work built around clarity, usability, and long-term value.
            </p>
          </div>
          <ul className="sd-benefits-list" data-reveal="rise">
            {service.benefits.map((benefit, i) => (
              <li key={benefit} style={delay(i)}>
                <span className="sd-benefit-num" aria-hidden="true">{number(i)}</span>
                <span className="sd-benefit-title">{benefit}</span>
                <Burst />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function SelectedWork({ service }: { service: ServiceDetail }) {
  const items = service.projectSlugs
    .map(slug => getProjectDetail(slug))
    .filter((p): p is NonNullable<ReturnType<typeof getProjectDetail>> => Boolean(p))

  return (
    <section id="work" className="sd-work" tabIndex={-1} aria-labelledby="sd-work-heading">
      <div className="site-width">
        <ChapterLabel index="05">Selected work</ChapterLabel>
        <WordHeading id="sd-work-heading" className="heading sd-work-heading" text="Relevant work from our portfolio." highlight="portfolio." />
        <div className="sd-work-list">
          {items.map((project, i) => (
            <a key={project.slug} href={`/portfolio/${project.slug}`} className="sd-work-row" data-reveal="rise">
              <span className="sd-work-num" aria-hidden="true">{number(i)}</span>
              <span className="sd-work-img">
                <img
                  src={project.card.src}
                  alt={project.card.alt}
                  width={project.card.width || 1350}
                  height="945"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="sd-work-meta">
                <span className="sd-work-cat">{project.category}</span>
                <span className="sd-work-title">{project.title}</span>
                {project.year && <span className="sd-work-year">({project.year})</span>}
                <span className="sd-work-cta"><Roll>View project</Roll><Arrow angle={-45} /></span>
              </span>
            </a>
          ))}
        </div>
        <div className="sd-work-action" data-reveal="rise">
          <Action href="/portfolio">View All Work</Action>
        </div>
      </div>
    </section>
  )
}

function Faq({ service }: { service: ServiceDetail }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="sd-faq" tabIndex={-1} aria-labelledby="sd-faq-heading">
      <div className="site-width sd-faq-grid">
        <div>
          <ChapterLabel index="06">Frequently asked questions</ChapterLabel>
          <WordHeading id="sd-faq-heading" className="heading sd-faq-heading" text="Good questions, clear answers." highlight="clear answers." />
        </div>
        <div className="sd-faq-list" data-reveal="rise">
          {service.faqs.map((faq, i) => {
            const isOpen = i === open
            return (
              <div key={faq.question} className="sd-faq-item" data-open={isOpen || undefined}>
                <h3 className="sd-faq-h">
                  <button
                    type="button"
                    className="sd-faq-btn"
                    id={`sd-faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`sd-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{faq.question}</span>
                    <span className="sd-faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`sd-faq-panel-${i}`} role="region" aria-labelledby={`sd-faq-btn-${i}`} className="sd-faq-panel" inert={!isOpen}>
                  <div className="sd-faq-inner"><p className="copy">{faq.answer}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Every image on a service page is unique. A related card uses the related service's hero
// photo, or its introduction photo when the hero is already used on this page.
function pickRelatedMedia(item: ServiceDetail, service: ServiceDetail) {
  const used = new Set([service.hero.image.src, service.introduction.image.src, ...service.capabilities.map(c => c.image)])
  return used.has(item.hero.image.src) ? item.introduction.image : item.hero.image
}

function RelatedServices({ service }: { service: ServiceDetail }) {
  const related = service.relatedSlugs
    .map(slug => getServiceDetail(slug))
    .filter((item): item is ServiceDetail => Boolean(item))

  return (
    <section id="related" className="sd-related" tabIndex={-1} aria-labelledby="sd-related-heading">
      <div className="site-width">
        <ChapterLabel index="07">Related services</ChapterLabel>
        <WordHeading id="sd-related-heading" className="heading sd-related-heading" text="Explore more expertise." highlight="expertise." />
        <ul className="sd-related-list">
          {related.map((item, i) => (
            <li key={item.slug} style={delay(i)}>
              <a href={`/services/${item.slug}`} className="sd-related-row">
                <span className="sd-related-num" aria-hidden="true">{number(i)}</span>
                <span className="sd-related-thumb" aria-hidden="true">
                  {(() => {
                    const media = pickRelatedMedia(item, service)
                    return <img src={media.src} alt="" style={{ objectPosition: media.position || 'center center' }} loading="lazy" decoding="async" />
                  })()}
                </span>
                <span className="sd-related-text">
                  <span className="sd-related-title">{item.name}</span>
                  <span className="sd-related-desc">{item.hero.description}</span>
                </span>
                <span className="sd-related-arrow" aria-hidden="true"><Arrow angle={-45} /></span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sd-related-foot" data-reveal="rise">
          <a href="/services" className="sd-text-link"><Roll>View all services</Roll><Arrow angle={-45} /></a>
        </div>
      </div>
    </section>
  )
}

export default function ServiceDetailTemplate({ service }: { service: ServiceDetail }) {
  usePageMotion('service-detail-page')

  useEffect(() => {
    const canonical = `https://technologybrainz.com/services/${service.slug}`
    document.title = service.seoTitle
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
      if (el) el.setAttribute('content', content)
    }
    setMeta('meta[name="description"]', service.seoDescription)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
    setMeta('meta[property="og:title"]', service.seoTitle)
    setMeta('meta[property="og:description"]', service.seoDescription)
    setMeta('meta[property="og:url"]', canonical)
    setMeta('meta[property="og:image"]', `https://technologybrainz.com${service.hero.image.src}`)
    setMeta('meta[property="og:image:alt"]', service.hero.image.alt)
  }, [service])

  return (
    <div className="service-detail-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <DetailHeader />
      <main id="main" tabIndex={-1}>
        <DetailHero service={service} />
        <Introduction service={service} />
        <Capabilities service={service} />
        <ServiceProcess service={service} />
        <Benefits service={service} />
        <SelectedWork service={service} />
        <Faq service={service} />
        <RelatedServices service={service} />
        <Contact service={service.slug} />
      </main>
      <Footer />
    </div>
  )
}
