import { useRef, useState } from 'react'
import { AlignLeft, Calendar, Download, Flag, Paperclip } from '@matita/icons/react'
import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import BugModal from './BugModal'
import './BugReporting.css'

const priorityFlag = {
  P0: 'flag--critical',
  P1: 'flag--high',
  P2: 'flag--medium',
}

const columnClass = {
  Open: 'bug-board__column--open',
  'In Progress': 'bug-board__column--progress',
  Resolved: 'bug-board__column--resolved',
}

export default function BugReporting() {
  const [bugs, setBugs] = useState(() => resume.bugReportSamples.map((bug, index) => ({ ...bug, displayId: `DEF-${String(index + 1).padStart(3, '0')}` })))
  const [selectedId, setSelectedId] = useState(null)
  const [dragging, setDragging] = useState(null)
  const [dropStatus, setDropStatus] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const wasDragged = useRef(false)
  const selectedBug = bugs.find(bug => bug.id === selectedId)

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
          label="06 — Bug Reporting"
          title="How I Document Defects"
          subtitle="Kanban-style bug board — click a card to view the full report"
        />

        <div className="bug-board card-surface" role="region" aria-label="Bug tracking board">
          <div className="bug-board__toolbar">
            <span className="bug-board__view">Board</span>
            <div className="bug-board__toolbar-actions">
              <span className="bug-board__hint">Drag to change status · Click to open report</span>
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
                className={`bug-board__column ${columnClass[column.id]}${dropStatus === column.id ? ' is-drag-over' : ''}`}
                onDragOver={event => {
                  if (!dragging) return
                  event.preventDefault()
                  event.dataTransfer.dropEffect = 'move'
                  setDropStatus(column.id)
                }}
                onDragLeave={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setDropStatus(null)
                }}
                onDrop={event => {
                  event.preventDefault()
                  if (dragging && event.dataTransfer.getData('text/plain') === dragging) moveBug(dragging, column.id)
                  setDragging(null)
                  setDropStatus(null)
                }}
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
                      className={`bug-card${dragging === bug.id ? ' is-dragging' : ''}`}
                      draggable
                      aria-describedby="bug-board-drag-help"
                      onPointerDown={() => { wasDragged.current = false }}
                      onDragStart={event => {
                        wasDragged.current = true
                        event.dataTransfer.setData('text/plain', bug.id)
                        event.dataTransfer.effectAllowed = 'move'
                        setDragging(bug.id)
                      }}
                      onDragEnd={() => { setDragging(null); setDropStatus(null) }}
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
                        <span className="bug-card__thumb-label">Screenshot</span>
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
                </div>
              </div>
            ))}
          </div>
        </div>

        <span id="bug-board-drag-help" className="sr-only">Drag this ticket to another status column, or use Alt and the left or right arrow key. Press Enter to open the report.</span>
        <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
        <p className="bug-reporting__disclaimer">
          Sample board based on real scenarios — details anonymized.
        </p>
      </div>

      {selectedBug && (
        <BugModal bug={selectedBug} onClose={() => setSelectedId(null)} />
      )}
    </section>
  )
}
