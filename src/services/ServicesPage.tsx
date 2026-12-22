import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Contact, Footer } from '../Contact'
import { contact } from '../content'
import { Action, Arrow, Burst, Dialog, Roll, delay, number } from '../ui'
import { stock } from '../media/stockManifest'
import { projectDetails } from '../portfolio/projects'
import { useServicesMotion } from './useServicesMotion'
import { serviceDetails } from './services'
import { creativeCapabilities, faqs, processSteps, services, whyPoints } from './content'
import './services.css'

const servicesNav = [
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

export function ServicesHeader() {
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
            {servicesNav.map(({ title, href, id }, i) => (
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
              {[...servicesNav, { title: 'Contact', href: '#contact', id: 'contact' }].map(({ title, href, id }, i) => (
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

// Staggered word-mask heading. The highlighted phrase takes the brand accent.
function WordText({ text, highlight, className = '', id }: {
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
              <span className={active ? 'sv-accent-blue' : undefined} style={delay(i)}>{word}</span>
            </span>
          </span>
        )
      })}
    </h2>
  )
}

// Centered section heading: pill eyebrow, large title, optional description.
function SectionHead({ eyebrow, title, highlight, description, id }: {
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  id: string
}) {
  return (
    <div className="sv-head">
      <p className="sv-eyebrow" data-reveal="rise"><Burst />{eyebrow}</p>
      <WordText id={id} className="heading sv-head-title" text={title} highlight={highlight} />
      {description && <p className="copy sv-head-desc" data-reveal="rise">{description}</p>}
    </div>
  )
}

function ServicesHero() {
  const dominant = stock('6424590')
  const left = stock('7495288')
  const right = stock('3861957')
  return (
    <section id="home" className="services-hero sv-hero" data-hero-stage="" tabIndex={-1} aria-label="Our Services">
      <div className="site-width">
        <p className="agency-line sv-hero-eyebrow"><Burst />Our Services</p>
        <h1 className="sv-hero-title">
          <span className="hero-line"><span>Digital solutions</span></span>{' '}
          <span className="hero-line sv-hero-blue"><span>built for what&apos;s next.</span></span>
        </h1>
        <p className="sv-hero-lead">
          We combine creative design, intelligent technology, and digital strategy to help businesses build better experiences, streamline operations, and grow online.
        </p>
        <div className="sv-hero-actions">
          <Action href="#services-overview" tone="blue" angle={90}>Explore Our Services</Action>
        </div>

        <div className="sv-banner">
          <figure className="sv-banner-fig sv-banner-left">
            <div className="sv-clip">
              <div className="sv-parallax" data-parallax="0.1">
                <img className="sv-zoom" src={left.path} alt={left.alt} width={left.width} height={left.height} loading="lazy" decoding="async" style={{ objectPosition: left.objectPosition }} />
              </div>
            </div>
          </figure>
          <figure className="sv-banner-fig sv-banner-main">
            <div className="sv-clip">
              <div className="sv-parallax" data-parallax="0.05">
                <img className="sv-zoom" src={dominant.path} alt={dominant.alt} width={dominant.width} height={dominant.height} fetchPriority="high" style={{ objectPosition: dominant.objectPosition }} />
              </div>
            </div>
          </figure>
          <figure className="sv-banner-fig sv-banner-right">
            <div className="sv-clip">
              <div className="sv-parallax" data-parallax="0.14">
                <img className="sv-zoom" src={right.path} alt={right.alt} width={right.width} height={right.height} loading="lazy" decoding="async" style={{ objectPosition: right.objectPosition }} />
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

function CountUp({ amount }: { amount: number }) {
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
        const p = Math.min(1, (now - start) / 1200)
        element.textContent = String(Math.round(amount * (1 - (1 - p) ** 3)))
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(element)
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [amount])
  return <span ref={ref}>{amount}</span>
}

// Intro bento: three tall rounded cards (experience counter, photo, yellow service index).
function ServicesIntro() {
  const photo = stock('7674640')
  return (
    <section id="services-overview" className="sv-intro" tabIndex={-1} aria-labelledby="services-overview-heading">
      <div className="site-width">
        <SectionHead
          id="services-overview-heading"
          eyebrow="Services overview"
          title="Everything you need to move forward."
          highlight="move forward."
          description="From building your digital presence to automating business operations and reaching new customers, our expertise brings strategy, creativity, and technology together."
        />
        <div className="sv-bento">
          <article className="sv-card sv-card-blue" data-reveal="rise">
            <Burst />
            <header className="sv-card-top">
              <h3 className="sv-card-title">Experience</h3>
              <span className="sv-card-icon" aria-hidden="true"><Burst /></span>
            </header>
            <div className="sv-card-bottom">
              <p className="sv-counter">
                <span className="sr-only">12+</span>
                <span aria-hidden="true"><CountUp amount={12} /><b>+</b></span>
              </p>
              <p className="sv-card-text">Years of experience in web design, development, branding, and online marketing.</p>
            </div>
          </article>

          <article className="sv-card sv-card-photo" data-reveal="rise" style={delay(1)}>
            <img src={photo.path} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" style={{ objectPosition: photo.objectPosition }} />
            <header className="sv-card-top">
              <span className="sv-card-icon" aria-hidden="true"><Burst /></span>
            </header>
            <div className="sv-card-bottom">
              <h3 className="sv-card-title">Strategy, creativity, and technology together.</h3>
              <p className="sv-card-text">Built around your business objectives and user needs.</p>
            </div>
          </article>

          <article className="sv-card sv-card-yellow" data-reveal="rise" style={delay(2)}>
            <header className="sv-card-top">
              <h3 className="sv-card-title">Explore every service.</h3>
            </header>
            <ul className="sv-tags" aria-label="All services">
              {serviceDetails.map(item => (
                <li key={item.slug}><a href={`/services/${item.slug}`}>{item.shortName}</a></li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

// Service list: number and image on the left; tag, title, CTA, description and capabilities on the right.
function ServiceRows() {
  return (
    <section id="our-services" className="sv-offer" tabIndex={-1} aria-labelledby="our-services-heading">
      <div className="site-width">
        <SectionHead
          id="our-services-heading"
          eyebrow="What we offer"
          title="Seven services, one connected team."
          highlight="one connected team."
        />
      </div>
      <div className="site-width sv-rows">
        {services.map((service, i) => (
          <article key={service.slug} className="sv-row" id={`service-${service.slug}`} data-reveal="rise">
            <div className="sv-row-grid">
              <div className="sv-row-left">
                <span className="sv-row-num" aria-hidden="true">{number(i)}</span>
                <figure className="sv-row-media">
                  <div className="sv-clip">
                    <div className="sv-parallax" data-parallax="0.05">
                      <img src={service.image} alt={service.alt} loading="lazy" decoding="async" style={{ objectPosition: service.position }} />
                    </div>
                  </div>
                </figure>
              </div>
              <div className="sv-row-right">
                <div className="sv-row-top">
                  <div>
                    <p className="sv-row-tag">{service.tag}</p>
                    <h3 className="sv-row-title">{service.title}</h3>
                  </div>
                  <a className="action action-blue sv-row-cta" href={`/services/${service.slug}`} aria-label={`Explore Service: ${service.title}`}>
                    <Roll>Explore Service</Roll>
                    <span className="action-icon"><Arrow angle={-45} /></span>
                  </a>
                </div>
                <div className="sv-row-bottom">
                  <p className="sv-row-sub"><b>{service.capabilities.length}</b> capabilities</p>
                  <p className="copy sv-row-desc">{service.description}</p>
                  <ul className="sv-row-caps" aria-label={`${service.title} capabilities`}>
                    {service.capabilities.map(cap => <li key={cap}><span aria-hidden="true" />{cap}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function CreativeDesign() {
  return (
    <section id="creative" className="sv-creative" tabIndex={-1} aria-labelledby="creative-heading">
      <div className="site-width">
        <SectionHead
          id="creative-heading"
          eyebrow="Creative & design"
          title="Where creativity meets technology."
          highlight="technology."
          description="We create distinctive digital experiences that communicate your brand clearly and make every interaction meaningful."
        />
        <div className="sv-features">
          {creativeCapabilities.map((cap, i) => {
            const image = stock(i === 0 ? '7718663' : '36747234')
            return (
              <article key={cap.title} className="sv-feature" data-reveal="rise" style={delay(i)}>
                <img src={image.path} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" style={{ objectPosition: image.objectPosition }} />
                <span className="sv-feature-badge">{number(i)} / 02</span>
                <div className="sv-feature-body">
                  <h3 className="sv-feature-title">{cap.title}</h3>
                  <ul className="sv-pills" aria-label={`${cap.title} capabilities`}>
                    {cap.capabilities.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ServiceProcess() {
  const list = useRef<HTMLOListElement>(null)

  // Steps light up as the visitor reaches them, and dim again when scrolling back up.
  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>('.sv-step') ?? [])
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-lit', entry.isIntersecting || entry.boundingClientRect.top < 0)
      }
    }, { rootMargin: '0px 0px -22% 0px' })
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="our-process" className="sv-process" tabIndex={-1} aria-labelledby="process-heading">
      <div className="site-width">
        <SectionHead
          id="process-heading"
          eyebrow="Our process"
          title="From the first idea to the final launch."
          highlight="final launch."
        />
        <ol className="sv-steps" ref={list} data-scene="">
          <span className="sv-rail" aria-hidden="true"><i /></span>
          {processSteps.map((step, i) => (
            <li key={step.title} className="sv-step" data-reveal="rise" style={delay(i)}>
              <span className="sv-step-dot" aria-hidden="true" />
              <figure className="sv-step-media">
                <div className="sv-clip">
                  <img src={step.image} alt={step.alt} loading="lazy" decoding="async" />
                </div>
                <span className="sv-step-num" aria-hidden="true">{number(i)}</span>
              </figure>
              <h3 className="sv-step-title">{step.title}</h3>
              <p className="copy sv-step-desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const main = stock('7495288')
  const second = stock('5466286')
  return (
    <section id="why-us" className="sv-why" tabIndex={-1} aria-labelledby="why-heading">
      <div className="site-width">
        <SectionHead
          id="why-heading"
          eyebrow="Why choose us"
          title="More than a service provider."
          highlight="service provider."
          description="We bring together creative thinkers, developers, and marketing specialists to create digital solutions that make sense for your business."
        />
        <div className="sv-why-grid">
          <figure className="sv-why-card sv-why-main" data-reveal="rise">
            <img src={main.path} alt={main.alt} width={main.width} height={main.height} loading="lazy" decoding="async" style={{ objectPosition: main.objectPosition }} />
          </figure>
          <div className="sv-why-card sv-why-list-card" data-reveal="rise" style={delay(1)}>
            <ol className="sv-why-list">
              {whyPoints.map((point, i) => (
                <li key={point} className="sv-why-item">
                  <span className="sv-why-num" aria-hidden="true">{number(i)}</span>
                  <span className="sv-why-title">{point}</span>
                </li>
              ))}
            </ol>
          </div>
          <figure className="sv-why-card sv-why-second" data-reveal="rise" style={delay(2)}>
            <img src={second.path} alt={second.alt} width={second.width} height={second.height} loading="lazy" decoding="async" style={{ objectPosition: second.objectPosition }} />
          </figure>
        </div>
      </div>
    </section>
  )
}

function SelectedWork() {
  return (
    <section id="selected-work" className="sv-work" tabIndex={-1} aria-labelledby="sv-work-heading">
      <div className="site-width">
        <SectionHead id="sv-work-heading" eyebrow="Selected work" title="Expertise in action." highlight="action." />
        <div className="sv-work-grid">
          {projectDetails.map((project, i) => (
            <a key={project.slug} href={`/portfolio/${project.slug}`} className="sv-work-card" data-reveal="rise" style={delay(i)}>
              <span className="sv-work-img">
                <img src={project.card.src} alt={project.card.alt} width={project.card.width || 1350} height="945" loading="lazy" decoding="async" />
              </span>
              <span className="sv-work-meta">
                <span className="sv-work-cat">{project.category}</span>
                <span className="sv-work-title">{project.title}</span>
                <span className="sv-work-foot">
                  {project.year && <span className="sv-work-year">{project.year}</span>}
                  <span className="sv-work-cta"><Roll>View project</Roll><Arrow angle={-45} /></span>
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="sv-work-action" data-reveal="rise">
          <Action href="/portfolio" angle={-45}>View All Work</Action>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  // Arrow keys, Home and End move between questions (WAI-ARIA accordion pattern).
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = faqs.length - 1
    let target: number | null = null
    if (event.key === 'ArrowDown') target = index === lastIndex ? 0 : index + 1
    if (event.key === 'ArrowUp') target = index === 0 ? lastIndex : index - 1
    if (event.key === 'Home') target = 0
    if (event.key === 'End') target = lastIndex
    if (target === null) return
    event.preventDefault()
    buttons.current[target]?.focus()
  }

  return (
    <section id="faq" className="sv-faq" tabIndex={-1} aria-labelledby="sv-faq-heading">
      <div className="site-width">
        <SectionHead id="sv-faq-heading" eyebrow="Frequently asked questions" title="Let's clear a few things up." highlight="clear" />
        <div className="sv-faq-list" data-reveal="rise">
          {faqs.map((faq, i) => {
            const isOpen = i === open
            return (
              <div key={faq.question} className="sv-faq-item" data-open={isOpen || undefined}>
                <h3 className="sv-faq-h">
                  <button
                    ref={el => { buttons.current[i] = el }}
                    type="button"
                    className="sv-faq-btn"
                    id={`sv-faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`sv-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    onKeyDown={event => onKeyDown(event, i)}
                  >
                    <span>{faq.question}</span>
                    <span className="sv-faq-icon" aria-hidden="true"><i className="sv-faq-bar-h" /><i className="sv-faq-bar-v" /></span>
                  </button>
                </h3>
                <div
                  id={`sv-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`sv-faq-btn-${i}`}
                  className="sv-faq-panel"
                  inert={!isOpen}
                >
                  <div className="sv-faq-inner"><p className="copy">{faq.answer}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  useServicesMotion()

  return (
    <div className="services-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <ServicesHeader />
      <main id="main" tabIndex={-1}>
        <ServicesHero />
        <ServicesIntro />
        <ServiceRows />
        <CreativeDesign />
        <ServiceProcess />
        <WhyChooseUs />
        <SelectedWork />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
