import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Header, Hero } from './Hero'
import { About, Clients, Services } from './Agency'
import { Results, Work } from './Work'
import { Contact, Footer, Process, Reviews } from './Contact'
import { useMotion } from './useMotion'
import AboutPage from './about/AboutPage'
import ServicesPage from './services/ServicesPage'
import ServiceDetailTemplate from './services/ServiceDetailTemplate'
import PortfolioPage from './portfolio/PortfolioPage'
import ProjectDetailTemplate from './portfolio/ProjectDetailTemplate'
import ContactPage from './contact/ContactPage'
import { getServiceDetail, legacyRedirects } from './services/services'
import { getProjectDetail } from './portfolio/projects'

// The router restores scroll position itself so Back/Forward land where the visitor left.
if (typeof window !== 'undefined' && 'scrollRestoration' in history) history.scrollRestoration = 'manual'

const HOME_TITLE = 'Technology Brainz | Web Design & Development Agency'
const ABOUT_TITLE = 'About Us | Technology Brainz'
const SERVICES_TITLE = 'Services | Technology Brainz'
const PORTFOLIO_TITLE = 'Portfolio | Technology Brainz'
const CONTACT_TITLE = 'Contact | Technology Brainz'
const NOT_FOUND_TITLE = '404 — Page Not Found | Technology Brainz'
const HOME_DESCRIPTION = 'Technology Brainz is a digital agency offering web design, development, branding, digital marketing, SEO and AI automation for growing businesses.'
const ABOUT_DESCRIPTION = 'Learn about Technology Brainz — since 2012, helping brands grow better online with web design, development, branding, digital marketing and AI automation.'
const SERVICES_DESCRIPTION = 'Explore Technology Brainz services — WordPress development, AI & automation, e-commerce, digital marketing, SEO, social media marketing and web development.'

type Route =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'services' }
  | { name: 'service-detail'; slug: string }
  | { name: 'portfolio' }
  | { name: 'project-detail'; slug: string }
  | { name: 'contact' }
  | { name: 'not-found' }

function isAboutPath(pathname: string) {
  const clean = pathname.replace(/\/+$/, '')
  return clean === '/about' || clean.endsWith('/about') || clean.endsWith('/about.html')
}

function resolveRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/' || clean === '/index.html') return { name: 'home' }
  if (isAboutPath(pathname)) return { name: 'about' }
  if (clean === '/contact' || clean.endsWith('/contact.html')) return { name: 'contact' }
  if (clean === '/portfolio' || clean.endsWith('/portfolio.html')) return { name: 'portfolio' }
  const project = clean.match(/\/portfolio\/([a-z0-9-]+)$/)
  if (project && getProjectDetail(project[1])) return { name: 'project-detail', slug: project[1] }
  if (clean === '/services' || clean.endsWith('/services')) return { name: 'services' }
  const detail = clean.match(/\/services\/([a-z0-9-]+)$/)
  if (detail && getServiceDetail(detail[1])) return { name: 'service-detail', slug: detail[1] }
  return { name: 'not-found' }
}

function routePath(route: Route): string {
  switch (route.name) {
    case 'about': return '/about'
    case 'services': return '/services'
    case 'service-detail': return `/services/${route.slug}`
    case 'portfolio': return '/portfolio'
    case 'project-detail': return `/portfolio/${route.slug}`
    case 'contact': return '/contact'
    default: return '/'
  }
}

function isKnownPath(pathname: string) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return (
    isAboutPath(pathname) ||
    clean === '/' ||
    clean.endsWith('/index.html') ||
    clean === '/services' ||
    clean.endsWith('/services') ||
    /\/services\/[a-z0-9-]+$/.test(clean) ||
    clean === '/portfolio' ||
    clean.endsWith('/portfolio.html') ||
    /\/portfolio\/[a-z0-9-]+$/.test(clean) ||
    clean === '/contact' ||
    clean.endsWith('/contact.html') ||
    legacyRedirects.has(clean)
  )
}

function HomePage() {
  useMotion()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Work />
        <Results />
        <Process />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function NotFoundPage() {
  return (
    <div className="service-detail-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header compact">
        <div className="site-width header-inner">
          <a className="wordmark inline-flex items-center" href="/" aria-label="Technology Brainz home">
            <img src="/images/technology-brainz.png" alt="" width="114" height="150" />
            <span>Technology<br />Brainz</span>
          </a>
          <div className="header-actions flex items-center justify-end">
            <a href="/services" className="action action-blue">
              <span className="roll"><span>Services</span><span aria-hidden="true">Services</span></span>
            </a>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="sd-hero" style={{ minHeight: '68svh' }} tabIndex={-1}>
          <div className="site-width">
            <p className="agency-line sd-hero-eyebrow">404</p>
            <h1 className="sd-hero-title">This page isn&apos;t here.</h1>
            <div className="sd-hero-body">
              <p className="sd-hero-lead">The page you&apos;re looking for may have moved. Explore our services or return to the homepage.</p>
              <div className="sd-hero-actions">
                <a href="/services" className="action action-blue">
                  <span className="roll"><span>Explore our services</span><span aria-hidden="true">Explore our services</span></span>
                </a>
                <a href="/" className="sd-text-link">Back to home</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => resolveRoute(window.location.pathname))

  const navigateTo = useCallback((href: string) => {
    const url = new URL(href, window.location.origin)
    const next = resolveRoute(url.pathname)
    const target = routePath(next) + url.search + url.hash
    history.replaceState({ ...history.state, y: window.scrollY }, '')
    history.pushState({ y: 0 }, '', target)
    flushSync(() => setRoute(next))
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  useEffect(() => {
    // Normalize legacy technologybrainz.com service URLs to the new clean routes.
    const clean = window.location.pathname.replace(/\/+$/, '') || '/'
    const redirect = legacyRedirects.get(clean)
    if (redirect) navigateTo(redirect + window.location.search + window.location.hash)
  }, [navigateTo])

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const next = resolveRoute(window.location.pathname)
      flushSync(() => setRoute(next))
      const saved = (event.state as { y?: number } | null)?.y
      if (!window.location.hash) window.scrollTo({ top: typeof saved === 'number' ? saved : 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }

    const onCustomNav = (event: Event) => {
      const href = (event as CustomEvent<{ href?: string }>).detail?.href
      if (href) navigateTo(href)
    }

    const onDocClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return
      const raw = anchor.getAttribute('href') || ''
      if (!raw.startsWith('/') || raw.startsWith('//')) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return
      const url = new URL(anchor.href, window.location.origin)
      if (url.origin !== window.location.origin) return
      if (!isKnownPath(url.pathname)) return
      event.preventDefault()
      navigateTo(routePath(resolveRoute(url.pathname)) + url.search + url.hash)
    }

    window.addEventListener('popstate', onPopState)
    window.addEventListener('tb:navigate', onCustomNav)
    document.addEventListener('click', onDocClick)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('tb:navigate', onCustomNav)
      document.removeEventListener('click', onDocClick)
    }
  }, [navigateTo])

  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const canonical = document.querySelector('link[rel="canonical"]')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (route.name === 'about') {
      document.title = ABOUT_TITLE
      meta?.setAttribute('content', ABOUT_DESCRIPTION)
      canonical?.setAttribute('href', 'https://technologybrainz.com/about')
      ogTitle?.setAttribute('content', ABOUT_TITLE)
      ogDescription?.setAttribute('content', ABOUT_DESCRIPTION)
      ogUrl?.setAttribute('content', 'https://technologybrainz.com/about')
    } else if (route.name === 'services') {
      document.title = SERVICES_TITLE
      meta?.setAttribute('content', SERVICES_DESCRIPTION)
      canonical?.setAttribute('href', 'https://technologybrainz.com/services')
      ogTitle?.setAttribute('content', SERVICES_TITLE)
      ogDescription?.setAttribute('content', SERVICES_DESCRIPTION)
      ogUrl?.setAttribute('content', 'https://technologybrainz.com/services')
    } else if (route.name === 'home') {
      document.title = HOME_TITLE
      meta?.setAttribute('content', HOME_DESCRIPTION)
      canonical?.setAttribute('href', 'https://technologybrainz.com/')
      ogTitle?.setAttribute('content', 'Technology Brainz | Digital Agency')
      ogDescription?.setAttribute('content', "Explore Technology Brainz's work in web design, development, branding, digital marketing and AI automation.")
      ogUrl?.setAttribute('content', 'https://technologybrainz.com/')
    } else if (route.name === 'portfolio') {
      document.title = PORTFOLIO_TITLE
      meta?.setAttribute('content', 'Explore Technology Brainz work across web development, e-commerce, branding, digital marketing and SEO.')
      canonical?.setAttribute('href', 'https://technologybrainz.com/portfolio')
      ogTitle?.setAttribute('content', PORTFOLIO_TITLE)
      ogDescription?.setAttribute('content', 'Explore Technology Brainz work across web development, e-commerce, branding, digital marketing and SEO.')
      ogUrl?.setAttribute('content', 'https://technologybrainz.com/portfolio')
      document.querySelector('meta[name="robots"]')?.remove()
    } else if (route.name === 'contact') {
      document.title = CONTACT_TITLE
      meta?.setAttribute('content', 'Contact Technology Brainz to discuss your project, goals and requirements.')
      canonical?.setAttribute('href', 'https://technologybrainz.com/contact')
      ogTitle?.setAttribute('content', CONTACT_TITLE)
      ogDescription?.setAttribute('content', 'Contact Technology Brainz to discuss your project, goals and requirements.')
      ogUrl?.setAttribute('content', 'https://technologybrainz.com/contact')
      document.querySelector('meta[name="robots"]')?.remove()
    } else if (route.name === 'not-found') {
      document.title = NOT_FOUND_TITLE
      meta?.setAttribute('content', 'The requested page could not be found on Technology Brainz.')
      const robots = document.querySelector('meta[name="robots"]') || document.createElement('meta')
      robots.setAttribute('name', 'robots')
      robots.setAttribute('content', 'noindex')
      if (!robots.parentNode) document.head.appendChild(robots)
      return
    }
    document.querySelector('meta[name="robots"]')?.remove()
    // service-detail sets its own unique SEO metadata in ServiceDetailTemplate.
  }, [route])

  if (route.name === 'about') return <AboutPage />
  if (route.name === 'services') return <ServicesPage />
  if (route.name === 'portfolio') return <PortfolioPage />
  if (route.name === 'contact') return <ContactPage key={window.location.search} />
  if (route.name === 'service-detail') {
    const service = getServiceDetail(route.slug)!
    return <ServiceDetailTemplate key={service.slug} service={service} />
  }
  if (route.name === 'project-detail') {
    const project = getProjectDetail(route.slug)!
    return <ProjectDetailTemplate key={project.slug} project={project} />
  }
  if (route.name === 'not-found') return <NotFoundPage />
  return <HomePage />
}
