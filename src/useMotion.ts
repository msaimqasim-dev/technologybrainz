import { useLayoutEffect } from 'react'
import Lenis from 'lenis'
import { createSectionMotion } from './sectionMotion'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

export function useMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const header = document.querySelector<HTMLElement>('.site-header')!
    const hero = document.querySelector<HTMLElement>('.hero')!
    const links = Array.from(header.querySelectorAll<HTMLAnchorElement>('.desktop-nav a, .header-actions a'))
      .filter(link => link.hash.length > 1 && Boolean(document.querySelector(link.hash)))
    const sections = links.map(link => document.querySelector<HTMLElement>(link.hash)!)
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined
    let frame = 0
    let current = -1
    const director = createSectionMotion(onScroll)

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const scrollTop = window.scrollY
      let active = 0
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top < vh * 0.38) active = i
      })
      const phase = clamp(scrollTop / hero.offsetHeight)
      const progress = reduce.matches ? [] : scenes.map(scene => {
        const { height, top } = scene.getBoundingClientRect()
        return clamp((vh - top) / (height + vh))
      })
      director.sample(scrollTop, reduce.matches)

      header.classList.toggle('compact', scrollTop > 36)
      if (current !== active) {
        links[current]?.removeAttribute('aria-current')
        links[active].setAttribute('aria-current', 'location')
        current = active
      }
      if (reduce.matches) return
      if (phase < 1 || hero.style.getPropertyValue('--phase') !== '1') {
        hero.style.setProperty('--phase', String(phase))
      }
      scenes.forEach((scene, i) => {
        const p = String(progress[i])
        if (scene.style.getPropertyValue('--progress') !== p) scene.style.setProperty('--progress', p)
      })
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
    // Percentage root margins are relative to width. Pixel margins keep the
    // stories' 88% and footer's 85% entry lines consistent in portrait too.
    let stories: IntersectionObserver, footer: IntersectionObserver
    function observeEditorial() {
      stories?.disconnect()
      footer?.disconnect()
      stories = new IntersectionObserver(show, { rootMargin: `0px 0px -${Math.round(innerHeight * .12)}px 0px` })
      footer = new IntersectionObserver(show, { rootMargin: `0px 0px -${Math.round(innerHeight * .15)}px 0px` })
      document.querySelectorAll('[data-reveal="story"]:not(.in-view)').forEach(el => stories.observe(el))
      document.querySelectorAll('[data-reveal="foot"]:not(.in-view)').forEach(el => footer.observe(el))
    }
    observeEditorial()
    document.querySelectorAll('[data-reveal]:not([data-reveal="story"]):not([data-reveal="foot"])').forEach(node => reveal.observe(node))

    function configure() {
      scroll?.destroy()
      scroll = undefined
      root.classList.toggle('motion', !reduce.matches)
      if (reduce.matches) {
        hero.style.removeProperty('--phase')
        scenes.forEach(node => node.style.removeProperty('--progress'))
      }
      // Touch retains native momentum. Lenis only interpolates desktop wheel input.
      if (!reduce.matches && window.matchMedia('(pointer: fine)').matches) {
        scroll = new Lenis({ autoRaf: true, lerp: 0.115 })
      }
      update()
    }

    function seek(event: Event) {
      const { id, index, focus } = (event as CustomEvent<{ id: string; index: number; focus?: boolean }>).detail
      director.seek(id, index, y => {
        if (scroll) scroll.scrollTo(y, { duration: .8, easing: t => 1 - (1 - t) ** 3 })
        else window.scrollTo({ top: y, behavior: reduce.matches ? 'instant' : 'smooth' })
      }, focus)
    }

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return
      event.preventDefault()
      // A mobile navigation dialog may be releasing the scroll lock on this click.
      requestAnimationFrame(() => {
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        target.focus({ preventScroll: true })
        if (scroll) {
          scroll.scrollTo(target, { duration: 1.15, easing: t => 1 - (1 - t) ** 4 })
        } else {
          target.scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' })
        }
      })
    }

    configure()
    // At initial render the browser may already have tried to find the fragment.
    const initialSection = document.getElementById(location.hash.slice(1))
    const restore = requestAnimationFrame(() => {
      if (!initialSection || window.scrollY > 0) return
      initialSection.scrollIntoView({ behavior: 'instant' })
      initialSection.focus({ preventScroll: true })
      update()
    })
    window.addEventListener('resize', onScroll)
    window.addEventListener('resize', observeEditorial)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', navigate)
    document.addEventListener('tb:seek-scene', seek)
    reduce.addEventListener('change', configure)
    return () => {
      cancelAnimationFrame(restore)
      cancelAnimationFrame(frame)
      director.destroy()
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('resize', observeEditorial)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', navigate)
      document.removeEventListener('tb:seek-scene', seek)
      reduce.removeEventListener('change', configure)
      scroll?.destroy()
      root.classList.remove('motion')
      reveal.disconnect()
      stories.disconnect()
      footer.disconnect()
    }
  }, [])
}