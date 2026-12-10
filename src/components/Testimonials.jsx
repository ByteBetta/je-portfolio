import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import { Doodle, Stroke, Sparkle, useInView } from './doodle'
import './Testimonials.css'

// A thank-you letter pinned to the page: big pulled quote, the full note, and a stamp
export default function Testimonials() {
  const [ref, wait] = useInView()

  return (
    <section id="kind-words" ref={ref} className={`section kind ${wait}`}>
      <div className="section-inner">
        <SectionHeader label="03 — Kind Words" title="From the Teams" subtitle="What people say after working with me" />

        {resume.testimonials.map((t) => (
          <figure key={t.name} className="kind__letter">
            <Doodle viewBox="0 0 90 70" className="kind__marks">
              <Stroke delay={0.2} className="doodle-accent" d="M30 14 C 14 18, 8 34, 14 50 C 22 58, 36 50, 32 40 C 28 32, 18 34, 16 40 M70 14 C 54 18, 48 34, 54 50 C 62 58, 76 50, 72 40 C 68 32, 58 34, 56 40" />
            </Doodle>

            <blockquote className="kind__quote">
              <p className="kind__lead">
                <mark className="doodle-mark" style={{ '--d': '0.6s' }}>{t.lead}</mark>
              </p>
              {t.body.map((p) => <p key={p} className="kind__body">{p}</p>)}
            </blockquote>

            <figcaption className="kind__by">
              <span className="kind__avatar" aria-hidden="true">{t.name[0]}</span>
              <span>
                <strong>{t.name}</strong>
                {t.role}, {t.company}
              </span>
            </figcaption>

            {t.badge && (
              <span className="kind__stamp">
                <Doodle viewBox="0 0 40 40" className="kind__sparkle">
                  <Sparkle x={20} y={20} s={1} delay={1.4} accent />
                </Doodle>
                {t.badge}
              </span>
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
