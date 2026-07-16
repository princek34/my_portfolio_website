import { profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Contact.css'

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner reveal" ref={ref}>
        <p className="eyebrow">contact</p>
        <h2 className="contact__title">
          Let's build <span>something real.</span>
        </h2>
        <p className="contact__desc">
          Open to Software Engineering and AI/ML internships or entry-level roles. The fastest way to reach
          me is email — I usually reply within a day.
        </p>

        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="btn btn-ghost">
            {profile.phone}
          </a>
          <a href={profile.resume} download className="btn btn-primary">
            download_resume
          </a>
        </div>

        <div className="contact__socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            github.com/princek34 ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            linkedin.com/in/prince-kumar ↗
          </a>
        </div>
      </div>
    </section>
  )
}
