import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import InProgressNotice from './InProgressNotice'
import './Projects.css'

export default function Projects() {
  const { projectsMeta } = resume

  return (
    <section id="projects" className="section projects">
      <div className="section-inner">
        <SectionHeader
          label="09 · Projects"
          title="My Work"
          subtitle="QA repos, automation suites, and the small websites I build for fun"
        />

        <InProgressNotice message={projectsMeta.inProgressMessage} />

        <div className="projects__grid">
          {projectsMeta.slots.map((slot) => (
            <div key={slot.title} className="coming-soon card-surface">
              <h3 className="coming-soon__title">{slot.title}</h3>
              <p className="coming-soon__text">{slot.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
