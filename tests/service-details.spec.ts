import { test, expect, type Page } from '@playwright/test'
import { serviceDetails } from '../src/services/services'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

const slugs = serviceDetails.map(s => s.slug)

test('all seven service pages render unique content, imagery and SEO metadata', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  const titles = new Set<string>()
  const headings = new Set<string>()

  for (const service of serviceDetails) {
    await page.goto(`/services/${service.slug}`)
    await expect(page).toHaveTitle(service.seoTitle)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', service.seoDescription)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://technologybrainz.com/services/${service.slug}`)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', service.seoTitle)
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', service.seoDescription)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://technologybrainz.com/services/${service.slug}`)

    await expect(page.locator('.sd-hero h1')).toHaveText(service.hero.heading)
    await expect(page.locator('.sd-hero-lead')).toHaveText(service.hero.description)
    await expect(page.locator('.sd-hero-frame img')).toHaveAttribute('src', service.hero.image.src)
    await expect(page.locator('.sd-intro-heading')).toHaveText(service.introduction.heading)
    await expect(page.locator('.sd-intro-lead')).toHaveText(service.introduction.description)

    await expect(page.locator('.sd-cap-item')).toHaveCount(service.capabilities.length)
    for (const cap of service.capabilities) {
      await expect(page.locator('.sd-cap-label', { hasText: cap.title })).toHaveCount(1)
    }
    await expect(page.locator('.sd-process-step')).toHaveCount(4)
    for (const step of service.process) {
      await expect(page.locator('.sd-process-body h3', { hasText: step.title })).toHaveCount(1)
    }
    await expect(page.locator('.sd-benefit-title')).toHaveText(service.benefits)
    await expect(page.locator('.sd-faq-item')).toHaveCount(service.faqs.length)
    await expect(page.locator('.sd-related-row')).toHaveCount(3)
    await expect(page.locator('#contact h2')).toHaveText("Let's build together.")
    await expect(page.locator(`#contact .contact-actions a[href="/contact?service=${service.slug}#contact-form"]`)).toHaveCount(1)
    await expect(page.locator('footer')).toBeVisible()

    titles.add(service.seoTitle)
    headings.add(service.hero.heading)
    await noOverflow(page)
  }

  expect(titles.size).toBe(7)
  expect(headings.size).toBe(7)
  expect(errors).toEqual([])
})

test('interactive capability accordion, FAQ accordion and keyboard access work', async ({ page }) => {
  await page.goto('/services/wordpress-development')
  const capBtn = page.locator('.sd-cap-btn').nth(2)
  await capBtn.click()
  await expect(capBtn).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('.sd-cap-name')).toHaveText('Theme Customization')
  await expect(page.locator('.sd-cap-shot[data-current]')).toHaveCount(1)

  await capBtn.focus()
  await page.keyboard.press('Enter')
  await expect(capBtn).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.locator('.sd-cap-btn').nth(3)).toBeFocused()

  const firstFaq = page.locator('.sd-faq-btn').first()
  await expect(firstFaq).toHaveAttribute('aria-expanded', 'true')
  const thirdFaq = page.locator('.sd-faq-btn').nth(2)
  await thirdFaq.click()
  await expect(thirdFaq).toHaveAttribute('aria-expanded', 'true')
  await expect(firstFaq).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.sd-faq-panel').nth(2)).toContainText('Maintenance and technical support')

  // Capability and FAQ region labels are wired
  await expect(page.locator('.sd-cap-btn').first()).toHaveAttribute('aria-controls', 'sd-cap-panel-0')
  await expect(page.locator('.sd-faq-btn').first()).toHaveAttribute('aria-controls', 'sd-faq-panel-0')
})

test('related services, header, footer and CTAs navigate to valid destinations', async ({ page }) => {
  await page.goto('/services/seo')
  const related = page.locator('.sd-related-row')
  await expect(related).toHaveCount(3)
  await expect(related.nth(0)).toHaveAttribute('href', '/services/digital-marketing')
  await expect(related.nth(1)).toHaveAttribute('href', '/services/web-development')
  await expect(related.nth(2)).toHaveAttribute('href', '/services/wordpress-development')

  await related.first().click()
  await expect(page).toHaveURL(/\/services\/digital-marketing$/)
  await expect(page.locator('.sd-hero h1')).toHaveText('Make your brand impossible to overlook.')

  if (await page.locator('.desktop-nav a[href="/services"]').isVisible()) {
    await page.locator('.desktop-nav a[href="/services"]').click()
  } else {
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.locator('.services-hero h1')).toBeVisible()

  await page.goBack()
  await expect(page).toHaveURL(/\/services\/digital-marketing$/)

  await page.locator('footer nav[aria-label="Footer"] a[href="#home"]').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Technology Brainz')
})

test('invalid service slugs show the 404 view and legacy URLs redirect to clean slugs', async ({ page }) => {
  await page.goto('/services/does-not-exist')
  await expect(page.locator('h1')).toContainText("isn't here")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  await expect(page.locator('a[href="/services"]').first()).toBeVisible()
  await expect(page.locator('.sd-hero-title')).not.toContainText('WordPress')

  await page.goto('/ai_automation.html')
  await expect(page).toHaveURL(/\/services\/ai-automation$/)
  await expect(page.locator('.sd-hero h1')).toHaveText('Work smarter. Scale with intelligence.')

  await page.goto('/E_commerce.html')
  await expect(page).toHaveURL(/\/services\/e-commerce$/)
})

test('reduced motion preserves full content and works on every slug', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const slug of slugs) {
    await page.goto(`/services/${slug}`)
    await expect(page.locator('html')).not.toHaveClass(/motion/)
    await expect(page.locator('.sd-parallax').first()).toHaveCSS('transform', 'none')
    await expect(page.locator('.sd-hero h1')).toBeVisible()
    await noOverflow(page)
  }
})

test('mobile navigation dialog and contact CTA work on detail pages', async ({ page }) => {
  await page.goto('/services/social-media-marketing')
  await expect(page.locator('#contact').getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact?service=social-media-marketing#contact-form')
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(0)
  const toggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await toggle.isVisible()) {
    await toggle.click()
    await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toBeVisible()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
    await expect(page).toHaveURL(/\/services$/)
  }
})
