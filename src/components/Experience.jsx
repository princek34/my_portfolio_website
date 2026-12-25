import { certificates, education, experience } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Experience.css'

function formatRange(start, end) {
  if (!end || start === end) return start
  return `${start} — ${end}`
}

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" className="section experience">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="section-title">Experience, education &amp; credentials</h2>
            <p className="section-desc">
              Practical roles, structured training, academic background, and certifications — ordered most recent first.
            </p>
          </div>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline__item" key={job.id}>
              <div className="timeline__date-col">
                <span className="timeline__date">{formatRange(job.start, job.end)}</span>
                <span className="timeline__type">{job.type}</span>
              </div>

              <div className="timeline__content panel">
                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__org">{job.org}</p>
                <ul className="timeline__points">
                  {job.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="sub-section">
          <div className="sub-section__head">
            <h3 className="sub-section__title">Education</h3>
            <span className="sub-section__note">Transcripts available privately upon request</span>
          </div>

          <div className="edu__grid">
            {education.map((ed) => (
              <article className="panel edu__card" key={ed.id}>
                <span className="edu__period">{ed.period}</span>
                <h4 className="edu__school">{ed.school}</h4>
                <p className="edu__degree">{ed.degree}</p>
                <p className="edu__note">{ed.note}</p>
                <div className="edu__foot">
                  <span>{ed.location}</span>
                  <span className="edu__score">{ed.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="sub-section">
          <div className="sub-section__head">
            <h3 className="sub-section__title">Certifications</h3>
            <span className="sub-section__note">Role-based &amp; coursework credentials</span>
          </div>

          <ul className="certs__grid">
            {certificates.map((cert) => (
              <li className="panel cert-row" key={cert.id}>
                <div>
                  <h4 className="cert-row__name">{cert.name}</h4>
                  <p className="cert-row__issuer">
                    {cert.issuer}
                    {cert.code ? ` · ${cert.code}` : ''}
                  </p>
                </div>
                <span className="cert-row__date">{cert.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
