// Shared hand-drawn SVG pieces. Every stroke uses pathLength="1" so the draw-on CSS
// (doodle.css) works for any path; --d staggers when it starts.
import { useEffect, useRef, useState } from 'react'

export const star = (x, y, s = 1) =>
  `M${x} ${y - 14 * s} Q${x + 2 * s} ${y - 2 * s} ${x + 14 * s} ${y} Q${x + 2 * s} ${y + 2 * s} ${x} ${y + 14 * s} Q${x - 2 * s} ${y + 2 * s} ${x - 14 * s} ${y} Q${x - 2 * s} ${y - 2 * s} ${x} ${y - 14 * s}`

export const box = (x, y, w, h) =>
  `M${x + 4} ${y} C ${x + w * 0.4} ${y - 4}, ${x + w * 0.7} ${y + 3}, ${x + w} ${y + 2} C ${x + w + 3} ${y + h * 0.4}, ${x + w - 2} ${y + h * 0.7}, ${x + w + 1} ${y + h} C ${x + w * 0.6} ${y + h + 3}, ${x + w * 0.3} ${y + h - 2}, ${x} ${y + h + 1} C ${x - 3} ${y + h * 0.6}, ${x + 2} ${y + h * 0.3}, ${x + 7} ${y - 3}`

// Loose ellipse that overshoots its start, like a pen circling something
export const loop = (cx, cy, rx, ry) =>
  `M${cx + rx * 0.1} ${cy - ry} C ${cx + rx * 1.1} ${cy - ry * 1.05}, ${cx + rx * 1.05} ${cy + ry}, ${cx} ${cy + ry} C ${cx - rx * 1.1} ${cy + ry * 1.02}, ${cx - rx * 1.05} ${cy - ry * 0.95}, ${cx + rx * 0.35} ${cy - ry * 1.1}`

export const tick = (x, y, s = 1) =>
  `M${x} ${y} C ${x + 5 * s} ${y + 3 * s}, ${x + 9 * s} ${y + 9 * s}, ${x + 11 * s} ${y + 14 * s} C ${x + 18 * s} ${y - 2 * s}, ${x + 28 * s} ${y - 14 * s}, ${x + 40 * s} ${y - 24 * s}`

export const Stroke = ({ d, delay = 0, className = '' }) => (
  <path d={d} pathLength="1" className={`doodle-draw ${className}`} style={{ '--d': `${delay}s` }} />
)

// Underline drawn like a pen: one pass right, then a quicker pass back (styles: .sketch-line)
export const SketchLine = () => (
  <svg className="sketch-line" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <g filter="url(#doodle-boil)">
      <path pathLength="1" d="M3 9 C 50 3, 120 12, 197 5" />
      <path pathLength="1" d="M186 9 C 140 11, 70 7, 14 12" />
    </g>
  </svg>
)

export const Note = ({ x, y, delay, color = 'var(--color-accent)', size = 34, anchor = 'start', children }) => (
  <text x={x} y={y} textAnchor={anchor} className="doodle-note" style={{ '--d': `${delay}s`, fill: color, fontSize: size }}>
    {children}
  </text>
)

export const Sparkle = ({ x, y, s, delay, t = 0, accent }) => (
  <g className="doodle-twinkle" style={{ '--t': `${t}s` }}>
    <Stroke delay={delay} className={accent ? 'doodle-accent' : ''} d={star(x, y, s)} />
  </g>
)

// Inline SVG with the ink styles and sketch "boil" applied
export const Doodle = ({ viewBox, className = '', children }) => (
  <svg className={`doodle-ink ${className}`} viewBox={viewBox} aria-hidden="true" focusable="false">
    <g filter="url(#doodle-boil)">{children}</g>
  </svg>
)

// Rendered once in App; every Doodle references it by id
export const BoilFilter = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <filter id="doodle-boil">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1">
        <animate attributeName="seed" values="1;3;5;2" dur="0.6s" calcMode="discrete" repeatCount="indefinite" />
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" scale="3" />
    </filter>
  </svg>
)

// Holds animations paused (via .doodle-wait) until the element scrolls into view
export function useInView() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return [ref, `doodle-wait${seen ? ' is-seen' : ''}`]
}

// A tiny burst of pen strokes wherever the visitor clicks
const BURST = 'M28 14 L28 4 M38 18 L45 11 M42 28 L52 28 M18 18 L11 11 M14 28 L4 28 M38 38 L44 45 M18 38 L12 45'

export function ClickDoodles() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onDown = (e) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('viewBox', '0 0 56 56')
      svg.setAttribute('class', 'click-doodle')
      svg.setAttribute('aria-hidden', 'true')
      svg.style.left = `${e.clientX}px`
      svg.style.top = `${e.clientY}px`
      svg.style.rotate = `${Math.random() * 40 - 20}deg`
      svg.innerHTML = `<path pathLength="1" d="${BURST}"/>`
      svg.addEventListener('animationend', (ev) => ev.target === svg && svg.remove())
      document.body.append(svg)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])
  return null
}

// Which elements get which entrance (styles in doodle.css, "Entrances")
const STICK = {
  card: '.qa-workflow--comic > li, .qa-artifact, .qa-domain, .auto-panel__case, .skills__card, .xp__card, .postcard, .in-progress, .kind__letter, .tp-risk',
  drop: '.tp-doc, .bug-board, .auto-panel, .coming-soon',
  sticker: '.skills__tag, .xp__tags li, .auto-panel__stack li, .tp-tags li',
  head: '.section-header, .qa-concept__intro, .qa-evidence__heading',
}

// Marks elements once as they scroll into view so they "stick" onto the page.
// Uses data attributes, not classes, so React re-renders never wipe the state.
export function StickOnScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.dataset.stuck = ''
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    Object.entries(STICK).forEach(([kind, selector]) => {
      document.querySelectorAll(selector).forEach((el) => {
        const siblings = [...el.parentElement.children].filter((c) => c.matches(selector))
        const i = siblings.indexOf(el)
        // Cards stagger across a row of up to 3; stickers ripple through their whole group
        el.style.setProperty('--i', kind === 'card' ? i % 3 : Math.min(i, 12))
        el.dataset.stick = kind
        io.observe(el)
      })
    })
    return () => io.disconnect()
  }, [])
  return null
}
