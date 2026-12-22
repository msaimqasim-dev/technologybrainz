import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Footer } from '../Contact'
import { ChapterLabel } from '../ChapterUI'
import { contact } from '../content'
import { Action, Arrow, Burst, Dialog, Roll, delay, number } from '../ui'
import { usePageMotion } from '../services/usePageMotion'
import { serviceDetails } from '../services/services'
import './contact.css'

// Reuses the existing technologybrainz.com form integration: the live contact
// form posts URL-encoded fields (name, email, phone, company, Budget, solution,
// message) to the same-origin PHP endpoint below. Success is only reported when
// that endpoint returns a successful, non-HTML response — never simulated.
const FORM_ENDPOINT = '/mail.php'
const REQUEST_TIMEOUT_MS = 15000

// Budget ranges exactly as published on technologybrainz.com/contact.html.
const BUDGET_OPTIONS = ['5,000 - 10,000', '10,000 - 15,000', '15,000 - 20,000', '20,000 - 25,000', '25,000 - Above']

const OTHER_SERVICE = 'other'

const contactNav = [
  { title: 'Home', href: '/', id: 'home' },
  { title: 'About', href: '/about', id: 'about' },
  { title: 'Services', href: '/services', id: 'services' },
  { title: 'Work', href: '/portfolio', id: 'work' },
]

const locations = [
  { code: 'PK', name: 'Pakistan', region: 'South Asia' },
  { code: 'AE', name: 'United Arab Emirates', region: 'Middle East' },
  { code: 'US', name: 'United States of America', region: 'North America' },
]

const faqs = [
  { question: 'How do I get started?', answer: 'Share your requirements through our contact form so we can discuss your project.' },
  { question: 'Can I request multiple services?', answer: 'Yes, we can discuss a combination of services based on your business requirements.' },
  { question: 'Can you work with international clients?', answer: 'Contact our team to discuss your location, requirements, and project scope.' },
]

type FormValues = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  message: string
}

type FieldName = keyof FormValues
type FormErrors = Partial<Record<FieldName, string>>
type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string }

const EMPTY: FormValues = { name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' }
const FIELD_ORDER: FieldName[] = ['name', 'email', 'phone', 'company', 'service', 'budget', 'message']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+()\d\s.-]{7,20}$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  else if (values.name.trim().length < 2) errors.name = 'Your name should be at least 2 characters.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address, like name@company.com.'
  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) errors.phone = 'Please enter a valid phone number using digits, spaces, +, - or brackets.'
  if (!values.service) errors.service = 'Please choose the service you need.'
  if (!values.message.trim()) errors.message = 'Please tell us a little about your project.'
  else if (values.message.trim().length < 10) errors.message = 'Please add a few more details (at least 10 characters).'
  return errors
}

function serviceLabel(value: string) {
  if (value === OTHER_SERVICE) return 'Other'
  return serviceDetails.find(item => item.slug === value)?.name ?? value
}

function initialService() {
  const requested = new URLSearchParams(window.location.search).get('service')
  if (!requested) return ''
  if (requested === OTHER_SERVICE) return OTHER_SERVICE
  return serviceDetails.some(item => item.slug === requested) ? requested : ''
}

function BrandMark({ href = '/', label = 'Technology Brainz home' }: { href?: string; label?: string }) {
  return (
    <a className="wordmark inline-flex items-center" href={href} aria-label={label}>
      <img src="/images/technology-brainz.png" alt="" width="114" height="150" />
      <span>Technology<br />Brainz</span>
    </a>
  )
}

function ContactHeader() {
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
            {contactNav.map(({ title, href, id }, i) => (
              <a key={id} href={href}>
                <Roll>{title}</Roll><sup aria-hidden="true">{number(i)}</sup>
              </a>
            ))}
          </nav>
          <div className="header-actions flex items-center justify-end">
            <Action href="#contact-form" tone="blue">Let&apos;s talk</Action>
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
              {[...contactNav, { title: 'Contact', href: '#contact-form', id: 'contact' }].map(({ title, href, id }, i) => (
                <a key={id} href={href} style={delay(i)} aria-current={id === 'contact' ? 'page' : undefined}>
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

function ContactHero() {
  return (
    <section id="home" className="cp-hero" data-hero-stage="" tabIndex={-1} aria-labelledby="cp-heading">
      <div className="site-width">
        <p className="agency-line cp-hero-eyebrow"><Burst />Get in Touch</p>
        <h1 id="cp-heading" className="cp-hero-title">
          <span className="hero-line"><span>Great things start</span></span>{' '}
          <span className="hero-line cp-hero-blue"><span>with a conversation.<Burst /></span></span>
        </h1>
        <div className="cp-hero-body">
          <p className="cp-hero-lead">
            Have a project in mind, a challenge to solve, or an idea worth exploring? We&apos;d love to hear from you.
          </p>
          <div className="cp-hero-actions">
            <Action href="#contact-form" tone="blue" angle={90}>Start your enquiry</Action>
            <a className="cp-hero-link" href={`mailto:${contact.email}`}>
              <Roll>{contact.email}</Roll><Arrow angle={-45} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, required, error, hint, children }: {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="cp-field" data-invalid={error ? '' : undefined}>
      <label htmlFor={id} className="cp-label">
        {label}
        {required
          ? <span className="cp-required" aria-hidden="true">*</span>
          : <span className="cp-optional">Optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="cp-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="cp-error" role="alert"><span aria-hidden="true">!</span>{error}</p>}
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState<FormValues>(() => ({ ...EMPTY, service: initialService() }))
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [errors, setErrors] = useState<FormErrors>({})
  const [state, setState] = useState<SubmitState>({ status: 'idle' })
  const refs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>>({})
  const statusRef = useRef<HTMLDivElement>(null)
  const preselected = useMemo(() => initialService(), [])

  const submitting = state.status === 'submitting'

  function update(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value }
      setValues(next)
      if (touched[field]) setErrors(validate(next))
      if (state.status === 'error' || state.status === 'success') setState({ status: 'idle' })
    }
  }

  function blur(field: FieldName) {
    return () => {
      setTouched(current => ({ ...current, [field]: true }))
      setErrors(validate(values))
    }
  }

  function describedBy(field: FieldName, hasHint = false) {
    if (errors[field] && touched[field]) return `cf-${field}-error`
    return hasHint ? `cf-${field}-hint` : undefined
  }

  function mailtoFallback() {
    const subject = `Project enquiry${values.name.trim() ? ` from ${values.name.trim()}` : ''}`
    const lines: string[] = [`Name: ${values.name}`, `Email: ${values.email}`]
    if (values.phone) lines.push(`Phone: ${values.phone}`)
    if (values.company) lines.push(`Company: ${values.company}`)
    if (values.service) lines.push(`Service required: ${serviceLabel(values.service)}`)
    if (values.budget) lines.push(`Estimated budget: ${values.budget}`)
    lines.push('', values.message)
    return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched(Object.fromEntries(FIELD_ORDER.map(field => [field, true])))
    const invalid = FIELD_ORDER.filter(field => nextErrors[field])
    if (invalid.length) {
      setState({ status: 'error', message: `Please correct ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`} and try again.` })
      refs.current[invalid[0]]?.focus()
      return
    }

    setState({ status: 'submitting' })
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    try {
      const body = new URLSearchParams({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        company: values.company.trim(),
        Budget: values.budget,
        solution: serviceLabel(values.service),
        message: values.message.trim(),
      })
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body,
        credentials: 'same-origin',
        signal: controller.signal,
      })
      const text = (await response.text()).trim()
      // An HTML document means the request hit a fallback page or a bot challenge,
      // not the mail handler — treat it as a failure rather than a sent message.
      const isHtml = /<(!doctype|html|head|body|script)\b/i.test(text)
      if (!response.ok || isHtml) {
        const serverMessage = !isHtml && text && text.length < 240 ? ` (${text})` : ''
        throw new Error(`The server could not accept your message${serverMessage}.`)
      }
      setState({ status: 'success', message: text && text.length < 240 ? text : 'Thank you — your message has been sent. Our team will be in touch.' })
      setValues({ ...EMPTY })
      setTouched({})
      setErrors({})
    } catch (error) {
      const aborted = error instanceof DOMException && error.name === 'AbortError'
      setState({
        status: 'error',
        message: aborted
          ? 'The request took too long to complete. Your message has not been sent.'
          : `${error instanceof Error && error.message.startsWith('The server') ? error.message : 'We couldn’t reach our mail server.'} Your message has not been sent.`,
      })
    } finally {
      window.clearTimeout(timeout)
    }
  }

  useEffect(() => {
    if (state.status === 'success' || (state.status === 'error' && !Object.keys(errors).length)) {
      statusRef.current?.focus()
    }
  }, [state, errors])

  const visibleError = (field: FieldName) => (touched[field] ? errors[field] : undefined)
  const messageLength = values.message.trim().length

  return (
    <form id="contact-form" className="cp-form" noValidate onSubmit={onSubmit} aria-labelledby="cp-form-title" aria-busy={submitting} tabIndex={-1}>
      <div className="cp-form-head">
        <h3 id="cp-form-title" className="cp-form-title">Project enquiry</h3>
        <p className="cp-form-note"><span aria-hidden="true">*</span> Required fields</p>
      </div>

      <div className="cp-form-grid">
        <Field id="cf-name" label="Full Name" required error={visibleError('name')}>
          <input
            ref={el => { refs.current.name = el }}
            id="cf-name" name="name" type="text" autoComplete="name" required
            value={values.name} onChange={update('name')} onBlur={blur('name')}
            aria-invalid={Boolean(visibleError('name'))} aria-describedby={describedBy('name')}
            disabled={submitting} placeholder="Your full name"
          />
        </Field>
        <Field id="cf-email" label="Email Address" required error={visibleError('email')}>
          <input
            ref={el => { refs.current.email = el }}
            id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" required
            value={values.email} onChange={update('email')} onBlur={blur('email')}
            aria-invalid={Boolean(visibleError('email'))} aria-describedby={describedBy('email')}
            disabled={submitting} placeholder="name@company.com"
          />
        </Field>
        <Field id="cf-phone" label="Phone Number" error={visibleError('phone')}>
          <input
            ref={el => { refs.current.phone = el }}
            id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel"
            value={values.phone} onChange={update('phone')} onBlur={blur('phone')}
            aria-invalid={Boolean(visibleError('phone'))} aria-describedby={describedBy('phone')}
            disabled={submitting} placeholder="+1 555 000 0000"
          />
        </Field>
        <Field id="cf-company" label="Company Name">
          <input
            ref={el => { refs.current.company = el }}
            id="cf-company" name="company" type="text" autoComplete="organization"
            value={values.company} onChange={update('company')}
            disabled={submitting} placeholder="Your company"
          />
        </Field>
        <Field
          id="cf-service" label="Service Required" required error={visibleError('service')}
          hint={preselected && values.service === preselected ? `Preselected from the ${serviceLabel(preselected)} page — change it anytime.` : undefined}
        >
          <div className="cp-select">
            <select
              ref={el => { refs.current.service = el }}
              id="cf-service" name="solution" required
              value={values.service} onChange={update('service')} onBlur={blur('service')}
              aria-invalid={Boolean(visibleError('service'))}
              aria-describedby={describedBy('service', Boolean(preselected && values.service === preselected))}
              disabled={submitting}
            >
              <option value="" disabled>Select a service</option>
              {serviceDetails.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              <option value={OTHER_SERVICE}>Other</option>
            </select>
            <Arrow angle={90} />
          </div>
        </Field>
        <Field id="cf-budget" label="Estimated Budget">
          <div className="cp-select">
            <select
              ref={el => { refs.current.budget = el }}
              id="cf-budget" name="Budget"
              value={values.budget} onChange={update('budget')}
              disabled={submitting}
            >
              <option value="">Select a range</option>
              {BUDGET_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
            <Arrow angle={90} />
          </div>
        </Field>
        <div className="cp-field-wide">
          <Field id="cf-message" label="Project Details" required error={visibleError('message')} hint="Goals, timeline, current website, or anything else that helps us understand the project.">
            <textarea
              ref={el => { refs.current.message = el }}
              id="cf-message" name="message" required rows={6}
              value={values.message} onChange={update('message')} onBlur={blur('message')}
              aria-invalid={Boolean(visibleError('message'))} aria-describedby={describedBy('message', true)}
              disabled={submitting} placeholder="Tell us about your project"
            />
          </Field>
          <span className="cp-count" aria-hidden="true">{messageLength} characters</span>
        </div>
      </div>

      <div className="cp-form-foot">
        <button type="submit" className="action action-blue cp-submit" disabled={submitting}>
          <span className="roll">
            <span>{submitting ? 'Sending…' : 'Send Your Message'}</span>
            <span aria-hidden="true">{submitting ? 'Sending…' : 'Send Your Message'}</span>
          </span>
          <span className="action-icon">{submitting ? <span className="cp-spinner" aria-hidden="true" /> : <Arrow angle={-45} />}</span>
        </button>
        <p className="cp-privacy">Your details are only used to respond to your enquiry.</p>
      </div>

      <div
        ref={statusRef}
        className="cp-status"
        data-state={state.status}
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        {state.status === 'submitting' && <p>Sending your message…</p>}
        {state.status === 'success' && (
          <div className="cp-status-box cp-status-success">
            <strong>Message sent</strong>
            <p>{state.message}</p>
          </div>
        )}
        {state.status === 'error' && (
          <div className="cp-status-box cp-status-error">
            <strong>{Object.keys(errors).length ? 'Check the form' : 'Message not sent'}</strong>
            <p>{state.message}</p>
            {!Object.keys(errors).length && (
              <p className="cp-status-fallback">
                You can <a href={mailtoFallback()}>email your enquiry to {contact.email}</a> or call{' '}
                <a href={`tel:${contact.phone.replace(/ /g, '')}`}>{contact.phone}</a>.
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  )
}

function ContactSection() {
  return (
    <section id="enquiry" className="cp-enquiry" tabIndex={-1} aria-labelledby="cp-enquiry-heading">
      <div className="site-width cp-enquiry-grid">
        <div className="cp-info">
          <ChapterLabel index="01">Contact</ChapterLabel>
          <h2 id="cp-enquiry-heading" className="heading cp-info-heading" data-reveal="words">
            {'Tell us about your project.'.split(' ').map((word, i, all) => (
              <span key={i}>{i > 0 && ' '}<span className="word-mask"><span className={i === all.length - 1 ? 'cp-accent' : undefined} style={delay(i)}>{word}</span></span></span>
            ))}
          </h2>
          <p className="copy cp-info-lead" data-reveal="rise">
            Share your requirements, and let&apos;s explore how we can help bring your ideas to life.
          </p>

          <ul className="cp-channels" data-reveal="rise">
            <li>
              <a href={`mailto:${contact.email}`} className="cp-channel">
                <span className="cp-channel-label">Email</span>
                <span className="cp-channel-value"><Roll>{contact.email}</Roll></span>
                <span className="cp-channel-icon" aria-hidden="true"><Arrow angle={-45} /></span>
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/ /g, '')}`} className="cp-channel">
                <span className="cp-channel-label">Phone</span>
                <span className="cp-channel-value"><Roll>{contact.phone}</Roll></span>
                <span className="cp-channel-icon" aria-hidden="true"><Arrow angle={-45} /></span>
              </a>
            </li>
          </ul>

          <div className="cp-social" data-reveal="rise">
            <h3 className="fine-label">Follow us</h3>
            <ul>
              {contact.socials.map(social => (
                <li key={social.name}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    <Roll>{social.name}</Roll><Arrow angle={-45} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="cp-form-wrap" data-reveal="rise">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

function Locations() {
  return (
    <section id="locations" className="cp-locations" tabIndex={-1} aria-labelledby="cp-locations-heading">
      <div className="site-width">
        <div className="cp-locations-head">
          <ChapterLabel index="02">Our locations</ChapterLabel>
          <h2 id="cp-locations-heading" className="heading cp-locations-heading" data-reveal="words">
            {'Connected across borders.'.split(' ').map((word, i) => (
              <span key={i}>{i > 0 && ' '}<span className="word-mask"><span className={i === 2 ? 'cp-accent-yellow' : undefined} style={delay(i)}>{word}</span></span></span>
            ))}
          </h2>
        </div>
        <ol className="cp-location-list">
          <span className="cp-location-line" aria-hidden="true" />
          {locations.map((location, i) => (
            <li key={location.code} className="cp-location" style={delay(i)} data-reveal="rise">
              <span className="cp-location-dot" aria-hidden="true" />
              <span className="cp-location-num" aria-hidden="true">{number(i)}</span>
              <span className="cp-location-code" aria-hidden="true">{location.code}</span>
              <h3 className="cp-location-name">{location.name}</h3>
              <p className="cp-location-region">{location.region}</p>
            </li>
          ))}
        </ol>
        <p className="cp-locations-note" data-reveal="rise">
          The locations listed by Technology Brainz. Reach us by email or phone wherever you are.
        </p>
      </div>
    </section>
  )
}

function ContactFaq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="cp-faq" tabIndex={-1} aria-labelledby="cp-faq-heading">
      <div className="site-width cp-faq-grid">
        <div>
          <ChapterLabel index="03">Frequently asked questions</ChapterLabel>
          <h2 id="cp-faq-heading" className="heading cp-faq-heading" data-reveal="words">
            {'Before you reach out.'.split(' ').map((word, i, all) => (
              <span key={i}>{i > 0 && ' '}<span className="word-mask"><span className={i >= all.length - 2 ? 'cp-accent' : undefined} style={delay(i)}>{word}</span></span></span>
            ))}
          </h2>
        </div>
        <div className="cp-faq-list" data-reveal="rise">
          {faqs.map((faq, i) => {
            const isOpen = i === open
            return (
              <div key={faq.question} className="cp-faq-item" data-open={isOpen || undefined}>
                <h3 className="cp-faq-h">
                  <button
                    type="button"
                    className="cp-faq-btn"
                    id={`cp-faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`cp-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{faq.question}</span>
                    <span className="cp-faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`cp-faq-panel-${i}`} role="region" aria-labelledby={`cp-faq-btn-${i}`} className="cp-faq-panel" aria-hidden={!isOpen}>
                  <div className="cp-faq-inner"><p className="copy">{faq.answer}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function ContactPage() {
  usePageMotion('contact-page')

  return (
    <div className="contact-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <ContactHeader />
      <main id="main" tabIndex={-1}>
        <ContactHero />
        <ContactSection />
        <Locations />
        <ContactFaq />
      </main>
      <Footer />
    </div>
  )
}
