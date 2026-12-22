import { test, expect, type Page } from '@playwright/test'
import { serviceDetails } from '../src/services/services'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

async function fillValid(page: Page) {
  await page.getByLabel('Full Name').fill('Jane Doe')
  await page.getByLabel('Email Address').fill('jane@example.com')
  await page.getByLabel('Phone Number').fill('+1 555 010 0199')
  await page.getByLabel('Company Name').fill('Example Co')
  await page.getByLabel('Service Required').selectOption('web-development')
  await page.getByLabel('Estimated Budget').selectOption('10,000 - 15,000')
  await page.getByLabel('Project Details').fill('We need a new responsive company website.')
}

test('contact page content, verified details, locations and SEO', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/contact')
  await expect(page).toHaveTitle('Contact | Technology Brainz')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://technologybrainz.com/contact')

  await expect(page.locator('.cp-hero-eyebrow')).toHaveText('Get in Touch')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Great things start with a conversation.')
  await expect(page.locator('.cp-hero-lead')).toHaveText("Have a project in mind, a challenge to solve, or an idea worth exploring? We'd love to hear from you.")

  const flow = await page.locator('main > section').evaluateAll(els => els.map(e => e.id))
  expect(flow).toEqual(['home', 'enquiry', 'locations', 'faq'])

  await expect(page.locator('#cp-enquiry-heading')).toHaveText('Tell us about your project.')
  await expect(page.locator('.cp-info-lead')).toHaveText("Share your requirements, and let's explore how we can help bring your ideas to life.")
  await expect(page.locator('.cp-channel').nth(0)).toHaveAttribute('href', 'mailto:info@technologybrainz.com')
  await expect(page.locator('.cp-channel').nth(1)).toHaveAttribute('href', 'tel:+923051215151')
  await expect(page.locator('.cp-channel').nth(1)).toContainText('+92 305 1215151')
  await expect(page.locator('.cp-social a')).toHaveCount(3)
  await expect(page.locator('.cp-social a').nth(0)).toHaveAttribute('href', 'https://www.instagram.com/technologybrainz/')
  await expect(page.locator('.cp-social a').nth(1)).toHaveAttribute('href', 'https://www.linkedin.com/company/technology-brainz/')
  await expect(page.locator('.cp-social a').nth(2)).toHaveAttribute('href', 'https://www.facebook.com/technologybrainz1')

  await expect(page.locator('#cp-locations-heading')).toHaveText('Connected across borders.')
  await expect(page.locator('.cp-location-name')).toHaveText(['Pakistan', 'United Arab Emirates', 'United States of America'])
  await expect(page.locator('#locations iframe, #locations address')).toHaveCount(0)

  await expect(page.locator('footer')).toBeVisible()
  await noOverflow(page)
  expect(errors).toEqual([])
})

test('form has accessible labels and dynamic service options', async ({ page }) => {
  await page.goto('/contact')
  for (const label of ['Full Name', 'Email Address', 'Phone Number', 'Company Name', 'Service Required', 'Estimated Budget', 'Project Details']) {
    await expect(page.getByLabel(label)).toBeVisible()
  }
  for (const id of ['cf-name', 'cf-email', 'cf-service', 'cf-message']) {
    await expect(page.locator(`#${id}`)).toHaveAttribute('required', '')
  }
  const options = await page.locator('#cf-service option:not([disabled])').allTextContents()
  expect(options).toEqual([...serviceDetails.map(service => service.name), 'Other'])
  expect(options).toHaveLength(8)
  await expect(page.locator('#cf-budget option')).toHaveCount(6)
  await expect(page.getByRole('button', { name: 'Send Your Message' })).toBeVisible()
})

test('validation blocks empty and invalid submissions without contacting the server', async ({ page }) => {
  let posted = 0
  await page.route('**/mail.php', route => { posted++; return route.fulfill({ status: 200, body: 'ok' }) })
  await page.goto('/contact')

  await page.getByRole('button', { name: 'Send Your Message' }).click()
  await expect(page.locator('.cp-error')).toHaveCount(4)
  await expect(page.getByLabel('Full Name')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Full Name')).toBeFocused()
  await expect(page.getByLabel('Full Name')).toHaveAttribute('aria-describedby', 'cf-name-error')
  await expect(page.locator('.cp-status')).toContainText('Please correct the 4 highlighted fields')

  await page.getByLabel('Full Name').fill('Jane Doe')
  await page.getByLabel('Email Address').fill('not-an-email')
  await page.getByLabel('Phone Number').fill('abc')
  await page.getByLabel('Project Details').fill('short')
  await page.getByRole('button', { name: 'Send Your Message' }).click()
  await expect(page.locator('#cf-email-error')).toContainText('valid email')
  await expect(page.locator('#cf-phone-error')).toContainText('valid phone')
  await expect(page.locator('#cf-message-error')).toContainText('at least 10 characters')
  await expect(page.locator('#cf-service-error')).toContainText('choose the service')
  await expect(page.getByLabel('Email Address')).toBeFocused()
  expect(posted).toBe(0)
})

test('successful server response shows confirmation and sends the existing field names', async ({ page }) => {
  let body = ''
  await page.route('**/mail.php', async route => {
    body = route.request().postData() || ''
    await new Promise(resolve => setTimeout(resolve, 400))
    await route.fulfill({ status: 200, contentType: 'text/plain', body: 'Thank You! Your message has been sent.' })
  })
  await page.goto('/contact')
  await fillValid(page)
  const submit = page.locator('.cp-submit')
  await submit.click()

  // Loading state
  await expect(submit).toBeDisabled()
  await expect(submit).toContainText('Sending…')
  await expect(page.locator('#contact-form')).toHaveAttribute('aria-busy', 'true')

  await expect(page.locator('.cp-status-success')).toContainText('Message sent')
  await expect(page.locator('.cp-status-success')).toContainText('Thank You! Your message has been sent.')
  await expect(submit).toBeEnabled()
  await expect(page.getByLabel('Full Name')).toHaveValue('')

  const params = new URLSearchParams(body)
  expect(params.get('name')).toBe('Jane Doe')
  expect(params.get('email')).toBe('jane@example.com')
  expect(params.get('phone')).toBe('+1 555 010 0199')
  expect(params.get('company')).toBe('Example Co')
  expect(params.get('solution')).toBe('Web Development')
  expect(params.get('Budget')).toBe('10,000 - 15,000')
  expect(params.get('message')).toBe('We need a new responsive company website.')
})

test('server errors and HTML fallback pages are reported as not sent', async ({ page }) => {
  await page.route('**/mail.php', route => route.fulfill({ status: 500, contentType: 'text/plain', body: 'Oops! Something went wrong.' }))
  await page.goto('/contact')
  await fillValid(page)
  await page.locator('.cp-submit').click()
  await expect(page.locator('.cp-status-error')).toContainText('Message not sent')
  await expect(page.locator('.cp-status-error')).toContainText('Oops! Something went wrong.')
  await expect(page.locator('.cp-status-success')).toHaveCount(0)
  await expect(page.getByLabel('Full Name')).toHaveValue('Jane Doe')
  const fallback = page.locator('.cp-status-fallback a').first()
  await expect(fallback).toHaveAttribute('href', /^mailto:info@technologybrainz\.com\?subject=Project%20enquiry%20from%20Jane%20Doe/)

  await page.unroute('**/mail.php')
  await page.route('**/mail.php', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><html><body>Fallback</body></html>' }))
  await page.locator('.cp-submit').click()
  await expect(page.locator('.cp-status-error')).toContainText('Message not sent')
  await expect(page.locator('.cp-status-success')).toHaveCount(0)
})

test('without a mail handler the real request fails honestly', async ({ page }) => {
  // No mock: the preview server has no /mail.php, so the request must not report success.
  await page.goto('/contact')
  await fillValid(page)
  await page.locator('.cp-submit').click()
  await expect(page.locator('.cp-status-error')).toContainText('Message not sent')
  await expect(page.locator('.cp-status-success')).toHaveCount(0)
})

test('service pages preselect the matching service in the form', async ({ page }) => {
  await page.goto('/contact?service=seo')
  await expect(page.getByLabel('Service Required')).toHaveValue('seo')
  await expect(page.locator('#cf-service-hint')).toContainText('Search Engine Optimization (SEO)')

  await page.goto('/contact?service=not-real')
  await expect(page.getByLabel('Service Required')).toHaveValue('')

  await page.goto('/services/ai-automation')
  await page.locator('#contact .contact-actions .action').click()
  await expect(page).toHaveURL(/\/contact\?service=ai-automation#contact-form$/)
  await expect(page.getByLabel('Service Required')).toHaveValue('ai-automation')
})

test('FAQ accordion is accessible and toggles', async ({ page }) => {
  await page.goto('/contact')
  const buttons = page.locator('.cp-faq-btn')
  await expect(buttons).toHaveText(['How do I get started?', 'Can I request multiple services?', 'Can you work with international clients?'])
  await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'true')
  await buttons.nth(2).focus()
  await page.keyboard.press('Enter')
  await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true')
  await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#cp-faq-panel-2')).toContainText('Contact our team to discuss your location')
})

test('Primary navigation has no Process item and Let\'s talk opens the contact page', async ({ page }) => {
  const routes = ['/', '/about', '/services', '/services/web-development', '/portfolio', '/portfolio/e-commerce-growth-platform', '/contact']
  for (const path of routes) {
    await page.goto(path)
    const header = page.locator('.site-header')
    await expect(header.locator('.desktop-nav > a')).toHaveText([/^Home/, /^About/, /^Services/, /^Work/])
    await expect(header.locator('.desktop-nav a', { hasText: 'Process' })).toHaveCount(0)
    const cta = header.locator('.header-actions .action')
    await expect(cta).toContainText("Let's talk")
    // On the contact page the same button already leads to the enquiry form.
    await expect(cta).toHaveAttribute('href', path === '/contact' ? '#contact-form' : '/contact')
    if (path === '/contact') await expect(cta).toBeVisible()
  }

  // The mobile menu also leaves Process out of the primary list (the footer's Explore list is separate).
  await page.goto('/')
  await expect(page.locator('.footer nav[aria-label="Footer"] a', { hasText: 'Process' })).toHaveCount(1)

  for (const from of ['/', '/about', '/services', '/portfolio']) {
    await page.goto(from)
    await page.locator('.site-header .header-actions .action').click()
    await expect(page).toHaveURL(/\/contact$/)
    await expect(page).toHaveTitle(/Contact \| Technology Brainz/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Great things start with a conversation.')
  }
})

test('navigation reaches the contact page and no blog links exist', async ({ page }) => {
  for (const path of ['/', '/about', '/services', '/portfolio', '/contact']) {
    await page.goto(path)
    await expect(page.locator('a[href*="blog" i]')).toHaveCount(0)
    await expect(page.getByRole('link', { name: /^blog$/i })).toHaveCount(0)
  }
  await page.goto('/portfolio')
  await page.locator('#contact').getByRole('link', { name: 'Contact Us' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Great things start with a conversation.')
})

test('every CTA section has a single Contact Us button and no mailto button', async ({ page }) => {
  const routes: { path: string; href: string }[] = [
    { path: '/', href: '/contact' },
    { path: '/about', href: '/contact' },
    { path: '/services', href: '/contact' },
    { path: '/services/seo', href: '/contact?service=seo#contact-form' },
    { path: '/portfolio', href: '/contact' },
    { path: '/portfolio/creative-brand-identity', href: '/contact' },
  ]
  for (const { path, href } of routes) {
    await page.goto(path)
    const cta = page.locator('main #contact')
    await expect(cta).toBeVisible()
    const buttons = cta.locator('a.action')
    await expect(buttons).toHaveCount(1)
    await expect(cta.getByRole('link', { name: 'Contact Us' })).toHaveCount(1)
    await expect(buttons).toHaveAttribute('href', href)
    await expect(cta.locator('a[href^="mailto:"]')).toHaveCount(0)
    await expect(cta.locator('button')).toHaveCount(0)
  }
})

test('reduced motion keeps the contact page usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/contact')
  await expect(page.locator('html')).not.toHaveClass(/motion/)
  await expect(page.locator('#contact-form')).toBeVisible()
  await noOverflow(page)
})
