import { test, expect, type Page } from '@playwright/test'
import { serviceDetails } from '../src/services/services'
import { projectDetails } from '../src/portfolio/projects'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

const titles = [
  'WordPress Development',
  'AI & Automation',
  'E-commerce',
  'Digital Marketing',
  'Search Engine Optimization (SEO)',
  'Social Media Marketing',
  'Web Development',
]

test('services page flow, copy and every service destination', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/services')
  await expect(page).toHaveTitle(/Services \| Technology Brainz/)
  await expect(page.locator('.sv-hero h1')).toContainText('Digital solutions')
  await expect(page.locator('.sv-hero h1')).toContainText("built for what's next.")
  await expect(page.locator('.sv-hero-lead')).toContainText('We combine creative design, intelligent technology, and digital strategy')
  await expect(page.locator('.sv-hero-eyebrow')).toHaveText('Our Services')

  const flow = await page.locator('main > section').evaluateAll(els => els.map(e => e.id))
  expect(flow).toEqual(['home', 'services-overview', 'our-services', 'creative', 'our-process', 'why-us', 'selected-work', 'faq', 'contact'])

  // Intro bento: experience counter, photo card, yellow service index
  await expect(page.locator('#services-overview h2')).toHaveText('Everything you need to move forward.')
  await expect(page.locator('.sv-card')).toHaveCount(3)
  await expect(page.locator('.sv-counter .sr-only')).toHaveText('12+')
  await expect(page.locator('.sv-card-yellow .sv-tags a')).toHaveCount(7)

  // Seven service rows, each with its own detail destination
  await expect(page.locator('.sv-row')).toHaveCount(7)
  await expect(page.locator('.sv-row-title')).toHaveText(titles)
  for (const service of serviceDetails) {
    await expect(page.locator(`.sv-row a.sv-row-cta[href="/services/${service.slug}"]`)).toHaveCount(1)
    await expect(page.locator(`.sv-card-yellow .sv-tags a[href="/services/${service.slug}"]`)).toHaveCount(1)
  }
  await expect(page.locator('.sv-row').first().locator('.sv-row-caps li')).toHaveText([
    'Custom WordPress development', 'Theme customization', 'Website optimization', 'Ongoing maintenance',
  ])

  // Creative, process, why-us, work, FAQ and CTA
  await expect(page.locator('.sv-feature')).toHaveCount(2)
  await expect(page.locator('.sv-feature-title')).toHaveText(['Branding', 'UI/UX Design'])
  await expect(page.locator('.sv-step')).toHaveCount(4)
  await expect(page.locator('.sv-step-title')).toHaveText(['Discover', 'Strategize', 'Create', 'Optimize'])
  await expect(page.locator('.sv-why-title')).toHaveText([
    'Multidisciplinary expertise',
    'Business-focused solutions',
    'User-centered approach',
    'Collaborative communication',
    'Performance-driven execution',
  ])
  await expect(page.locator('.sv-work-card')).toHaveCount(projectDetails.length)
  for (const project of projectDetails) {
    await expect(page.locator(`.sv-work-card[href="/portfolio/${project.slug}"]`)).toHaveCount(1)
  }
  await expect(page.getByRole('link', { name: 'View All Work' })).toHaveAttribute('href', '/portfolio')
  await expect(page.locator('.sv-faq-item')).toHaveCount(5)
  // Closing CTA uses the same component as the home page, with the services copy
  await expect(page.locator('#contact')).toHaveClass(/\bcontact\b/)
  await expect(page.locator('#contact h2')).toHaveText("Let's build together.")
  await expect(page.locator('#contact p')).toHaveCount(0)
  await expect(page.locator('#contact').getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact')
  await expect(page.locator('#contact .contact-rim img')).toHaveCount(4)

  await expect(page.locator('footer')).toBeVisible()
  await noOverflow(page)
  expect(errors).toEqual([])
})

test('every services image loads and every page image is local', async ({ page }) => {
  await page.goto('/services')
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= total; y += 500) {
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.waitForTimeout(30)
  }
  await page.waitForTimeout(400)
  const broken = await page.evaluate(() => [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.getAttribute('src')))
  expect(broken).toEqual([])
  const remote = await page.evaluate(() => [...document.images].map(img => img.src).filter(src => !src.startsWith(location.origin)))
  expect(remote).toEqual([])
})

test('service rows pair each service with its own image, copy and capabilities', async ({ page }) => {
  await page.goto('/services')
  for (const service of serviceDetails) {
    const row = page.locator(`#service-${service.slug}`)
    await expect(row.locator('.sv-row-media img')).toHaveAttribute('src', /\/images\//)
    await expect(row.locator('.sv-row-tag')).not.toBeEmpty()
    await expect(row.locator('.sv-row-caps li')).toHaveCount(4)
    await expect(row.locator('.sv-row-cta')).toHaveAttribute('aria-label', /^Explore Service: /)
  }
  // All seven row images are distinct photographs
  const sources = await page.locator('.sv-row-media img').evaluateAll(imgs => imgs.map(img => img.getAttribute('src')))
  expect(new Set(sources).size).toBe(7)
  // The e-commerce row uses the verified storefront artwork
  await expect(page.locator('#service-e-commerce .sv-row-media img')).toHaveAttribute('src', '/images/work/ecommerce.webp')
})

test('hero, creative, process and why-us use the assigned photos', async ({ page }) => {
  await page.goto('/services')
  await expect(page.locator('.sv-banner-main img')).toHaveAttribute('src', '/images/stock/development/code-laptop-blue-light.webp')
  await expect(page.locator('.sv-banner-left img')).toHaveAttribute('src', '/images/stock/agency/team-meeting-yellow-accents.webp')
  await expect(page.locator('.sv-banner-right img')).toHaveAttribute('src', '/images/stock/marketing/analytics-laptop-blue.webp')
  await expect(page.locator('.sv-feature img').first()).toHaveAttribute('src', '/images/stock/design/blue-notebook-stationery.webp')
  await expect(page.locator('.sv-feature img').nth(1)).toHaveAttribute('src', '/images/stock/design/ui-designer-desktop.webp')
  const steps = await page.locator('.sv-step-media img').evaluateAll(imgs => imgs.map(img => img.getAttribute('src')))
  expect(steps).toEqual([
    '/images/stock/agency/brainstorming-glass-board.webp',
    '/images/stock/agency/strategy-planning-overhead.webp',
    '/images/stock/design/laptop-monitors-design-work.webp',
    '/images/stock/marketing/analytics-laptop-blue.webp',
  ])
  await expect(page.locator('.sv-why-main img')).toHaveAttribute('src', '/images/stock/agency/team-meeting-yellow-accents.webp')
  await expect(page.locator('.sv-why-second img')).toHaveAttribute('src', '/images/stock/agency/office-collaboration.webp')
})

test('process steps light up while scrolling and dim when scrolling back', async ({ page }) => {
  await page.goto('/services')
  if ((page.viewportSize()?.width ?? 0) < 961) return
  await page.locator('#our-process').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.locator('.sv-steps').evaluate(el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }))
  await expect.poll(() => page.locator('.sv-step[data-lit]').count()).toBe(4)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(() => page.locator('.sv-step[data-lit]').count()).toBe(0)
})

test('FAQ accordion: keyboard navigation, animated state and inert closed panels', async ({ page }) => {
  await page.goto('/services')
  const first = page.locator('#sv-faq-btn-0')
  const second = page.locator('#sv-faq-btn-1')
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#sv-faq-panel-1')).toHaveAttribute('inert', '')
  await first.focus()
  await page.keyboard.press('ArrowDown')
  await expect(second).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(second).toHaveAttribute('aria-expanded', 'true')
  await expect(first).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#sv-faq-panel-0')).toHaveAttribute('inert', '')
  await page.keyboard.press('End')
  await expect(page.locator('#sv-faq-btn-4')).toBeFocused()
  await page.keyboard.press('Home')
  await expect(first).toBeFocused()
})

test('keyboard focus cannot reach collapsed FAQ answers', async ({ page }) => {
  await page.goto('/services')
  expect(await page.locator('#sv-faq-panel-1 a, #sv-faq-panel-1 button').count()).toBe(0)
  await page.locator('#sv-faq-btn-1').click()
  await expect(page.locator('#sv-faq-panel-1')).not.toHaveAttribute('inert', '')
})

test('explore service links and header navigation reach the right pages', async ({ page }) => {
  await page.goto('/services')
  await page.locator('#service-ai-automation .sv-row-cta').click()
  await expect(page).toHaveURL(/\/services\/ai-automation$/)
  await expect(page.locator('.sd-hero-title')).toHaveText('Work smarter. Scale with intelligence.')

  await page.goto('/services')
  await page.locator('.sv-card-yellow .sv-tags a[href="/services/seo"]').click()
  await expect(page).toHaveURL(/\/services\/seo$/)

  await page.goto('/')
  if (await page.getByRole('button', { name: 'Open navigation menu' }).isVisible()) {
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/services"]').click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.locator('.sv-hero h1')).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await page.goForward()
  await expect(page).toHaveURL(/\/services$/)
})

test('selected work opens the matching /portfolio/[slug] pages', async ({ page }) => {
  await page.goto('/services')
  await page.locator(`.sv-work-card[href="/portfolio/${projectDetails[0].slug}"]`).click()
  await expect(page).toHaveURL(new RegExp(`/portfolio/${projectDetails[0].slug}$`))
  await expect(page.locator('.pd-hero-title')).toHaveText(projectDetails[0].title)
})

test('reduced motion keeps the services content usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/services')
  await expect(page.locator('html')).not.toHaveClass(/motion/)
  await expect(page.locator('.sv-hero h1')).toBeVisible()
  await expect(page.locator('.sv-row').first()).toBeVisible()
  await page.locator('#sv-faq-btn-2').click()
  await expect(page.locator('#sv-faq-btn-2')).toHaveAttribute('aria-expanded', 'true')
  await noOverflow(page)
})
