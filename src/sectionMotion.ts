const clamp = (n: number) => Math.max(0, Math.min(1, n))
const interval = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const set = (el: HTMLElement, key: string, value: number) => {
  const next = value.toFixed(5)
  if (el.style.getPropertyValue(key) !== next) el.style.setProperty(key, next)
}

type Mode = 'pin' | 'manual' | 'flow'
type Scene = ReturnType<typeof register>

function register(el: HTMLElement) {
  const find = <T extends HTMLElement>(selector: string) => Array.from(el.querySelectorAll<T>(selector))
  return {
    el, kind: el.dataset.film!, top: 0, height: 1, view: 1, ruler: 1, spacing: 0,
    panel: find('[data-panel]'), choices: find<HTMLButtonElement>('[data-choice]'),
    controls: find<HTMLButtonElement>('[data-shift]'), counters: find('[data-counter]'),
    plates: find('[data-project]'), stops: find('[data-stop]'),
    mode: 'flow' as Mode, selected: -1, requested: -1, focusAt: -1, value: -1, target: 0, visible: false,
  }
}

function select(scene: Scene, index: number, force = false) {
  if (!force && scene.selected === index) return
  scene.selected = index
  scene.el.dataset.step = String(index)
  scene.panel.forEach((panel, i) => {
    const show = index === i || scene.kind === 'process' && scene.mode === 'flow'
    panel.toggleAttribute('data-current', show)
    panel.inert = !show
    panel.setAttribute('aria-hidden', String(!show))
  })
  scene.choices.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index))
    if (button.hasAttribute('data-spoke')) {
      button.tabIndex = i === index ? 0 : -1
      button.toggleAttribute('data-away', Math.abs(i - index) > 2)
    }
  })
  scene.counters.forEach(el => { el.textContent = String(index + 1).padStart(2, '0') })
  scene.controls.forEach(button => {
    const next = index + Number(button.dataset.shift)
    button.disabled = next < 0 || next >= scene.panel.length
  })
  if (scene.requested === index) {
    const status = scene.el.querySelector('[data-announcement]')
    if (status) status.textContent = scene.panel[index].querySelector('h3')?.textContent || ''
    scene.requested = -1
  }
  if (scene.focusAt === index) {
    if (scene.el.contains(document.activeElement)) scene.choices[index]?.focus({ preventScroll: true })
    scene.focusAt = -1
  }
}

// Cache document-space bounds, not the transformed bounds of a moving card.
// Scrolling then only changes compositor properties; React is not rendered per frame.
export function createSectionMotion(invalidate: () => void) {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-film]'), register)
  let dirty = true
  let reduced = false
  let vh = 0
  let vw = 0
  let bar = 0
  let raf = 0
  let last = 0

  function measure() {
    const width = window.innerWidth
    const height = window.innerHeight
    bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0
    const available = height - bar
    scenes.forEach(s => {
      let mode: Mode = 'flow'
      if (s.kind === 'services') mode = !reduced && available >= (width < 640 ? 660 : 520) ? 'pin' : 'manual'
      if (s.kind === 'process' && !reduced && width >= 768 && available >= 500) mode = 'pin'
      if (s.mode !== mode || !s.el.hasAttribute('data-mode')) {
        s.mode = mode
        s.el.dataset.mode = mode
        if (s.panel.length) select(s, Math.max(0, s.selected), true)
        if (mode === 'manual') set(s.el, '--stage', Math.max(0, s.selected))
        s.value = -1
      }
    })
    const y = window.scrollY
    scenes.forEach(s => {
      const rect = s.el.getBoundingClientRect()
      s.top = rect.top + y
      s.height = rect.height
      s.view = s.el.querySelector<HTMLElement>('[data-pin]')?.clientHeight || available
      s.ruler = s.el.querySelector<HTMLElement>('[data-ruler]')?.offsetHeight || rect.height
      if (s.plates.length) s.spacing = parseFloat(getComputedStyle(s.el).rowGap) || 0
    })
    vw = width
    vh = height
    dirty = false
  }

  function paint(s: Scene, p: number) {
    if (s.kind === 'fan' || s.kind === 'stories' || s.kind === 'marquee') set(s.el, '--cue', p)
    if (s.kind === 'services' || s.kind === 'process') {
      if (s.mode !== 'pin') return
      let step: number
      if (s.kind === 'process') {
        // Entadix holds its stills between the .50-.60 and .72-.82 transitions.
        const t = (s.view + p * (s.height - s.view)) / s.height
        step = interval(t, .5, .6) + interval(t, .72, .82)
      } else {
        const raw = p * (s.panel.length - 1)
        const floor = Math.floor(raw)
        step = floor + interval(raw - floor, 1 / 9, 8 / 9)
      }
      set(s.el, '--stage', step)
      select(s, Math.min(s.panel.length - 1, Math.round(step)))
    } else if (s.kind === 'portfolio') {
      const stride = (s.height + s.spacing) / s.plates.length
      const listTop = vh - p * (s.height + vh)
      const card = stride - s.spacing
      const pin = Math.min(160, Math.max(bar + 18, (vh - card + bar) / 2))
      s.plates.forEach((plate, i) => {
        const incoming = listTop + (i + 1) * stride
        const leave = vw >= 768 && vh > 600 && !reduced && i < s.plates.length - 1
          ? clamp((pin + card * .91 - incoming) / Math.max(1, card * .91 - 12)) : 0
        set(plate, '--leave', leave)
        plate.toggleAttribute('data-covered', leave >= .999)
      })
    } else if (s.kind === 'stories') {
      s.stops.forEach(stop => stop.toggleAttribute('data-lit', p >= Number(stop.dataset.stop)))
    }
  }

  function tick(now: number) {
    const dt = Math.min(64, Math.max(1, now - last))
    last = now
    let moving = false
    for (const s of scenes) {
      if (s.value === s.target) continue
      const scrub = s.kind === 'services' || s.kind === 'process' ? .9 : .8
      const delta = s.target - s.value
      // A time-based follower settles within the reference scrub duration at any refresh rate.
      s.value = s.value < 0 || reduced || !s.visible || Math.abs(delta) < .00015
        ? s.target : s.value + delta * (1 - Math.exp(-dt * 6 / (1000 * scrub)))
      paint(s, s.value)
      moving ||= s.value !== s.target
    }
    raf = moving ? requestAnimationFrame(tick) : 0
  }

  function sample(y: number, reduce: boolean) {
    if (reduced !== reduce) { reduced = reduce; dirty = true }
    if (dirty || vh !== window.innerHeight || vw !== window.innerWidth) measure()
    let changed = false
    for (const s of scenes) {
      const top = s.top - y
      const visible = top < vh + 2 && top + s.height > -2
      if (s.visible !== visible) {
        s.visible = visible
        s.el.toggleAttribute('data-onscreen', visible)
      }
      let p = clamp((vh - top) / Math.max(1, s.height + vh))
      if (s.kind === 'fan') {
        const entering = (vh - top - s.ruler * .4) / Math.max(1, s.ruler * .6)
        p = vw >= 992 ? interval(entering, .37, 1) : 0
      } else if (s.kind === 'stories') p = vw >= 768 ? clamp((vh * .58 - top) / s.height) : 1
      else if (s.kind === 'portfolio' && (vw < 768 || vh <= 600)) p = 0
      else if (s.mode === 'pin') p = clamp((bar - top) / Math.max(1, s.height - s.view))
      else if (s.panel.length) p = 0
      s.target = reduce ? (s.kind === 'stories' || s.kind === 'fan' ? 1 : 0) : p
      changed ||= s.value !== s.target
    }
    if (!raf && changed) { last = performance.now() - 16; raf = requestAnimationFrame(tick) }
  }

  function seek(id: string, requested: number, scrollTo: (y: number) => void, focus = false) {
    const s = scenes.find(scene => scene.el.id === id)
    if (!s || !s.panel.length || !Number.isFinite(requested)) return
    if (dirty) measure()
    const i = Math.max(0, Math.min(s.panel.length - 1, Math.round(requested)))
    s.requested = i
    s.focusAt = focus ? i : -1
    // Keep keyboard focus inside the selector while the old spoke leaves the arc.
    if (focus) {
      const holder = i === s.selected ? s.choices[i] : s.el.querySelector<HTMLElement>('[data-dial]')
      holder?.focus({ preventScroll: true })
    }
    if (s.mode !== 'pin') {
      set(s.el, '--stage', i)
      select(s, i)
      return
    }
    const travel = s.height - s.view
    const at = s.kind === 'process' && i > 0 ? s.height * (i === 1 ? .66 : .91) - s.view : travel * i / (s.panel.length - 1)
    scrollTo(Math.max(0, s.top - bar + at))
  }

  const resize = new ResizeObserver(() => { dirty = true; invalidate() })
  resize.observe(document.body)
  scenes.forEach(s => resize.observe(s.el))
  return { sample, seek, destroy() { cancelAnimationFrame(raf); resize.disconnect() } }
}