import { resume } from '../data/resume'
import HeroDoodles from './HeroDoodles'
import './Hero.css'

export default function Hero() {
  const { hero } = resume

  return (
    <section id="home" className="hero">
      <div className="hero__stage">
        <div className="hero__main">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-square" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 className="hero__headline">
            {hero.headline.map((line) => (
              <span key={line} className="hero__headline-line">
                {line}
              </span>
            ))}
          </h1>

          <p className="hero__highlight">{hero.highlight}</p>

          <div className="hero__actions">
            <a href="#qa-approach" className="btn btn-primary">See how I work</a>
            <a href={resume.resumeUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">View my CV</a>
          </div>

          <p className="hero__now">
            <span className="hero__now-dot" aria-hidden="true" />
            {hero.now}
          </p>
        </div>
        <HeroDoodles />
      </div>

      <footer className="hero__bottom">
        <span className="hero__url">{hero.siteUrl}</span>
        <a href="#about" className="hero__scroll">
          <svg viewBox="0 0 22 30" aria-hidden="true">
            <path d="M11 2 C 9 10, 13 16, 11 26 M4 19 L11 27 L18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Scroll
        </a>
        <span className="hero__meta">{hero.footerMeta}</span>
      </footer>
    </section>
  )
}
