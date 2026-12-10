import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import { Doodle, Note, Stroke, useInView } from './doodle'
import './Experience.css'

const { experience, education } = resume

// Notebook page: dates in the margin, red margin rule as the timeline, one taped card per stop
export default function Experience() {
  const [ref, wait] = useInView()

  return (
    <section id="experience" ref={ref} className={`section experience ${wait}`}>
      <div className="section-inner">
        <SectionHeader label="02 — Experience" title="Where I've Tested" subtitle="SaaS platforms, product sites, and 20+ client launches" />

        <ol className="xp">
          {experience.map((job) => (
            <li key={job.company} className="xp__item">
              <div className="xp__margin">
                <span className="xp__years">{job.years}</span>
                {job.current && <span className="xp__now">current</span>}
              </div>

              <article className="xp__card card-surface">
                <header className="xp__head">
                  <h3 className="xp__company">{job.company}</h3>
                  <span className="xp__context">{job.context} · Remote</span>
                </header>

                <ul className="xp__roles">
                  {job.roles.map((r) => (
                    <li key={r.period}>
                      <strong>{r.title}</strong>
                      <time>{r.period}</time>
                    </li>
                  ))}
                </ul>

                <ul className="xp__points">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>

                <ul className="xp__tags" aria-label={`${job.company} tools`}>
                  {job.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            </li>
          ))}

          <li className="xp__item xp__item--school">
            <div className="xp__margin">
              <span className="xp__years">{education.period}</span>
            </div>

            <article className="xp__card xp__card--school card-surface">
              <Doodle viewBox="0 0 64 48" className="xp__cap">
                <Stroke delay={0.4} d="M4 18 L32 6 L60 18 L32 30 Z M14 23 L14 36 C 22 44, 42 44, 50 36 L50 23 M56 20 L56 34" />
              </Doodle>
              <header className="xp__head">
                <h3 className="xp__company">{education.school}</h3>
                <span className="xp__context">{education.degree}</span>
              </header>
              <ul className="xp__tags xp__tags--awards" aria-label="Awards">
                {education.awards.map((a) => <li key={a}>★ {a}</li>)}
              </ul>
              <Doodle viewBox="0 0 160 40" className="xp__note">
                <Note x={4} y={28} delay={1.2} size={22}>where it started</Note>
              </Doodle>
            </article>
          </li>
        </ol>
      </div>
    </section>
  )
}
