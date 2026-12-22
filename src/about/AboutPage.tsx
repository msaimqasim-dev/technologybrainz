import { useEffect, useState } from 'react'
import { Contact, Footer } from '../Contact'
import { contact } from '../content'
import { Action, Arrow, Dialog, Roll, delay, number } from '../ui'
import { AboutDirection, AboutValues } from './AboutScenes'
import { AboutBrands, AboutHero, AboutTeam, AboutWho } from './AboutSections'
import { useAboutMotion } from './useAboutMotion'
import './about.css'

function BrandMark({ href = '/', label = 'Technology Brainz home' }: { href?: string; label?: string }) {
  return (
    <a className="wordmark inline-flex items-center" href={href} aria-label={label}>
      <img src="/images/technology-brainz.png" alt="" width="114" height="150" />
      <span>Technology<br />Brainz</span>
    </a>
  )
}

const aboutNav = [
  { title: 'Home', href: '/', id: 'home' },
  { title: 'About', href: '/about', id: 'about' },
  { title: 'Services', href: '/services', id: 'services' },
  { title: 'Work', href: '/portfolio', id: 'work' },
]

function AboutHeader() {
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
            {aboutNav.map(({ title, href, id }, i) => (
              <a key={id} href={href} aria-current={id === 'about' ? 'page' : undefined}>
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
              {[...aboutNav, { title: 'Contact', href: '#contact', id: 'contact' }].map(({ title, href, id }, i) => (
                <a key={id} href={href} style={delay(i)} aria-current={id === 'about' ? 'page' : undefined}>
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

export default function AboutPage() {
  useAboutMotion()

  return (
    <div className="about-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <AboutHeader />
      <main id="main" tabIndex={-1}>
        <AboutHero />
        <AboutWho />
        <AboutValues />
        <AboutTeam />
        <AboutDirection />
        <AboutBrands />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
