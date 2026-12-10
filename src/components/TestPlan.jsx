import { useState } from 'react'
import { Download } from '@matita/icons/react'
import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import './TestPlan.css'

const priorityClass = {
  Critical: 'tp-priority--critical',
  High: 'tp-priority--high',
  Medium: 'tp-priority--medium',
}

const download = `${import.meta.env.BASE_URL}downloads/sample-test-plan.xlsx`

// A real checkbox drawn as a sketched box; the tick draws itself in when checked.
function Tick({ checked, onChange, label, children }) {
  return (
    <label className="tick">
      <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} />
      <svg className="tick__box" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M5 8 C 5 4, 7 3.5, 12 3.5 L 19 4 C 23.5 4.5, 24.5 6, 24.5 10 L 24 19.5 C 23.5 24, 22 24.5, 17.5 24.5 L 9.5 24 C 5.5 23.5, 4.5 22, 4.5 17.5 Z" />
        <path className="tick__mark" pathLength="1" d="M9 14 C 10.5 15.3, 11.8 17.2, 12.6 18.8 C 14.8 14.2, 17.5 10.8, 20.5 8.5" />
      </svg>
      {children && <span>{children}</span>}
    </label>
  )
}

export default function TestPlan() {
  const plan = resume.testPlanSample
  // Strategy and entry criteria start ticked (done before testing); the rest is the visitor's to tick.
  const [done, setDone] = useState(() => new Set([
    ...plan.strategy.map((_, i) => `strategy-${i}`),
    ...plan.entryCriteria.map((_, i) => `entry-${i}`),
  ]))
  const toggle = (key) => setDone((prev) => {
    const next = new Set(prev)
    next.has(key) ? next.delete(key) : next.add(key)
    return next
  })
  const checklist = (group, items) => items.map((item, i) => (
    <li key={item}>
      <Tick checked={done.has(`${group}-${i}`)} onChange={() => toggle(`${group}-${i}`)}>{item}</Tick>
    </li>
  ))
  const passed = plan.testCases.filter((tc) => done.has(`tc-${tc.id}`)).length
  const signedOff = plan.exitCriteria.every((_, i) => done.has(`exit-${i}`))

  return (
    <section id="test-plan" className="section test-plan">
      <div className="section-inner">
        <SectionHeader
          label="05 · Test Plan"
          title="Sample Test Plan"
          subtitle="How I structure coverage before a release goes live"
        />

        <article className="tp-doc">
          <header className="tp-doc__header">
            <div className="tp-doc__header-top">
              <h3 className="tp-doc__title">{plan.title}</h3>
              <a href={download} download className="btn btn-ghost tp-doc__download">
                <Download size={16} aria-hidden="true" />
                Download test plan (.xlsx)
              </a>
            </div>
            <dl className="tp-doc__meta">
              <div>
                <dt>Project</dt>
                <dd>{plan.meta.project}</dd>
              </div>
              <div>
                <dt>Build</dt>
                <dd>{plan.meta.build}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>{plan.meta.author}</dd>
              </div>
              <div>
                <dt>Tooling</dt>
                <dd>{plan.meta.tool}</dd>
              </div>
            </dl>
          </header>

          <div className="tp-doc__body">
            <section className="tp-block">
              <h4>Objective</h4>
              <p>{plan.objective}</p>
            </section>

            <div className="tp-split">
              <section className="tp-block tp-block--in">
                <h4>In Scope</h4>
                <ul>
                  {plan.scope.inScope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="tp-block tp-block--out">
                <h4>Out of Scope</h4>
                <ul>
                  {plan.scope.outOfScope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="tp-block">
              <h4>Test Strategy</h4>
              <ol className="tp-strategy tp-checklist">{checklist('strategy', plan.strategy)}</ol>
            </section>

            <section className="tp-block">
              <h4>Test Environments</h4>
              <ul className="tp-tags">
                {plan.environments.map((env) => (
                  <li key={env}>{env}</li>
                ))}
              </ul>
            </section>

            <div className="tp-split">
              <section className="tp-block">
                <h4>Entry Criteria</h4>
                <ul className="tp-checklist">{checklist('entry', plan.entryCriteria)}</ul>
              </section>
              <section className="tp-block tp-block--exit">
                <h4>Exit Criteria</h4>
                <ul className="tp-checklist">{checklist('exit', plan.exitCriteria)}</ul>
                {signedOff && <span className="tp-signoff" role="status">QA signed off ✓</span>}
              </section>
            </div>

            <section className="tp-block">
              <div className="tp-run">
                <h4>Test Cases</h4>
                <p className="tp-run__tally" aria-live="polite">
                  <strong>{passed}</strong> / {plan.testCases.length} passed
                  <span className="tp-run__bar" aria-hidden="true">
                    <span style={{ width: `${(passed / plan.testCases.length) * 100}%` }} />
                  </span>
                </p>
              </div>
              <p className="tp-run__hint">Tick a test case once it passes, then sign off the exit criteria.</p>
              <div className="tp-table-wrap">
                <table className="tp-table">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Area</th>
                      <th scope="col">Summary</th>
                      <th scope="col">Priority</th>
                      <th scope="col">Type</th>
                      <th scope="col">Pass</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.testCases.map((tc) => (
                      <tr key={tc.id} className={done.has(`tc-${tc.id}`) ? 'is-passed' : undefined}>
                        <td>{tc.id}</td>
                        <td>{tc.area}</td>
                        <td>{tc.summary}</td>
                        <td>
                          <span className={`tp-priority ${priorityClass[tc.priority]}`}>
                            {tc.priority}
                          </span>
                        </td>
                        <td>{tc.type}</td>
                        <td>
                          <Tick
                            checked={done.has(`tc-${tc.id}`)}
                            onChange={() => toggle(`tc-${tc.id}`)}
                            label={`${tc.id} passed`}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="tp-block">
              <h4>Risks & Mitigation</h4>
              <div className="tp-risks">
                {plan.risks.map((item) => (
                  <div key={item.risk} className="tp-risk">
                    <p className="tp-risk__label">Risk</p>
                    <p className="tp-risk__text">{item.risk}</p>
                    <p className="tp-risk__label">Mitigation</p>
                    <p className="tp-risk__text">{item.mitigation}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>

        <p className="test-plan__disclaimer">
          Sample test plan. The structure is based on real pre-launch QA workflows.
        </p>
      </div>
    </section>
  )
}
