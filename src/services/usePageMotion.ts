import { useLayoutEffect } from 'react'
import Lenis from 'lenis'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

// Shared Lenis + reveal + parallax + scroll-hash behaviour for secondary routes.
// Scoped to the given page root class so each page can own its own header/footer.
export function usePageMotion(scope: string) {
  useLayoutEffect(() => {
    const root = document.documentElement
    const page = document.querySelector<HTMLElement>(`.${scope}`)
    if (!page) return
    const header = page.querySelector<HTMLElement>('.site-header')
    const hero = page.querySelector<HTMLElement>('[data-hero-stage]')
    const parallaxNodes = Array.from(page.querySelectorAll<HTMLElement>('[data-parallax]'))
    const sceneNodes = Array.from(page.querySelectorAll<HTMLElement>('[data-scene]'))
    const marquees = Array.from(page.querySelectorAll<HTMLElement>('[data-film="marquee"]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined
    let frame = 0

    function update() {
      frame = 0
      const vh = window.innerHeight
      const y = window.scrollY
      header?.classList.toggle('compact', y > 36)

      if (hero) {
        if (reduce.matches) hero.style.removeProperty('--phase')
        else hero.style.setProperty('--phase', String(clamp(y / Math.max(1, hero.offsetHeight))))
      }

      sceneNodes.forEach(scene => {
        if (reduce.matches) { scene.style.removeProperty('--progress'); return }
        const rect = scene.getBoundingClientRect()
        const p = String(clamp((vh - rect.top) / Math.max(1, rect.height + vh)))
        if (scene.style.getPropertyValue('--progress') !== p) scene.style.setProperty('--progress', p)
      })

      marquees.forEach(marquee => {
        const rect = marquee.getBoundingClientRect()
        marquee.toggleAttribute('data-onscreen', rect.top < vh + 2 && rect.bottom > -2)
        const p = reduce.matches ? 0 : clamp((vh - rect.top) / Math.max(1, rect.height + vh))
        marquee.style.setProperty('--cue', p.toFixed(5))
      })

      if (!reduce.matches) {
        parallaxNodes.forEach(node => {
          const frameEl = node.parentElement || node
          const rect = frameEl.getBoundingClientRect()
          const speed = Number(node.dataset.parallax || 0.08)
          const distance = rect.top + rect.height / 2 - vh / 2
          const max = rect.height * 0.1
          const shift = Math.max(-max, Math.min(max, distance * speed))
          node.style.setProperty('--parallax-y', `${shift.toFixed(1)}px`)
        })
      } else {
        parallaxNodes.forEach(node => node.style.removeProperty('--parallax-y'))
      }
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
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
    page.querySelectorAll('[data-reveal]:not([data-reveal="foot"])').forEach(el => reveal.observe(el))
    page.querySelectorAll('[data-reveal="foot"]').forEach(el => foot.observe(el))

    function configure() {
      scroll?.destroy()
      scroll = undefined
      root.classList.toggle('motion', !reduce.matches)
      if (!reduce.matches && window.matchMedia('(pointer: fine)').matches) {
        scroll = new Lenis({ autoRaf: true, lerp: 0.115 })
      }
      update()
    }

    function targetScrollY(target: HTMLElement) {
      if (target.id === 'home' || target.id === 'main') return 0
      const bar = parseFloat(getComputedStyle(root).getPropertyValue('--bar')) || 74
      return Math.max(0, target.getBoundingClientRect().top + window.scrollY - bar - 12)
    }

    function smoothTo(y: number) {
      if (scroll) scroll.scrollTo(y, { duration: 1.15, easing: (t: number) => 1 - (1 - t) ** 4 })
      else window.scrollTo({ top: y, behavior: reduce.matches ? 'instant' : 'smooth' })
    }

    function goToRoute(href: string) {
      window.dispatchEvent(new CustomEvent('tb:navigate', { detail: { href } }))
    }

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href') || ''
      if (hash.length < 2) return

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
    window.addEventListener('resize', onScroll)
    document.addEventListener('click', navigate)
    reduce.addEventListener('change', configure)

    return () => {
      cancelAnimationFrame(restore)
      cancelAnimationFrame(frame)
      reveal.disconnect()
      foot.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('click', navigate)
      reduce.removeEventListener('change', configure)
      scroll?.destroy()
      root.classList.remove('motion')
    }
  }, [scope])
}
