import { test, expect, type Page } from '@playwright/test'
import { projectDetails, projectCategories, galleryArtwork } from '../src/portfolio/projects'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

test('portfolio hero, filters and project grid work', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/portfolio')
  await expect(page).toHaveTitle(/Portfolio \| Technology Brainz/)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Explore Technology Brainz work/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://technologybrainz.com/portfolio')

  await expect(page.locator('.pf-hero h1')).toContainText('Good ideas.')
  await expect(page.locator('.pf-hero h1')).toContainText('Exceptional execution.')
  await expect(page.locator('.pf-hero-lead')).toContainText('Explore our work across design, development, and digital marketing')

  const flow = await page.locator('main > section').evaluateAll(els => els.map(e => e.id))
  expect(flow).toEqual(['home', 'work', 'contact'])

  // Category filters
  // Only categories with at least one published project are offered as filters
  const visibleCategories = projectCategories.filter(({ value }) => value === 'all' || projectDetails.some(project => project.category === value))
  await expect(page.locator('.pf-filter')).toHaveCount(visibleCategories.length)
  expect(visibleCategories.map(c => c.value)).not.toContain('Digital Marketing')
  await expect(page.locator('.pf-filter').first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.pf-project')).toHaveCount(projectDetails.length)
  await expect(page.locator('.pf-filter-status')).toContainText(`Showing ${projectDetails.length} projects`)

  for (const { label, value } of visibleCategories.slice(1)) {
    const button = page.locator('.pf-filter', { hasText: label })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    const expected = value === 'all'
      ? projectDetails.length
      : projectDetails.filter(project => project.category === value).length
    await expect(page.locator('.pf-project')).toHaveCount(expected)
    await expect(page.locator('.pf-filter-status')).toContainText(`Showing ${expected}`)
  }

  // Return to All Projects and verify links to detail pages
  await page.locator('.pf-filter').first().click()
  await expect(page.locator('.pf-project')).toHaveCount(projectDetails.length)
  for (const project of projectDetails) {
    await expect(page.locator(`.pf-project-link[href="/portfolio/${project.slug}"]`)).toHaveCount(1)
  }

  // Brand artwork gallery
  await expect(page.locator('.pf-gallery-grid li')).toHaveCount(galleryArtwork.length)

  // Contact CTA
  await expect(page.locator('#contact')).toContainText("Let's build together.")
  await expect(page.locator('#contact').getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact')
  await expect(page.locator('footer')).toBeVisible()

  for (const id of ['#home', '#work', '#contact']) {
    await page.locator(id).first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await page.waitForTimeout(80)
    await noOverflow(page)
  }
  expect(errors).toEqual([])
})

test('portfolio cards link to project detail pages', async ({ page }) => {
  await page.goto('/portfolio')
  await page.locator('.pf-project-link').first().click()
  await expect(page).toHaveURL(/\/portfolio\/e-commerce-growth-platform$/)
  await expect(page.locator('.pd-hero-title')).toHaveText('E-commerce Growth Platform')

  await page.goBack()
  await expect(page).toHaveURL(/\/portfolio$/)
  await expect(page.locator('.pf-hero h1')).toContainText('Good ideas.')

  await page.locator('.pf-strip-item').nth(2).click()
  await expect(page).toHaveURL(/\/portfolio\/seo-lead-generation-website$/)
})

test('navigation connects portfolio with other pages', async ({ page }) => {
  await page.goto('/portfolio')
  const mobileToggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await mobileToggle.isVisible()) {
    await mobileToggle.click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/services"]').click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.locator('.services-hero h1')).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/\/portfolio$/)

  if (await mobileToggle.isVisible()) {
    await mobileToggle.click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/about"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/about"]').click()
  }
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator('.about-hero h1')).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/\/portfolio$/)

  // Footer Work link scrolls to this page's own project showcase
  await page.locator('footer nav[aria-label="Footer"] a[href="#work"]').click()
  await expect(page).toHaveURL(/\/portfolio#work$/)
  await expect.poll(() => page.locator('#work').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeLessThan(200)
})

test('homepage Work nav routes to the portfolio page (desktop and mobile)', async ({ page }) => {
  await page.goto('/')
  const mobileToggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await mobileToggle.isVisible()) {
    await mobileToggle.click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/portfolio"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/portfolio"]').click()
  }
  await expect(page).toHaveURL(/\/portfolio$/)
  await expect(page.locator('.pf-hero h1')).toContainText('Good ideas.')
  await expect(page.locator('.pf-project')).toHaveCount(projectDetails.length)
})

test('invalid project slug shows 404', async ({ page }) => {
  await page.goto('/portfolio/not-a-real-project')
  await expect(page.locator('h1')).toContainText("isn't here")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
})

test('reduced motion keeps portfolio content accessible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/portfolio')
  await expect(page.locator('html')).not.toHaveClass(/motion/)
  await expect(page.locator('.pf-hero h1')).toBeVisible()
  await expect(page.locator('.pf-filter').first()).toBeVisible()
  await page.locator('.pf-filter').nth(1).click()
  await expect(page.locator('.pf-project')).toHaveCount(1)
  await noOverflow(page)
})
