import { useRef, useState, type CSSProperties } from 'react'
import { contact, navigation } from './content'
import { Action, Arrow, Burst, Heading, Label, Logo, Roll, delay } from './ui'

export { Process, Reviews } from './ReferenceSections'

// The closing call to action. It is one section with one message, identical on every page.
// A service page passes its slug only so the contact form opens with that service selected.
export function Contact({ service }: { service?: string }) {
  return (
    <section id="contact" className="contact relative text-center" data-scene="" tabIndex={-1}>
      <div className="contact-rim" aria-hidden="true">
        {['/images/stock/development/developers-dual-monitors.webp', '/images/stock/design/laptop-monitors-design-work.webp', '/images/stock/development/programmer-workstation.webp', '/images/stock/ecommerce/online-business-orders.webp'].map(image => (
          <img key={image} src={image} alt="" loading="lazy" />
        ))}
      </div>
      <div className="relative">
        <Label>Get in touch</Label>
        <Heading>Let&apos;s build together.</Heading>
        <div className="contact-actions" data-reveal="rise">
          <Action href={service ? `/contact?service=${service}#contact-form` : '/contact'} tone="blue">Contact Us</Action>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const marquee = useRef<HTMLDivElement>(null)
  const [heldAt, hold] = useState<string | null>(null)
  const paused = heldAt !== null
  return (
    <footer className="footer" data-paused={paused ? '' : undefined}>
      <div className="site-width">
        <div className="footer-main">
          <div className="footer-contact" data-reveal="foot" style={delay(0)}>
            <Logo />
            <a href={`mailto:${contact.email}`}><Roll>{contact.email}</Roll></a>
            <a href={`tel:${contact.phone.replace(/ /g, '')}`}><Roll>{contact.phone}</Roll></a>
          </div>
          <nav aria-label="Footer" data-reveal="foot" style={delay(1)}>
            <h3>Explore</h3>
            {navigation.map(link => (
              <a key={link.id} href={`#${link.id}`}><Roll>{link.title}</Roll></a>
            ))}
          </nav>
          <div data-reveal="foot" style={delay(2)}>
            <h3>Social</h3>
            {contact.socials.map(link => (
              <a key={link.name} href={link.href} target="_blank" rel="noreferrer">
                <Roll>{link.name}</Roll><Arrow angle={-45} />
              </a>
            ))}
          </div>
          <div className="offices" data-reveal="foot" style={delay(3)}>
            <h3>Offices</h3>
            <p>Pakistan</p>
            <p>United Arab Emirates</p>
            <p>United States of America</p>
          </div>
        </div>
      </div>
      <div className="type-marquee" data-film="marquee" ref={marquee} aria-hidden="true">
        <div className="type-drift" style={paused ? { '--cue': heldAt } as CSSProperties : undefined}>
          {[0, 1, 2].map(group => <div className="type-lap" key={group}><span>Technology Brainz</span><Burst /></div>)}
        </div>
      </div>
      <div className="site-width">
        <div className="footer-base flex items-center justify-between">
          <p>&copy; {new Date().getFullYear()} Technology Brainz</p>
          <div className="footer-tools">
            <button className="motion-switch" aria-label={`${paused ? 'Resume' : 'Pause'} motion of the wordmark`} onClick={() => hold(paused ? null : marquee.current?.style.getPropertyValue('--cue') || '0')}>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">{paused ? <path d="m6 3 11 7-11 7z" /> : <path d="M5 3h3v14H5zm7 0h3v14h-3z" />}</svg>
              <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
            </button>
            <a href="#home" className="flex items-center gap-2"><Roll>Back to top</Roll><Arrow angle={-90} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
