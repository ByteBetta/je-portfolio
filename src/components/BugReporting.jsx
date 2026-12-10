import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AlignLeft, Calendar, Download, Flag, Paperclip } from '@matita/icons/react'
import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import BugModal from './BugModal'
import { Doodle, loop } from './doodle'
import './BugReporting.css'

const priorityFlag = {
  P0: 'flag--critical',
  P1: 'flag--high',
  P2: 'flag--medium',
}

// Hand-drawn stand-ins for each bug's screenshot (viewBox 240 x 96)
const thumbs = {
  // Mobile contact form: Send button stuck on a spinner
  wordpress: (
    <>
      <path className="doodle-fill" d="M96 8 C 110 6, 132 6, 144 8 C 147 30, 147 70, 144 90 C 130 92, 110 92, 96 90 C 93 70, 93 30, 96 8" />
      <path d="M114 14 L126 14" />
      <path className="doodle-muted" d="M102 24 C 115 23, 126 23, 138 24 L138 32 C 126 33, 114 33, 102 32 Z M102 38 C 115 37, 126 37, 138 38 L138 46 C 126 47, 114 47, 102 46 Z" />
      <path className="doodle-accent bug-thumb__btn" d="M104 57 C 115 56, 126 56, 136 57 L136 71 C 125 72, 114 72, 104 71 Z" />
      <path className="doodle-danger" d="M116 64 A 4 4 0 1 1 120 68" />
      <path className="doodle-muted" d="M150 56 L156 52 M152 64 L159 64 M150 72 L156 76" />
      <path className="doodle-danger" d="M190 42 C 186 54, 172 62, 158 64 M162 58 L157 64 L163 69" />
      <text x="170" y="34" className="bug-thumb__note">stuck!</text>
    </>
  ),
  // S3 upload: a 6 MB part goes in, the server falls over with a 500
  api: (
    <>
      <path className="doodle-fill" d="M12 31 C 35 29, 60 29, 84 31 C 86 42, 86 54, 84 63 C 60 65, 35 65, 12 63 C 10 52, 10 42, 12 31" />
      <text x="20" y="52" className="bug-thumb__mono">PUT 6 MB</text>
      <path d="M90 47 C 100 45, 110 46, 120 47 M114 41 L121 47 L114 53" />
      <path className="doodle-fill" d="M128 18 C 142 16, 156 16, 170 18 L170 80 C 156 82, 142 82, 128 80 Z" />
      <path d="M128 38 C 142 37, 156 37, 170 38 M128 59 C 142 58, 156 58, 170 59" />
      <path className="doodle-muted" d="M136 28 L138 28 M136 48 L138 48 M136 69 L138 69" />
      <path className="doodle-danger" d="M156 18 L150 30 L158 40 L149 52" />
      <text x="180" y="58" className="bug-thumb__alert">500</text>
    </>
  ),
  // Checkout: the discounted listing price doesn't reach the cart
  ecommerce: (
    <>
      <path className="doodle-fill" d="M14 30 L68 29 L84 48 L68 67 L14 66 C 12 54, 12 42, 14 30" />
      <circle cx="72" cy="48" r="3" />
      <text x="20" y="53" className="bug-thumb__price">₱2,249</text>
      <text x="104" y="57" className="bug-thumb__alert bug-thumb__alert--sm">≠</text>
      <path className="doodle-danger" d={loop(112, 49, 16, 15)} />
      <path d="M146 36 L156 36 L164 64 L198 64 L205 44 L159 44" />
      <circle cx="170" cy="73" r="4" />
      <circle cx="193" cy="73" r="4" />
      <text x="158" y="27" className="bug-thumb__price bug-thumb__price--wrong">₱2,499</text>
    </>
  ),
}

const columnClass = {
  Open: 'bug-board__column--open',
  'In Progress': 'bug-board__column--progress',
  Resolved: 'bug-board__column--resolved',
}

const LIFT = 'rotate(3deg) scale(1.04)'
const EDGE = 70 // px from the viewport edge where dragging starts scrolling the page

export default function BugReporting() {
  const [bugs, setBugs] = useState(() => resume.bugReportSamples.map((bug, index) => ({ ...bug, displayId: `DEF-${String(index + 1).padStart(3, '0')}` })))
  const [selectedId, setSelectedId] = useState(null)
  const [dragging, setDragging] = useState(null) // { id, from } while a card is lifted
  const [dropStatus, setDropStatus] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const wasDragged = useRef(false)
  const drag = useRef(null) // live pointer data, kept out of state so moves don't re-render
  const landing = useRef(null) // { id, rect } of a released card, for the FLIP landing animation
  const boardRef = useRef(null)
  const selectedBug = bugs.find(bug => bug.id === selectedId)

  // Touch: once a card is lifted, stop the page from scrolling under the finger.
  useEffect(() => {
    const board = boardRef.current
    const block = (event) => { if (drag.current?.active) event.preventDefault() }
    board.addEventListener('touchmove', block, { passive: false })
    return () => board.removeEventListener('touchmove', block)
  }, [])

  // Released card: glide from where it was dropped into its new slot, then settle.
  useLayoutEffect(() => {
    const land = landing.current
    if (!land) return
    landing.current = null
    const el = boardRef.current.querySelector(`[data-bug="${land.id}"]`)
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const dx = land.rect.left + land.rect.width / 2 - (r.left + r.width / 2)
    const dy = land.rect.top + land.rect.height / 2 - (r.top + r.height / 2)
    el.animate([
      { transform: `translate(${dx}px, ${dy}px) ${LIFT}`, boxShadow: '10px 14px 0 rgba(43, 42, 40, 0.18)' },
      { transform: 'translate(0, 3px) rotate(-1deg) scale(0.97)', offset: 0.7 },
      { transform: 'none' },
    ], { duration: 420, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' })
  })

  function follow(d) {
    const dx = d.x - d.x0 + window.scrollX - d.sx0
    const dy = d.y - d.y0 + window.scrollY - d.sy0
    d.el.style.transform = `translate(${dx}px, ${dy}px) ${LIFT}`
    const over = document.elementsFromPoint(d.x, d.y).find(node => node.dataset?.status)?.dataset.status ?? null
    if (over !== d.over) {
      d.over = over
      setDropStatus(over === d.from ? null : over)
    }
  }

  function lift(d) {
    d.active = true
    d.el.setPointerCapture(d.pointerId)
    setDragging({ id: d.id, from: d.from })
    const scroll = () => {
      if (drag.current !== d) return
      const speed = d.y < EDGE ? d.y - EDGE : d.y > window.innerHeight - EDGE ? d.y - window.innerHeight + EDGE : 0
      if (speed) {
        window.scrollBy(0, speed / 4)
        follow(d)
      }
      requestAnimationFrame(scroll)
    }
    requestAnimationFrame(scroll)
    follow(d)
  }

  function release(event, drop) {
    const d = drag.current
    if (!d || event.pointerId !== d.pointerId) return
    clearTimeout(d.timer)
    drag.current = null
    if (!d.active) return
    wasDragged.current = true
    landing.current = { id: d.id, rect: d.el.getBoundingClientRect() }
    d.el.style.transform = ''
    setDragging(null)
    setDropStatus(null)
    if (drop && d.over && d.over !== d.from) moveBug(d.id, d.over)
  }

  function moveBug(id, status) {
    const bug = bugs.find(item => item.id === id)
    if (!bug || bug.status === status) return
    setBugs(current => current.map(item => item.id === id ? { ...item, status } : item))
    setAnnouncement(`${bug.displayId} moved to ${status}.`)
  }

  const bugsByStatus = resume.bugBoardColumns.map((col) => ({
    ...col,
    bugs: bugs.filter((b) => b.status === col.id),
  }))

  return (
    <section id="bug-reporting" className="section bug-reporting">
      <div className="section-inner">
        <SectionHeader
          label="06 · Bug Reporting"
          title="How I Document Defects"
          subtitle="Kanban-style bug board. Click a card to view the full report"
        />

        <div ref={boardRef} className={`bug-board card-surface${dragging ? ' is-dragging' : ''}`} role="region" aria-label="Bug tracking board">
          <div className="bug-board__toolbar">
            <span className="bug-board__view">Board</span>
            <div className="bug-board__toolbar-actions">
              <span className="bug-board__hint">Drag a card to change its status (press and hold on touch) · Click to open the report</span>
              <a href={`${import.meta.env.BASE_URL}downloads/sample-bug-list.xlsx`} download className="btn btn-ghost bug-board__download">
                <Download size={16} aria-hidden="true" />
                Download bug list (.xlsx)
              </a>
            </div>
          </div>

          <div className="bug-board__columns">
            {bugsByStatus.map((column) => (
              <div
                key={column.id}
                data-status={column.id}
                className={`bug-board__column ${columnClass[column.id]}${dropStatus === column.id ? ' is-drag-over' : ''}`}
              >
                <header className="bug-board__header">
                  <span className="bug-board__label">{column.label}</span>
                  <span className="bug-board__count">{column.bugs.length}</span>
                </header>

                <div className="bug-board__cards">
                  {column.bugs.map((bug) => (
                    <button
                      key={bug.id}
                      type="button"
                      data-bug={bug.id}
                      className={`bug-card${dragging?.id === bug.id ? ' is-dragging' : ''}`}
                      aria-describedby="bug-board-drag-help"
                      onPointerDown={event => {
                        wasDragged.current = false
                        if (event.button !== 0 || drag.current) return
                        const d = {
                          id: bug.id, from: bug.status, el: event.currentTarget, pointerId: event.pointerId,
                          x0: event.clientX, y0: event.clientY, x: event.clientX, y: event.clientY,
                          sx0: window.scrollX, sy0: window.scrollY, active: false, over: bug.status,
                        }
                        drag.current = d
                        // Touch needs a short hold first, so a normal swipe still scrolls the page
                        if (event.pointerType === 'touch') d.timer = setTimeout(() => lift(d), 220)
                      }}
                      onPointerMove={event => {
                        const d = drag.current
                        if (!d || event.pointerId !== d.pointerId) return
                        d.x = event.clientX
                        d.y = event.clientY
                        if (d.active) return follow(d)
                        const moved = Math.hypot(d.x - d.x0, d.y - d.y0)
                        if (event.pointerType === 'touch') {
                          if (moved > 8) { clearTimeout(d.timer); drag.current = null } // it's a scroll
                        } else if (moved > 5) {
                          lift(d)
                        }
                      }}
                      onPointerUp={event => release(event, true)}
                      onPointerCancel={event => release(event, false)}
                      onContextMenu={event => { if (drag.current) event.preventDefault() }}
                      onKeyDown={event => {
                        if (event.key === 'Enter' || event.key === ' ') wasDragged.current = false
                        if (!event.altKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
                        event.preventDefault()
                        const index = resume.bugBoardColumns.findIndex(column => column.id === bug.status)
                        const next = resume.bugBoardColumns[index + (event.key === 'ArrowRight' ? 1 : -1)]
                        if (next) moveBug(bug.id, next.id)
                      }}
                      onClick={() => { if (!wasDragged.current) setSelectedId(bug.id) }}
                    >
                      <div
                        className={`bug-card__thumb bug-card__thumb--${bug.thumbnailVariant}`}
                        aria-hidden="true"
                      >
                        <Doodle viewBox="0 0 240 96">{thumbs[bug.thumbnailVariant]}</Doodle>
                      </div>

                      <p className="bug-card__title">{bug.boardTitle}</p>

                      <div className="bug-card__meta">
                        <AlignLeft size={13} aria-hidden="true" />
                        <span className="bug-card__tool">{bug.tool}</span>
                        <span className="bug-card__attachments">
                          <Paperclip size={13} aria-hidden="true" />
                          {bug.evidence.length}
                        </span>
                      </div>

                      <div className="bug-card__footer">
                        <span className="bug-card__avatar" aria-hidden="true">
                          {bug.assignee}
                        </span>
                        <Calendar size={13} aria-hidden="true" />
                        <Flag
                          size={13}
                          className={priorityFlag[bug.priority]}
                          aria-label={`Priority ${bug.priority}`}
                        />
                      </div>
                    </button>
                  ))}
                  {dragging && dragging.from !== column.id && (
                    <div className="bug-board__slot" aria-hidden="true">Drop here</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <span id="bug-board-drag-help" className="sr-only">Drag this ticket to another status column (press and hold first on touch screens), or use Alt and the left or right arrow key. Press Enter to open the report.</span>
        <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
        <p className="bug-reporting__disclaimer">
          Sample board based on real scenarios, with details anonymized.
        </p>
      </div>

      {selectedBug && (
        <BugModal bug={selectedBug} onClose={() => setSelectedId(null)} />
      )}
    </section>
  )
}
