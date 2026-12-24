import { ArrowUpRight, GraduationCap, Shield } from 'lucide-react'
import { education, experience } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Experience.css'

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <p className="eyebrow">experience</p>
        <h2 className="section-title">Experience &amp; education</h2>
        <p className="section-desc">
          A chronological engineering log — most recent roles first.
        </p>

        <div className="timeline reveal" ref={ref}>
          {experience.map((job) => (
            <article className="timeline__item" key={job.id}>
              <span className="timeline__node" aria-hidden="true" />
              <div className="card-surface timeline__card">
                <div className="timeline__meta">
                  <span className="timeline__branch">{job.branch}</span>
                  <span className="timeline__type">{job.type}</span>
                  <span className="timeline__date">
                    {job.start} — {job.end}
                  </span>
                </div>

                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__org">{job.org}</p>

                <ul className="timeline__points">
                  {job.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                {job.link && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="timeline__link"
                  >
                    {job.linkLabel || 'View Repository'}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="edu">
          <div className="edu__head">
            <h3 className="edu__heading">
              <GraduationCap size={20} className="edu__heading-icon" aria-hidden="true" />
              Education
            </h3>
            <span className="edu__privacy">
              <Shield size={13} aria-hidden="true" />
              Official transcripts shared privately upon request
            </span>
          </div>

          <div className="edu__grid">
            {education.map((ed) => (
              <article className="card-surface edu__card" key={ed.id}>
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
      </div>
    </section>
  )
}
