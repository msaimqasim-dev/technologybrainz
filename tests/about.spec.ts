import { test, expect, type Page } from '@playwright/test'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

test('About page flow, verified figures and official teams', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/about')
  await expect(page).toHaveTitle(/About Us \| Technology Brainz/)
  await expect(page.locator('.about-hero h1')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Built for real results.')

  const flow = await page.locator('main > section').evaluateAll(els => els.map(e => e.id || e.getAttribute('aria-label')))
  expect(flow).toEqual(['home', 'about', 'values', 'team', 'mission', 'brands', 'contact'])

  await expect(page.locator('.about-stat-value .sr-only')).toHaveText(['170+', '1.7k', '95%', '4.9'])
  await expect(page.locator('.about-tile-photo .about-tile-title')).toHaveCount(6)
  await expect(page.locator('.about-tile-figure .sr-only')).toHaveText(['80+', '3'])
  for (const name of ['Strategy Team', 'Design Team', 'Development Team', 'Marketing Team']) {
    await expect(page.locator('.about-departments li', { hasText: name })).toHaveCount(1)
  }
  await expect(page.locator('.about-card h3')).toHaveText(['Our mission', 'Our vision', 'Our belief'])

  // Reused homepage footer marquee pause/resume
  await page.locator('footer').evaluate(el => el.scrollIntoView({ block: 'end', behavior: 'instant' }))
  const lap = page.locator('.type-lap').first()
  await expect(lap).toHaveCSS('animation-play-state', 'running')
  await page.getByRole('button', { name: 'Pause motion of the wordmark' }).click()
  await expect(lap).toHaveCSS('animation-play-state', 'paused')

  // Reused homepage contact CTA: a single Contact Us button
  await expect(page.locator('#contact')).toContainText("Let's build together.")
  await expect(page.locator('#contact .contact-actions a')).toHaveAttribute('href', '/contact')
  await expect(page.locator('#contact .contact-actions')).toContainText('Contact Us')
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(0)

  for (const id of ['#home', '#about', '#values', '#team', '#mission', '#brands', '#contact']) {
    await page.locator(id).first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await page.waitForTimeout(80)
    await noOverflow(page)
  }
  expect(errors).toEqual([])
})

test('Hero shares its header, background and label position with the Portfolio hero', async ({ page }) => {
  const read = () => page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
    return {
      background: getComputedStyle(document.querySelector('main')!.parentElement!).backgroundColor,
      logo: getComputedStyle(document.querySelector('.site-header .wordmark img')!).filter,
      label: [Math.round(box('main .agency-line').left), Math.round(box('main .agency-line').top)],
      action: getComputedStyle(document.querySelector('main .action')!).backgroundColor,
      secondLine: getComputedStyle(document.querySelector('h1 .hero-line:last-child > span')!).color,
    }
  })
  await page.goto('/portfolio')
  await page.waitForTimeout(1100)
  const portfolio = await read()
  await page.goto('/about')
  await page.waitForTimeout(1100)
  expect(await read()).toEqual(portfolio)
})

test('Team tiles are equal, level and centred', async ({ page }) => {
  await page.goto('/about')
  await page.locator('#team').evaluate(el => el.scrollIntoView({ block: 'end', behavior: 'instant' }))
  for (const tile of await page.locator('.about-tile').all()) await tile.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1300)
  const layout = await page.locator('.about-tile').evaluateAll(els => {
    const boxes = els.map(el => el.getBoundingClientRect())
    const columns = new Set(boxes.map(box => Math.round(box.left))).size
    const rows = boxes.reduce<DOMRect[][]>((all, box, i) => { (all[Math.floor(i / columns)] ||= []).push(box); return all }, [])
    const spread = (values: number[]) => Math.max(...values) - Math.min(...values)
    return {
      count: boxes.length,
      widths: spread(boxes.map(box => box.width)),
      rowHeights: Math.max(...rows.map(row => spread(row.map(box => box.height)))),
      rowTops: Math.max(...rows.map(row => spread(row.map(box => box.top)))),
      margins: Math.abs(Math.min(...boxes.map(box => box.left)) - (document.documentElement.clientWidth - Math.max(...boxes.map(box => box.right)))),
    }
  })
  expect(layout.count).toBe(8)
  for (const value of [layout.widths, layout.rowHeights, layout.rowTops, layout.margins]) expect(value).toBeLessThan(1.5)
  await noOverflow(page)
})

test('Core values cube turns with the scroll, its tabs and the pause control', async ({ page }) => {
  await page.goto('/about')
  const scene = page.locator('#values')
  await scene.evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'instant' }))
  await expect(scene).toHaveAttribute('data-step', '0')

  await scene.evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + el.scrollHeight - innerHeight - 2, behavior: 'instant' }))
  await expect(scene).toHaveAttribute('data-step', '3')

  const tab = page.getByRole('button', { name: /Smart digital strategy/ })
  await tab.click()
  await expect(scene).toHaveAttribute('data-step', '2')
  await expect(tab).toHaveAttribute('aria-current', 'true')

  const track = page.locator('.about-marquee-track')
  await expect(track).toHaveCSS('animation-play-state', 'running')
  await page.getByRole('button', { name: 'Pause motion of the background words' }).click()
  await expect(track).toHaveCSS('animation-play-state', 'paused')
  await noOverflow(page)
})

test('Mission, vision and belief cards stack on scroll', async ({ page }) => {
  await page.goto('/about')
  const scene = page.locator('#mission')
  const cards = page.locator('.about-card')
  await scene.evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'instant' }))

  const last = page.getByRole('button', { name: 'Our belief' })
  if (await last.isVisible()) {
    // Desktop: the scene is pinned and its index drives the deck.
    await expect(scene).toHaveAttribute('data-step', '0')
    await last.click()
  } else {
    // Touch: every card is sticky, so scroll until the last one reaches the pile.
    await cards.nth(2).evaluate(el => {
      const deck = el.parentElement!.getBoundingClientRect()
      window.scrollTo({ top: deck.bottom + scrollY - el.offsetHeight - 110, behavior: 'instant' })
    })
  }
  await expect(scene).toHaveAttribute('data-step', '2')
  await expect.poll(() => cards.evaluateAll(els => {
    const tops = els.map(el => el.getBoundingClientRect().top)
    return Math.max(...tops) - Math.min(...tops)
  })).toBeLessThan(40)
  await noOverflow(page)
})

test('Showreel and brand artwork open in dialogs and return focus', async ({ page }) => {
  await page.goto('/about')
  const reel = page.getByRole('button', { name: 'Play showreel' })
  await reel.click()
  await expect(page.getByRole('dialog', { name: 'Showreel' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Showreel' })).toHaveCount(0)
  await expect(reel).toBeFocused()

  await expect(page.locator('.about-brand-grid > li')).toHaveCount(6)
  await page.getByRole('button', { name: /View artwork: PIXILA/ }).click()
  const gallery = page.getByRole('dialog', { name: 'Brand gallery' })
  await expect(gallery.getByRole('heading', { name: 'PIXILA' })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(gallery.getByRole('heading', { name: 'elevate' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(gallery).toHaveCount(0)
  await expect(page.locator('.about-brand-next')).toHaveAttribute('href', '/contact')
})

test('Team cards lead to their service pages', async ({ page }) => {
  await page.goto('/about')
  await page.getByRole('link', { name: /SEO Specialists/ }).click()
  await expect(page).toHaveURL(/\/services\/seo$/)
})

test('Navigation connects homepage and /about in both directions and back button works', async ({ page }) => {
  await page.goto('/')
  if (await page.getByRole('button', { name: 'Open navigation menu' }).isVisible()) {
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).getByRole('link', { name: 'About' }).click()
  } else {
    await page.locator('.desktop-nav a[href="/about"]').click()
  }
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator('.about-hero h1')).toBeVisible()

  await page.goBack()
  await expect(page).toHaveURL(/localhost|127\.0\.0\.1/)
  await expect(page.locator('main > section').first()).toHaveAttribute('id', 'home')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Technology Brainz')

  await page.goForward()
  await expect(page).toHaveURL(/\/about$/)

  // Home nav on About page returns to homepage
  const mobileToggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await mobileToggle.isVisible()) {
    await mobileToggle.click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).getByRole('link', { name: 'Home', exact: false }).first().click()
  } else {
    await page.locator('.desktop-nav a[href="/"]').click()
  }
  await expect(page).not.toHaveURL(/\/about/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Technology Brainz')

  // Services link from About page lands on the main Services page
  await page.goto('/about')
  if (await page.getByRole('button', { name: 'Open navigation menu' }).isVisible()) {
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).locator('a[href="/services"]').click()
  } else {
    await page.locator('.desktop-nav a[href="/services"]').click()
  }
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.locator('.services-hero h1')).toBeVisible()
})

test('Mobile navigation dialog works on About page', async ({ page }) => {
  await page.goto('/about')
  const toggle = page.getByRole('button', { name: 'Open navigation menu' })
  if (await toggle.isVisible()) {
    await toggle.click()
    await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toHaveCount(0)
  }
  await noOverflow(page)
})

test('Reduced motion shows the cube and the deck as flat, readable cards', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/about')
  await expect(page.locator('html')).not.toHaveClass(/motion/)
  for (const name of ['Clean design', 'Smooth performance', 'Smart digital strategy', 'Collaborative delivery']) {
    await expect(page.getByRole('heading', { name, level: 3 })).toBeVisible()
  }
  await expect(page.locator('.about-value-tabs')).toBeHidden()
  await expect(page.locator('.about-values-stage')).toHaveCSS('position', 'relative')
  await expect(page.locator('.about-direction-stage')).toHaveCSS('position', 'relative')
  await expect(page.locator('.about-card')).toHaveCount(3)
  await noOverflow(page)
})
