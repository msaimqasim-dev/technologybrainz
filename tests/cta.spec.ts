import { test, expect, type Page } from '@playwright/test'

const innerRoutes = [
  '/about', '/services', '/portfolio',
  '/portfolio/e-commerce-growth-platform', '/portfolio/creative-brand-identity', '/portfolio/seo-lead-generation-website',
  '/services/wordpress-development', '/services/ai-automation', '/services/e-commerce', '/services/digital-marketing',
  '/services/seo', '/services/social-media-marketing', '/services/web-development',
]

// Scrolls until the section has travelled the given share of its way through the window.
async function scrollCta(page: Page, progress: number) {
  await page.evaluate(async progress => {
    const section = document.querySelector('main #contact')!
    const box = section.getBoundingClientRect()
    window.scrollTo({ top: box.top + scrollY - innerHeight + progress * (box.height + innerHeight), behavior: 'instant' })
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))
  }, progress)
}

const readPhotos = (page: Page) => page.locator('main #contact .contact-rim img').evaluateAll(images => images.map(image => {
  const style = getComputedStyle(image)
  const matrix = new DOMMatrix(style.transform)
  return {
    src: image.getAttribute('src'),
    width: (image as HTMLElement).offsetWidth,
    tilt: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI + (parseFloat(style.rotate) || 0),
    drift: matrix.f / (image as HTMLElement).offsetHeight,
  }
}))

test('every page closes with the homepage CTA: same text, layout and scroll motion', async ({ page }) => {
  test.setTimeout(120000)
  // A tall tablet reaches the end of the page at about .63, so sample before that.
  const stops = [.25, .4, .55]
  const section = page.locator('main #contact')
  const readLayout = () => section.evaluate(el => {
    const heading = el.querySelector('h2')!
    const style = getComputedStyle(heading)
    return {
      text: el.textContent,
      height: Math.round(el.getBoundingClientRect().height),
      heading: [style.fontSize, style.maxWidth, Math.round(heading.getBoundingClientRect().height)],
    }
  })
  const read = async () => {
    const samples = []
    for (const stop of stops) { await scrollCta(page, stop); samples.push(await readPhotos(page)) }
    return samples
  }

  await page.goto('/')
  await expect(section.locator('.label')).toHaveText('Get in touch')
  await expect(section.locator('h2')).toHaveText("Let's build together.")
  await page.evaluate(() => document.fonts.ready)
  const homeLayout = await readLayout()
  const home = await read()
  expect(home[0]).toHaveLength(4)
  // The photographs really do move between the stops.
  expect(Math.abs(home[0][0].tilt - home[2][0].tilt)).toBeGreaterThan(5)

  for (const path of innerRoutes) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    expect(await readLayout(), path).toEqual(homeLayout)
    const samples = await read()
    samples.forEach((photos, stop) => {
      expect(photos.map(({ src, width }) => ({ src, width })), path).toEqual(home[stop].map(({ src, width }) => ({ src, width })))
      photos.forEach((photo, i) => {
        expect(Math.abs(photo.tilt - home[stop][i].tilt), `${path} tilt`).toBeLessThan(.5)
        expect(Math.abs(photo.drift - home[stop][i].drift), `${path} drift`).toBeLessThan(.02)
      })
    })
    await expect(page.locator('main #contact .label')).toHaveCount(1)
    await expect(page.locator('main #contact .contact-actions a.action')).toHaveCount(1)
  }
})

test('CTA text stays clear of the photographs while scrolling', async ({ page }) => {
  test.setTimeout(120000)
  // Every page has the same section, so the homepage and one inner page cover it.
  for (const path of ['/', '/services/seo']) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    for (const stop of [.2, .35, .5, .65, .8]) {
      await scrollCta(page, stop)
      const touching = await page.evaluate(() => {
        const section = document.querySelector('main #contact')!
        const texts = [...section.querySelectorAll('h2 .word-mask, a.action')].map(el => el.getBoundingClientRect())
          .filter(box => box.top + box.height / 2 > 74 && box.top + box.height / 2 < innerHeight)
        // Test points across each photograph rather than its larger, unrotated bounding box.
        return [...section.querySelectorAll<HTMLElement>('.contact-rim img')].some(image => {
          const style = getComputedStyle(image)
          const matrix = new DOMMatrix().rotate(parseFloat(style.rotate) || 0).multiply(new DOMMatrix(style.transform))
          const rim = image.parentElement!.getBoundingClientRect()
          const { offsetWidth: width, offsetHeight: height } = image
          const steps = Array.from({ length: 21 }, (_, i) => i / 20 - .5)
          return steps.some(x => steps.some(y => {
            const point = matrix.transformPoint(new DOMPoint(x * width, y * height))
            const left = rim.left + image.offsetLeft + width / 2 + point.x
            const top = rim.top + image.offsetTop + height / 2 + point.y
            return texts.some(box => left > box.left && left < box.right && top > box.top && top < box.bottom)
          }))
        })
      })
      expect(touching, `${path} at ${stop}`).toBe(false)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBe(0)
  }
})

test('inner pages opened directly load the brand font and favicon', async ({ page }) => {
  for (const path of ['/', '/services/seo', '/portfolio/creative-brand-identity']) {
    await page.goto(path)
    await expect.poll(() => page.evaluate(() => [...document.fonts].map(font => `${font.family.replace(/"/g, '')} ${font.status}`))).toEqual(['BDO Grotesk loaded'])
    expect(await page.locator('link[rel="icon"]').evaluate(link => new URL((link as HTMLLinkElement).href).pathname)).toBe('/favicon.png')
  }
})

test("Let's Talk on a service page opens the contact page with that service selected", async ({ page }) => {
  await page.goto('/services/seo')
  await page.locator('.sd-hero-actions').getByRole('link', { name: "Let's Talk" }).click()
  await expect(page).toHaveURL(/\/contact\?service=seo$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Great things start with a conversation.')
  await expect(page.getByLabel('Service Required')).toHaveValue('seo')
})
