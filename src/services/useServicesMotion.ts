import { useLayoutEffect } from 'react'
import Lenis from 'lenis'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

// Motion for the Services page: Lenis smooth scroll (fine pointers only), word/rise/image
// reveals, parallax, scroll-driven progress and the compact header. Work is limited to
// elements that are on screen, and every listener is removed when the page unmounts.
export function useServicesMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const page = document.querySelector<HTMLElement>('.services-page')
    if (!page) return
    const header = page.querySelector<HTMLElement>('.site-header')
    const hero = page.querySelector<HTMLElement>('.sv-hero')
    const parallax = Array.from(page.querySelectorAll<HTMLElement>('[data-parallax]'))
    const scenes = Array.from(page.querySelectorAll<HTMLElement>('[data-scene]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onScreen = new Set<HTMLElement>()
    let scroll: Lenis | undefined
    let frame = 0

    function update() {
      frame = 0
      const vh = window.innerHeight
      header?.classList.toggle('compact', window.scrollY > 36)

      if (hero) {
        if (reduce.matches) hero.style.removeProperty('--phase')
        else hero.style.setProperty('--phase', String(clamp(window.scrollY / Math.max(1, hero.offsetHeight))))
      }

      scenes.forEach(scene => {
        if (reduce.matches) { scene.style.removeProperty('--progress'); return }
        const rect = scene.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > vh) return
        const p = String(clamp((vh - rect.top) / Math.max(1, rect.height + vh)))
        if (scene.style.getPropertyValue('--progress') !== p) scene.style.setProperty('--progress', p)
      })

      if (reduce.matches) {
        parallax.forEach(node => node.style.removeProperty('--parallax-y'))
        return
      }
      onScreen.forEach(node => {
        const frameEl = node.parentElement || node
        const rect = frameEl.getBoundingClientRect()
        const speed = Number(node.dataset.parallax || 0.08)
        const distance = rect.top + rect.height / 2 - vh / 2
        const max = rect.height * 0.1
        const shift = Math.max(-max, Math.min(max, distance * speed))
        node.style.setProperty('--parallax-y', `${shift.toFixed(1)}px`)
      })
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    // Reveals: add .in-view once, then stop observing.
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

    // Parallax frames are only updated while they are visible.
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const node = entry.target as HTMLElement
        if (entry.isIntersecting) onScreen.add(node)
        else onScreen.delete(node)
      }
      onScroll()
    }, { rootMargin: '20% 0px 20% 0px' })
    parallax.forEach(node => visibility.observe(node))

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
      const bar = parseFloat(getComputedStyle(root).getPropertyValue('--bar')) || 74
      return Math.max(0, target.getBoundingClientRect().top + window.scrollY - bar - 12)
    }

    // In-page anchors (e.g. #services-overview, #faq) scroll smoothly; route links are left to the router.
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href') || ''
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (!target) return
      event.preventDefault()
      requestAnimationFrame(() => {
        if (location.hash !== hash) history.pushState(null, '', hash)
        target.focus({ preventScroll: true })
        const y = targetScrollY(target)
        if (scroll) scroll.scrollTo(y, { duration: 1.15, easing: (t: number) => 1 - (1 - t) ** 4 })
        else window.scrollTo({ top: y, behavior: reduce.matches ? 'instant' : 'smooth' })
      })
    }

    configure()
    const restore = requestAnimationFrame(() => {
      const initial = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (!initial || window.scrollY > 0) return
      window.scrollTo({ top: targetScrollY(initial), behavior: 'instant' as ScrollBehavior })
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
      visibility.disconnect()
      onScreen.clear()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('click', navigate)
      reduce.removeEventListener('change', configure)
      scroll?.destroy()
      root.classList.remove('motion')
    }
  }, [])
}
