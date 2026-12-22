import { useLayoutEffect } from 'react'
import Lenis from 'lenis'

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const interval = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const smooth = (t: number) => t * t * (3 - 2 * t)
const settle = (t: number) => 1 - (1 - t) ** 3
const cosine = (deg: number) => Math.cos(deg * Math.PI / 180)

function put(el: HTMLElement, key: string, value: string) {
  if (el.style.getPropertyValue(key) !== value) el.style.setProperty(key, value)
}

// The cube rests on each face, then turns. These bound the turn inside one face-to-face step.
const TURN_FROM = .34
const TURN_TO = .96
const TURN_MIDDLE = (TURN_FROM + TURN_TO) / 2
// Share of the pinned scroll used for turning; the remainder is a short hold at both ends.
const CUBE_FROM = .13
const CUBE_TO = .95
// The tumble-in, measured in stage heights: 1 is the moment the scene pins, so it plays out in full view.
const TUMBLE_FROM = .52
const TUMBLE_TO = 1.32
// Resting angle, so the next side and the top always show and it reads as a solid object.
const TILT_X = -8
const TILT_Y = -15
// When each covering card of the deck travels in, as a share of the pinned scroll.
const DECK_ENTRIES = [[0, 0], [.06, .4], [.5, .84]]
const DECK_STOPS = [0, .45, .92]

export function useAboutMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const page = document.querySelector<HTMLElement>('.about-page')
    if (!page) return
    const all = (selector: string) => Array.from(page.querySelectorAll<HTMLElement>(selector))
    const header = page.querySelector<HTMLElement>('.site-header')
    const hero = page.querySelector<HTMLElement>('.about-hero')
    const parallaxNodes = all('[data-parallax]')
    const sceneNodes = all('[data-scene]')
    const marquees = all('[data-film="marquee"]')
    const stairs = page.querySelector<HTMLElement>('[data-about-scene="stairs"]')
    const cube = page.querySelector<HTMLElement>('[data-about-scene="cube"]')
    const cubeStage = page.querySelector<HTMLElement>('.about-values-stage')
    const faces = all('.about-face:not(.about-face-cap)')
    const caps = all('.about-face-cap')
    const cubeTabs = all('[data-about-seek="cube"]')
    const deck = page.querySelector<HTMLElement>('[data-about-scene="deck"]')
    const deckStage = page.querySelector<HTMLElement>('.about-direction-stage')
    const deckList = page.querySelector<HTMLElement>('.about-deck')
    const cards = all('.about-card')
    const deckTabs = all('[data-about-seek="deck"]')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let scroll: Lenis | undefined
    let frame = 0
    let bar = 74
    let cubePinned = false
    let deckMode: 'pinned' | 'stacked' | 'flow' = 'flow'
    let deckGap = 0

    // CSS decides which layout applies (short screens and reduced motion stay in normal flow).
    function measure() {
      const isSticky = (el?: HTMLElement | null) => Boolean(el && getComputedStyle(el).position === 'sticky')
      bar = parseFloat(getComputedStyle(root).getPropertyValue('--bar')) || 74
      cubePinned = isSticky(cubeStage)
      deckMode = isSticky(deckStage) ? 'pinned' : isSticky(cards[1]) ? 'stacked' : 'flow'
      deckGap = deckList ? parseFloat(getComputedStyle(deckList).rowGap) || 0 : 0
      if (!cubePinned) {
        for (const key of ['--rx', '--ry', '--zoom', '--lift']) cube?.style.removeProperty(key)
        faces.concat(caps).forEach(face => face.style.removeProperty('--shade'))
      }
      if (deckMode === 'flow') cards.forEach(card => { card.style.removeProperty('--t'); card.style.removeProperty('--d') })
      if (reduce.matches) stairs?.style.removeProperty('--fall')
    }

    function mark(tabs: HTMLElement[], active: number) {
      tabs.forEach((tab, i) => {
        if (i === active) tab.setAttribute('aria-current', 'true')
        else tab.removeAttribute('aria-current')
      })
    }

    function paintCube(vh: number) {
      if (!cube || !cubeStage || !cubePinned) return
      const rect = cube.getBoundingClientRect()
      const stage = cubeStage.offsetHeight
      const p = clamp(-rect.top / Math.max(1, rect.height - stage))
      const last = faces.length - 1

      // 1. The cube tumbles up out of the page while the scene scrolls into place.
      const arrive = 1 - (1 - interval((vh - rect.top) / stage, TUMBLE_FROM, TUMBLE_TO)) ** 1.7
      // 2. Once pinned it turns face by face, resting long enough on each to be read.
      const q = interval(p, CUBE_FROM, CUBE_TO) * last
      const step = Math.min(last - 1, Math.floor(q))
      const turn = step + smooth(interval(q - step, TURN_FROM, TURN_TO))
      const rx = (1 - arrive) * 270 + arrive * TILT_X
      const ry = (1 - arrive) * 90 + arrive * TILT_Y - turn * 90

      put(cube, '--rx', `${rx.toFixed(2)}deg`)
      put(cube, '--ry', `${ry.toFixed(2)}deg`)
      put(cube, '--zoom', (.12 + .88 * arrive).toFixed(4))
      put(cube, '--lift', `${((1 - arrive) * 50 - arrive * 5).toFixed(2)}%`)
      faces.forEach((face, i) => put(face, '--shade', (.5 * (1 - clamp(cosine(ry + i * 90) * cosine(rx)))).toFixed(3)))
      caps.forEach((face, i) => put(face, '--shade', (.4 * (1 - clamp((i ? 1 : -1) * Math.sin(rx * Math.PI / 180)))).toFixed(3)))

      const edge = (i: number) => CUBE_FROM + (CUBE_TO - CUBE_FROM) * (i + TURN_MIDDLE) / last
      cubeTabs.forEach((tab, i) => put(tab, '--fill', interval(p, i ? edge(i - 1) : 0, i < last ? edge(i) : 1).toFixed(4)))
      const active = Math.round(turn)
      if (cube.dataset.step !== String(active)) {
        cube.dataset.step = String(active)
        mark(cubeTabs, active)
      }
    }

    function paintDeck(vh: number) {
      if (!deck || !deckStage || !deckList || deckMode === 'flow') return
      let entries: number[]
      if (deckMode === 'pinned') {
        const rect = deck.getBoundingClientRect()
        const p = clamp(-rect.top / Math.max(1, rect.height - deckStage.offsetHeight))
        entries = cards.map((_, i) => i ? smooth(interval(p, DECK_ENTRIES[i][0], DECK_ENTRIES[i][1])) : 1)
      } else {
        // Sticky offsets hide a card's natural position, so it is rebuilt from the heights above it.
        let top = deckList.getBoundingClientRect().top
        entries = cards.map((card, i) => {
          const entry = i ? settle(interval(vh - top, 0, vh * .72)) : 1
          top += card.offsetHeight + deckGap
          return entry
        })
      }
      cards.forEach((card, i) => {
        put(card, '--t', entries[i].toFixed(4))
        put(card, '--d', entries.slice(i + 1).reduce((sum, entry) => sum + entry, 0).toFixed(4))
      })
      const active = entries.reduce((current, entry, i) => entry > .5 ? i : current, 0)
      if (deck.dataset.step !== String(active)) {
        deck.dataset.step = String(active)
        mark(deckTabs, active)
      }
    }

    function update() {
      frame = 0
      const vh = window.innerHeight
      const y = window.scrollY
      header?.classList.toggle('compact', y > 36)

      if (hero) {
        if (reduce.matches) hero.style.removeProperty('--phase')
        else put(hero, '--phase', clamp(y / Math.max(1, hero.offsetHeight)).toFixed(4))
      }

      if (stairs && !reduce.matches) {
        const top = stairs.getBoundingClientRect().top
        put(stairs, '--fall', smooth(interval(vh * .96 - top, 0, vh * .66)).toFixed(4))
      }
      paintCube(vh)
      paintDeck(vh)

      sceneNodes.forEach(scene => {
        if (reduce.matches) { scene.style.removeProperty('--progress'); return }
        const rect = scene.getBoundingClientRect()
        put(scene, '--progress', clamp((vh - rect.top) / Math.max(1, rect.height + vh)).toFixed(4))
      })

      marquees.forEach(marquee => {
        const rect = marquee.getBoundingClientRect()
        marquee.toggleAttribute('data-onscreen', rect.top < vh + 2 && rect.bottom > -2)
        const p = reduce.matches ? 0 : clamp((vh - rect.top) / Math.max(1, rect.height + vh))
        put(marquee, '--cue', p.toFixed(5))
      })

      parallaxNodes.forEach(node => {
        if (reduce.matches) { node.style.removeProperty('--parallax-y'); return }
        const rect = (node.parentElement || node).getBoundingClientRect()
        const distance = rect.top + rect.height / 2 - vh / 2
        const max = rect.height * .1
        const shift = Math.max(-max, Math.min(max, distance * Number(node.dataset.parallax || .08)))
        put(node, '--parallax-y', `${shift.toFixed(1)}px`)
      })
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    function onResize() {
      measure()
      onScroll()
    }

    const show = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    }
    const reveal = new IntersectionObserver(show, { rootMargin: '0px 0px -4% 0px' })
    const foot = new IntersectionObserver(show, { rootMargin: `0px 0px -${Math.round(innerHeight * .15)}px 0px` })
    all('[data-reveal]:not([data-reveal="foot"])').forEach(el => reveal.observe(el))
    all('[data-reveal="foot"]').forEach(el => foot.observe(el))

    function configure() {
      scroll?.destroy()
      scroll = undefined
      root.classList.toggle('motion', !reduce.matches)
      if (!reduce.matches && window.matchMedia('(pointer: fine)').matches) {
        scroll = new Lenis({ autoRaf: true, lerp: 0.115 })
      }
      measure()
      update()
    }

    function targetScrollY(target: HTMLElement) {
      if (target.id === 'home' || target.id === 'main') return 0
      const top = target.getBoundingClientRect().top + window.scrollY
      // Pinned scenes run underneath the header, so they line up with the top of the window.
      return Math.max(0, target.dataset.pin === undefined ? top - bar : top)
    }

    function smoothTo(y: number) {
      if (scroll) scroll.scrollTo(y, { duration: 1.15, easing: (t: number) => 1 - (1 - t) ** 4 })
      else window.scrollTo({ top: y, behavior: reduce.matches ? 'instant' : 'smooth' })
    }

    function goToRoute(href: string) {
      window.dispatchEvent(new CustomEvent('tb:navigate', { detail: { href } }))
    }

    function seek(tab: HTMLElement) {
      const index = Number(tab.dataset.index)
      const isCube = tab.dataset.aboutSeek === 'cube'
      const scene = isCube ? cube : deck
      const stage = isCube ? cubeStage : deckStage
      if (!scene || !stage) return
      const last = faces.length - 1
      const p = isCube
        ? (index ? CUBE_FROM + (CUBE_TO - CUBE_FROM) * Math.min(last, index + .14) / last : 0)
        : DECK_STOPS[index]
      smoothTo(scene.getBoundingClientRect().top + window.scrollY + p * (scene.offsetHeight - stage.offsetHeight))
    }

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const origin = event.target as Element
      const tab = origin.closest<HTMLElement>('[data-about-seek]')
      if (tab) { seek(tab); return }

      const link = origin.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href') || ''
      if (hash.length < 2) return

      // On About, footer navigation mirrors the homepage footer links: Home and non-local
      // section shortcuts take you to the corresponding homepage destination.
      const inFooterNav = Boolean(link.closest('.footer nav[aria-label="Footer"]'))
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (inFooterNav && hash === '#home') {
        event.preventDefault()
        goToRoute('/')
        return
      }
      if (!target) {
        event.preventDefault()
        goToRoute('/' + hash)
        return
      }

      event.preventDefault()
      requestAnimationFrame(() => {
        if (location.hash !== hash) history.pushState(null, '', hash)
        target.focus({ preventScroll: true })
        smoothTo(targetScrollY(target))
      })
    }

    configure()
    const initialId = decodeURIComponent(location.hash.slice(1))
    const initialTarget = initialId ? document.getElementById(initialId) : null
    const restore = requestAnimationFrame(() => {
      if (!initialTarget || window.scrollY > 0) return
      window.scrollTo({ top: targetScrollY(initialTarget), behavior: 'instant' as ScrollBehavior })
      update()
    })

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('click', navigate)
    reduce.addEventListener('change', configure)

    return () => {
      cancelAnimationFrame(restore)
      cancelAnimationFrame(frame)
      reveal.disconnect()
      foot.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('click', navigate)
      reduce.removeEventListener('change', configure)
      scroll?.destroy()
      root.classList.remove('motion')
    }
  }, [])
}
