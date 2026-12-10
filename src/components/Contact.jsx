import { Mail, Phone, MapPin, FileText } from '@matita/icons/react'
import { resume } from '../data/resume'
import SectionHeader from './SectionHeader'
import './Contact.css'

export default function Contact() {
  const { contact } = resume

  return (
    <section id="contact" className="section contact">
      <div className="section-inner">
        <SectionHeader
          label="09 · Contact"
          title="Let's Talk"
          subtitle="Open to QA roles, freelance testing, and collaboration"
        />

        <article className="postcard">
          <div className="postcard__message">
            <p className="postcard__greeting">Hi there!</p>
            <p>
              Got a release coming up, or a product that needs a careful second pair of eyes? I&apos;d love to
              hear about it. Drop me a line and let&apos;s make your next launch a calm one.
            </p>
            <p className="postcard__sign">{resume.name.split(' ')[0]}</p>
          </div>

          <div className="postcard__address">
            <span className="postcard__stamp" aria-hidden="true">
              <span>QA</span>
              <small>PH</small>
            </span>
            <span className="postcard__postmark" aria-hidden="true">Remote · Worldwide</span>

            <a href={`mailto:${contact.email}`} className="postcard__line">
              <Mail size={20} aria-hidden="true" />
              <span>
                <span className="postcard__label">Email</span>
                {contact.email}
              </span>
            </a>
            <a href={`tel:${contact.phone}`} className="postcard__line">
              <Phone size={20} aria-hidden="true" />
              <span>
                <span className="postcard__label">Phone</span>
                {contact.phone}
              </span>
            </a>
            <a href={contact.linkedin} className="postcard__line" target="_blank" rel="noreferrer">
              <span className="postcard__in" aria-hidden="true">in</span>
              <span>
                <span className="postcard__label">LinkedIn</span>
                Connect with me
              </span>
            </a>

            <p className="postcard__line">
              <MapPin size={20} aria-hidden="true" />
              <span>
                <span className="postcard__label">Based in</span>
                {resume.location} · working remotely
              </span>
            </p>

            <div className="postcard__ctas">
              <a href={`mailto:${contact.email}`} className="btn btn-primary">
                Send me an email
              </a>
              <a href={resume.resumeUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
                <FileText size={16} aria-hidden="true" />
                My CV
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
