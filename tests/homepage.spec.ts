import { test, expect, type Page } from '@playwright/test'

async function go(page: Page, selector: string, fraction = 0) {
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('lenis-scrolling'))).toBe(false)
  await page.locator(selector).evaluate((el, fraction) => {
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar'))
    const rect = el.getBoundingClientRect()
    window.scrollTo({ top: rect.top + scrollY - bar + fraction * Math.max(0, rect.height - innerHeight + bar), behavior: 'instant' })
  }, fraction)
}

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
}

test('section order, navigation and the original showreel', async ({ page }) => {
  await page.goto('/')
  const sections = await page.locator('main > section').evaluateAll(els => els.map(e => e.id || e.className))
  expect(sections).toEqual(['home', 'clients', 'about', 'services', 'work', 'results', 'process', 'reviews', 'contact'])
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Technology Brainz')
  await page.getByRole('button', { name: 'Play showreel' }).click()
  await expect.poll(() => page.locator('video').evaluate(v => v.currentTime)).toBeGreaterThan(.15)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.goto('/#about')
  await expect.poll(() => page.locator('#about').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeLessThan(80)
  await page.goto('/')
  if (await page.getByRole('button', { name: 'Open navigation menu' }).isVisible()) {
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('navigation', { name: 'Mobile', exact: true }).getByRole('link', { name: 'About' }).click()
  } else await page.locator('.desktop-nav a[href="/about"]').click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator('.about-hero h1')).toBeVisible()
  await noOverflow(page)
})

test('About fan opens on entry; its compact image strip reaches both ends', async ({ page }) => {
  await page.goto('/#about')
  const next = page.getByRole('button', { name: 'Next studio image' })
  if (await next.isVisible()) {
    for (let i = 0; i < 5 && await next.isEnabled(); i++) {
      await next.click()
      await page.waitForTimeout(550)
    }
    await expect(next).toBeDisabled()
    const track = page.locator('.fan-pictures')
    expect(await track.evaluate(e => e.scrollWidth - e.clientWidth - e.scrollLeft)).toBeLessThan(2)
    const prev = page.getByRole('button', { name: 'Previous studio image' })
    for (let i = 0; i < 5 && await prev.isEnabled(); i++) { await prev.click(); await page.waitForTimeout(550) }
    await expect(prev).toBeDisabled()
  } else {
    for (const ratio of [.3, 1.1]) {
      await page.locator('.fan-field').evaluate((e, r) => scrollTo({top: e.getBoundingClientRect().top + scrollY + e.querySelector<HTMLElement>('[data-ruler]')!.offsetHeight * r - innerHeight, behavior: 'instant'}), ratio)
      await expect.poll(() => page.locator('.fan-field').evaluate(e => Number(e.style.getPropertyValue('--cue')))).toBeCloseTo(ratio < 1 ? 0 : 1, 2)
    }
  }
  await noOverflow(page)
})

test('service images, selected labels and controls stay synchronized', async ({ page }) => {
  await page.goto('/#services')
  const scene = page.locator('#services-scene')
  await go(page, '#services-scene')
  for (let i = 0; i < 5; i++) {
    if (i) await scene.getByRole('button', { name: 'Next service' }).click()
    await expect(scene).toHaveAttribute('data-step', String(i))
    await expect(scene.locator('[data-panel][data-current] h3')).toHaveCount(1)
    await expect.poll(() => scene.locator('.service-art img').nth(i).evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThan(.98)
  }
  await expect(scene.getByRole('button', { name: 'Next service' })).toBeDisabled()
  if (await scene.locator('.expertise-wheel').isVisible()) {
    await scene.locator('[aria-pressed="true"]').focus()
    await page.keyboard.press('Home')
    await expect(scene.locator('[data-choice="0"]')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(scene.locator('[data-choice="1"]')).toBeFocused()
  }
  await go(page, '#services-scene', .5)
  await expect(scene).toHaveAttribute('data-step', '2')
  await go(page, '#services-scene', 0)
  await expect(scene).toHaveAttribute('data-step', '0')
  await noOverflow(page)
})

test('layered project artwork opens the original gallery', async ({ page }) => {
  await page.goto('/#work')
  const open = page.getByRole('button', { name: 'View E-commerce Growth Platform' })
  await open.click()
  const gallery = page.getByRole('dialog', { name: 'Project gallery' })
  await expect(gallery.getByRole('heading')).toHaveText('E-commerce Growth Platform')
  await gallery.getByRole('button', { name: 'Next project' }).click()
  await expect(gallery.getByRole('heading')).toHaveText('Creative Brand Identity')
  await page.keyboard.press('ArrowRight')
  await expect(gallery.getByRole('heading')).toHaveText('SEO Lead Generation Website')
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
  await page.locator('.feature-deck').evaluate(el => {
    const stride = (el.firstElementChild as HTMLElement).offsetHeight + parseFloat(getComputedStyle(el).rowGap)
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + stride - 78, behavior: 'instant' })
  })
  const rotates = (page.viewportSize()?.width || 0) >= 768
  await expect.poll(() => page.locator('[data-project]').first().evaluate(el => Number(el.style.getPropertyValue('--leave')))).toBeCloseTo(rotates ? 1 : 0, 2)
  await noOverflow(page)
})

test('three authored process stages are reachable in both directions', async ({ page }) => {
  await page.goto('/#process')
  const scene = page.locator('#process-scene')
  if (await scene.getAttribute('data-mode') === 'pin') {
    await go(page, '#process-scene')
    for (const [i, title] of ['Discovery & strategy', 'Design & planning', 'Build & launch'].entries()) {
      if (i) await scene.getByRole('button', { name: 'Next stage' }).click()
      await expect(scene.locator('[data-panel][data-current] h3')).toHaveText(title)
      await expect.poll(() => scene.evaluate(el => Number(el.style.getPropertyValue('--stage')))).toBeCloseTo(i, 2)
    }
    await scene.getByRole('button', { name: 'Previous stage' }).click()
    await expect(scene).toHaveAttribute('data-step', '1')
    await go(page, '#process-scene')
    await expect(scene).toHaveAttribute('data-step', '0')
  } else {
    await expect(scene.locator('[data-panel][aria-hidden="false"]')).toHaveCount(3)
    await expect(scene.getByRole('heading', { name: 'Build & launch' })).toBeVisible()
  }
  await noOverflow(page)
})

test('reviews are sourced and the footer can be paused', async ({ page }) => {
  await page.goto('/#reviews')
  await expect(page.locator('.story-source').first()).toHaveAttribute('href', 'https://technologybrainz.com/about.html')
  await expect(page.locator('.story-source').last()).toHaveAttribute('href', 'https://technologybrainz.com/')
  await expect(page.locator('#reviews blockquote')).toHaveCount(0)
  await expect(page.locator('.story-score')).toHaveText(['4.9/ 5', '98%'])
  await page.locator('footer').evaluate(el => el.scrollIntoView({block:'end',behavior:'instant'}))
  const lap = page.locator('.type-lap').first()
  await expect(lap).toHaveCSS('animation-play-state', 'running')
  await page.getByRole('button', { name: 'Pause motion of the wordmark' }).click()
  await expect(lap).toHaveCSS('animation-play-state', 'paused')
  await lap.evaluate(async el => { await Promise.all(el.getAnimations().map(animation => animation.ready)) })
  const pose = await lap.evaluate(el => getComputedStyle(el).transform)
  await page.waitForTimeout(220)
  expect(await lap.evaluate(el => getComputedStyle(el).transform)).toBe(pose)
  await page.getByRole('button', { name: 'Resume motion of the wordmark' }).click()
  await expect(lap).toHaveCSS('animation-play-state', 'running')
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('reduced motion removes pinning and keeps each service available', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#services')
  const scene = page.locator('#services-scene')
  await expect(scene).toHaveAttribute('data-mode', 'manual')
  await expect(page.locator('#process-scene')).toHaveAttribute('data-mode', 'flow')
  for (let i = 0; i < 4; i++) await scene.getByRole('button', { name: 'Next service' }).click()
  await expect(scene.locator('[data-panel][data-current] h3')).toHaveText('AI & automation')
  await expect(page.locator('.type-lap').first()).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.feature-sheet').first()).not.toHaveCSS('position', 'sticky')
  await expect(page.locator('.method-pages [inert]')).toHaveCount(0)
  await noOverflow(page)
})