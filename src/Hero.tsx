import { useEffect, useState } from 'react'
import { Action, Arrow, Burst, Dialog, Logo, Roll, delay, number } from './ui'
import { contact, headerNavigation } from './content'
import { serviceDetails } from './services/services'

const frames = [
  ['stock/development/code-laptop-blue-light', 1600], ['stock/design/blue-notebook-stationery', 1600],
  ['stock/social/smartphone-social-apps-yellow', 1600], ['stock/automation/kanban-workflow-dashboards', 1600],
  ['stock/design/creative-workspace-color-samples', 1067], ['stock/marketing/analytics-laptop-blue', 1600],
  ['stock/design/ui-designer-desktop', 1600], ['stock/agency/team-meeting-yellow-accents', 1600],
] as const

function Header() {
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
          <Logo />
          <nav className="desktop-nav" aria-label="Main">
            {headerNavigation.map(({ title, id }, i) => (
              <a key={id} href={id === 'about' ? '/about' : id === 'services' ? '/services' : id === 'work' ? '/portfolio' : `#${id}`} aria-haspopup={id === 'services' ? 'true' : undefined}>
                <Roll>{title}</Roll><sup aria-hidden="true">{number(i)}</sup>
              </a>
            ))}
            <div className="services-dropdown" aria-label="Service pages">
              <span className="fine-label">Service pages</span>
              {serviceDetails.map(item => <a key={item.slug} href={`/services/${item.slug}`}>{item.shortName}</a>)}
            </div>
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
            <Logo />
            <nav className="my-auto" aria-label="Mobile">
              {[...headerNavigation, { title: 'Contact', id: 'contact' }].map(({ title, id }, i) => (
                <a key={id} href={id === 'about' ? '/about' : id === 'services' ? '/services' : id === 'work' ? '/portfolio' : `#${id}`} style={delay(i)}>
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

function Globe() {
  return (
    <svg className="globe" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="12" r="10.5" />
      <ellipse cx="12" cy="12" rx="5" ry="10.5" />
      <path d="M1.5 12h21M3.5 6.2c6 1.4 11 1.4 17 0M3.5 17.8c6-1.4 11-1.4 17 0" />
    </svg>
  )
}

function Reel() {
  const [playing, setPlaying] = useState(false)

  return (
    <>
      <button className="reel" onClick={() => setPlaying(true)} aria-label="Play showreel" aria-haspopup="dialog">
        <span className="reel-orbit" aria-hidden="true">
          {frames.map(([image, width], i) => (
            <span className="reel-slot" key={image} style={delay(i)}>
              <span className="reel-shot">
                <img
                  src={`/images/${image}-560.webp`}
                  srcSet={`/images/${image}-560.webp 560w, /images/${image}.webp ${width}w`}
                  sizes="(max-width: 600px) 21vw, (max-width: 1200px) and (max-aspect-ratio: 4/5) 11svh, 12vw"
                  width="248" height="278" draggable="false" alt=""
                />
              </span>
            </span>
          ))}
        </span>
        <span className="play" aria-hidden="true">
          <svg className="play-letters" viewBox="0 0 120 120">
            <defs>
              <path id="play-path" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" />
            </defs>
            <text id="play-label"><textPath href="#play-path" startOffset="5%">PLAY SHOWREEL</textPath></text>
            <use href="#play-label" transform="rotate(180 60 60)" />
            <circle cx="8" cy="60" r="2.3" /><circle cx="112" cy="60" r="2.3" />
          </svg>
          <span className="play-disc"><svg viewBox="0 0 20 20"><path d="M5 3.4q0-1.8 1.55-.96l12 6.5q1.53.94 0 1.94l-12 6.7Q5 18.5 5 16.7Z" /></svg></span>
        </span>
      </button>
      {playing && (
        <Dialog label="Showreel" className="media-dialog" close={() => setPlaying(false)}>
          <video
            autoPlay muted controls playsInline poster="/media/cover.webp" width="1280" height="720"
            aria-label="Technology Brainz showreel: a silent montage of branding, web design, e-commerce, development, marketing and AI automation"
          >
            <source src="/media/agency-reel.mp4" type="video/mp4" />
            <source src="/media/agency-reel.webm" type="video/webm" />
          </video>
        </Dialog>
      )}
    </>
  )
}

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Technology Brainz" tabIndex={-1}>
      <div className="hero-stage">
        <div className="site-width hero-layout">
          <div className="hero-copy">
            <p className="agency-line"><Globe />Full-service digital agency</p>
            <h1>
              <span className="hero-line"><span>Technology</span></span>{' '}
              <span className="hero-line"><span>Brainz<Burst /></span></span>
            </h1>
            <p className="hero-description">We combine creative design, web development, digital marketing and AI automation to help brands grow online.</p>
            <div className="hero-action"><Action href="#work" angle={45}>Explore our work</Action></div>
          </div>
          <Reel />
        </div>
        <div className="site-width hero-bottom">
          <a href="#clients" className="scroll-hint">
            <span><Arrow angle={90} /></span><Roll>Scroll to explore</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}

export { Header, Hero }