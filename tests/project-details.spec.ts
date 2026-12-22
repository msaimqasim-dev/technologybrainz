import { test, expect, type Page } from '@playwright/test'
import { projectDetails } from '../src/portfolio/projects'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

test('every project detail page renders verified content and SEO metadata', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  const titles = new Set<string>()

  for (const project of projectDetails) {
    await page.goto(`/portfolio/${project.slug}`)
    await expect(page).toHaveTitle(project.seoTitle)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', project.seoDescription)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://technologybrainz.com/portfolio/${project.slug}`)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', project.seoTitle)
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', project.seoDescription)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://technologybrainz.com/portfolio/${project.slug}`)

    await expect(page.locator('.pd-hero-title')).toHaveText(project.title)
    await expect(page.locator('.pd-hero-summary')).toHaveText(project.summary)
    await expect(page.locator('.pd-hero-frame img')).toHaveAttribute('src', project.hero.src)
    await expect(page.locator('.pd-hero-meta dd').first()).toHaveText(project.category)

    await expect(page.locator('.pd-overview-lead')).toHaveText(project.overview.introduction)
    for (const service of project.overview.services) {
      await expect(page.locator('.pd-fact-list li', { hasText: service })).toHaveCount(1)
    }

    if (project.challenge) {
      await expect(page.locator('.pd-block-tint')).toHaveCount(1)
      await expect(page.locator('.pd-block-tint .pd-block-copy')).toHaveText(project.challenge.body)
    } else {
      await expect(page.locator('.pd-block-tint')).toHaveCount(0)
    }

    if (project.approach) {
      await expect(page.locator('.pd-block-light')).toHaveCount(1)
      await expect(page.locator('.pd-block-light .pd-block-copy')).toHaveText(project.approach.body)
    } else {
      await expect(page.locator('.pd-block-light')).toHaveCount(0)
    }

    await expect(page.locator('.pd-shot')).toHaveCount(project.showcase.length)
    if (project.outcome) {
      await expect(page.locator('.pd-outcome-item')).toHaveText(project.outcome.deliverables)
    } else {
      await expect(page.locator('.pd-outcome')).toHaveCount(0)
    }

    await expect(page.locator('.pd-next-card')).toHaveCount(1)
    await expect(page.locator('#contact')).toContainText("Let's build together.")
    await expect(page.locator('#contact').getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact')
    await expect(page.locator('footer')).toBeVisible()

    titles.add(project.seoTitle)
    await noOverflow(page)
  }

  expect(titles.size).toBe(projectDetails.length)
  expect(errors).toEqual([])
})

test('next project navigation cycles through the portfolio', async ({ page }) => {
  for (let i = 0; i < projectDetails.length; i++) {
    const current = projectDetails[i]
    const expected = projectDetails[(i + 1) % projectDetails.length]
    await page.goto(`/portfolio/${current.slug}`)
    const card = page.locator('.pd-next-card')
    await expect(card).toHaveAttribute('href', `/portfolio/${expected.slug}`)
    await expect(page.locator('.pd-next-title')).toHaveText(expected.title)
  }

  // Wrap-around: last project leads back to the first
  await page.goto(`/portfolio/${projectDetails[projectDetails.length - 1].slug}`)
  await page.locator('.pd-next-card').click()
  await expect(page).toHaveURL(`/portfolio/${projectDetails[0].slug}`)

  // Back link returns to the portfolio listing
  await page.locator('.pd-back-link').click()
  await expect(page).toHaveURL(/\/portfolio$/)
  await expect(page.locator('.pf-hero h1')).toContainText('Good ideas.')
})

test('project detail pages navigate between services and portfolio', async ({ page }) => {
  await page.goto('/portfolio/creative-brand-identity')
  const mobileToggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await mobileToggle.isVisible()) {
    await mobileToggle.click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/services"]').click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/portfolio\/creative-brand-identity$/)
  await expect(page.locator('.pd-hero-title')).toHaveText('Creative Brand Identity')
})

test('project CTA leads to the contact page form', async ({ page }) => {
  await page.goto('/portfolio/creative-brand-identity')
  await page.locator('#contact').getByRole('link', { name: 'Contact Us' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.locator('.cp-hero-title')).toContainText('Great things start')
  await expect(page.locator('#contact-form')).toBeVisible()
})

test('project detail pages work with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const project of projectDetails) {
    await page.goto(`/portfolio/${project.slug}`)
    await expect(page.locator('html')).not.toHaveClass(/motion/)
    await expect(page.locator('.pd-parallax').first()).toHaveCSS('transform', 'none')
    await expect(page.locator('.pd-hero-title')).toBeVisible()
    await noOverflow(page)
  }
})
