import { useState } from 'react'
import { experience, education } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Experience.css'

export default function Experience() {
  const ref = useReveal()
  const [activeMarksheet, setActiveMarksheet] = useState(null)

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <p className="eyebrow">log</p>
        <h2 className="section-title">Experience &amp; education</h2>
        <p className="section-desc">Read top to bottom, like a build log — most recent first.</p>

        <div className="experience__log reveal" ref={ref}>
          {experience.map((job) => (
            <article className="log-entry" key={job.id}>
              <div className="log-entry__rail">
                <span className="log-entry__node" />
              </div>
              <div className="log-entry__content">
                <div className="log-entry__meta">
                  <span className="log-entry__branch">{job.branch}</span>
                  <span className="log-entry__date">
                    {job.start} → {job.end}
                  </span>
                </div>
                <h3 className="log-entry__title">{job.role}</h3>
                <p className="log-entry__org">{job.org}</p>
                <ul className="log-entry__points">
                  {job.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="education">
          <h3 className="education__title">Education</h3>
          <div className="education__grid">
            {education.map((ed) => (
              <div
                className={`education__card ${ed.marksheet ? 'education__card--clickable' : ''}`}
                key={ed.id}
                onClick={() => ed.marksheet && setActiveMarksheet(ed)}
                role={ed.marksheet ? 'button' : undefined}
                tabIndex={ed.marksheet ? 0 : undefined}
                onKeyDown={(event) => {
                  if (ed.marksheet && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault()
                    setActiveMarksheet(ed)
                  }
                }}
              >
                <div className="education__period">{ed.period}</div>
                <p className="education__school">{ed.school}</p>
                <p className="education__degree">{ed.degree}</p>
                <div className="education__foot">
                  <span>{ed.location}</span>
                  <span className="education__detail">{ed.detail}</span>
                </div>
                {ed.marksheet && <span className="education__view">view marksheet</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeMarksheet && (
        <div className="marksheet-modal" role="dialog" aria-modal="true" aria-label="Marksheet preview" onClick={() => setActiveMarksheet(null)}>
          <div className="marksheet-modal__panel" onClick={(event) => event.stopPropagation()}>
            <button className="marksheet-modal__close" type="button" onClick={() => setActiveMarksheet(null)}>
              ×
            </button>
            <div className="marksheet-modal__header">
              <h3>{activeMarksheet.degree}</h3>
              <span>{activeMarksheet.school}</span>
            </div>
            <div className="marksheet-modal__content">
              {activeMarksheet.marksheet.match(/\.(jpe?g|png|webp)$/i) ? (
                <img src={encodeURI(activeMarksheet.marksheet)} alt={`${activeMarksheet.degree} marksheet`} />
              ) : (
                <iframe
                  src={encodeURI(activeMarksheet.marksheet)}
                  title="Marksheet preview"
                  frameBorder="0"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
