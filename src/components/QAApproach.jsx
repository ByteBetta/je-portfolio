import { useEffect, useRef, useState } from 'react'
import { Search, Play, Bug, RotateCcw, ShieldCheck, List, FileText, CircleCheck, TriangleAlert, Code, Book } from '@matita/icons/react'
import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import './QAApproach.css'

const stepIcons = [Search, List, Play, Bug, RotateCcw, ShieldCheck]
const deliverableIcons = { clipboard: FileText, checklist: CircleCheck, bug: TriangleAlert, code: Code, shield: ShieldCheck, book: Book }

function Step({ item, index }) {
  const Icon = stepIcons[index]
  return <article className="qa-step">
    <div className="qa-step__top"><span className="qa-step__number">{String(item.step).padStart(2, '0')}</span><Icon size={44} aria-hidden="true" /></div>
    {<span className="qa-step__sound" aria-hidden="true">{['Hmm…', 'Map it!', 'Test!', 'Aha!', 'Again!', 'Ship it!'][index]}</span>}
    <h4>{item.title}</h4><p>{item.description}</p>
  </article>
}

function Workflow() {
  return <ol className="qa-workflow qa-workflow--comic">{resume.qaProcess.map((item, index) => <li key={item.step}><Step item={item} index={index} /></li>)}</ol>
}

function Evidence() {
  const labels = ['Plan', 'Check', 'Report', 'Automate', 'Validate', 'Document']
  const domainIcons = [Search, Code, FileText, ShieldCheck]

  return (
    <div className="qa-evidence" id="qa-evidence">
      <div className="qa-deliverables">
        <header className="qa-evidence__heading">
          <div><span className="qa-margin-note">The work behind the release ↴</span><h3 className="qa-subhead">What leaves my desk</h3></div>
          <p>Practical artifacts. Clear evidence. Ready for the team.</p>
        </header>
        <div className="qa-deliverables__items">
          {resume.deliverables.map((item, index) => {
            const Icon = deliverableIcons[item.icon]
            return (
              <article key={item.title} className="qa-artifact">
                <div className="qa-artifact__top">
                  <span className="qa-artifact__icon"><Icon size={30} aria-hidden="true" /></span>
                  <span className="qa-artifact__label">{labels[index]} <span aria-hidden="true">/ 0{index + 1}</span></span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
      <div className="qa-domains">
        <header className="qa-evidence__heading">
          <div><span className="qa-margin-note">Different platforms. Same attention to detail.</span><h3 className="qa-subhead">Where I put it to work</h3></div>
          <p>Explore what I test in each area.</p>
        </header>
        <div className="qa-domains__items">
          {resume.testingDomains.map((domain, index) => {
            const Icon = domainIcons[index]
            return (
              <details key={domain.title} className="qa-domain" open={index === 0}>
                <summary>
                  <span className="qa-domain__icon"><Icon size={25} aria-hidden="true" /></span>
                  <span className="qa-domain__title">{domain.title}<span className="qa-domain__hint">Explore coverage</span></span>
                  <span className="qa-domain__toggle" aria-hidden="true" />
                </summary>
                <ul>{domain.items.map(point => <li key={point}><CircleCheck size={18} aria-hidden="true" /><span>{point}</span></li>)}</ul>
              </details>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function QAApproach() {
  const sectionRef = useRef(null)
  const [motionPaused, setMotionPaused] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return <section ref={sectionRef} id="qa-approach" className="section qa-approach qa-approach--comic" data-icon-motion={inView && !motionPaused ? 'running' : 'paused'}>
    <div className="section-inner">
      <SectionHeader label="02 — QA Approach" title="How I Work" subtitle="Plan, test, report, and validate every release" />
      <div className="qa-concept">
        <header className="qa-concept__intro"><div><span className="qa-margin-note">Every release has a story</span><h3>Six scenes. One more confident release.</h3></div><span className="qa-stamp" aria-hidden="true">Question.<br />Test. Repeat.<span>✳</span></span></header>
        <button className="qa-motion-toggle" type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(paused => !paused)}>{motionPaused ? 'Resume icon motion' : 'Pause icon motion'}</button>
        <Workflow />
        <Evidence />
      </div>
    </div>
  </section>
}
