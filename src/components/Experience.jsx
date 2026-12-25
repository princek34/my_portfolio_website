import { certificates, education, experience, stats } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Experience.css'

function formatPeriod(start, end) {
  if (!end || start === end) return start
  return `${start} to ${end}`
}

export default function Experience() {
  const ref = useReveal()
  const rightStats = [
    stats.find((s) => s.label.toLowerCase().includes('dsa')) || stats[1],
    stats.find((s) => s.label.toLowerCase().includes('hack')) || stats[2],
  ]

  const rightCaption = (item) => {
    const l = item.label.toLowerCase()
    if (l.includes('dsa')) return `DSA problems solved on ${item.sub}`
    if (l.includes('hack')) return `hackathons, ${item.sub}`
    return item.sub || item.label
  }

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="container">
        <p className="comment-eyebrow" data-reveal>// Experience</p>
        <h2 className="section-heading" data-reveal data-delay="60">
          Where I&apos;ve worked and learned
        </h2>

        <div className="exp__split">
          <div className="exp__list">
            {experience.map((job, idx) => (
              <article
                className="exp__card"
                key={job.id}
                data-reveal="left"
                data-delay={String(100 + idx * 100)}
              >
                <div className="exp__card-head">
                  <h3 className="exp__role">{job.role}</h3>
                  <span className="exp__badge">{job.type}</span>
                </div>
                <p className="exp__org">
                  {job.org}, {formatPeriod(job.start, job.end)}
                </p>
                <div className="exp__points">
                  {job.points.map((point, i) => (
                    <p key={i}>{point}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="exp__stats" aria-label="Highlights">
            {rightStats.map((item, idx) => (
              <div
                className="exp__stat-card"
                key={item.label}
                data-reveal="right"
                data-delay={String(140 + idx * 120)}
              >
                <strong className="exp__stat-num">{item.value}</strong>
                <span className="exp__stat-label">{rightCaption(item)}</span>
              </div>
            ))}
          </aside>
        </div>

        <div className="exp__subgrid">
          <div className="exp__sub" data-reveal data-delay="80">
            <p className="comment-eyebrow">// Education</p>
            <ul className="exp__compact">
              {education.map((ed) => (
                <li key={ed.id} className="exp__compact-card">
                  <strong>{ed.school}</strong>
                  <span>
                    {ed.degree} · {ed.period} · {ed.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="exp__sub" data-reveal data-delay="180">
            <p className="comment-eyebrow">// Certifications</p>
            <ul className="exp__compact">
              {certificates.map((cert) => (
                <li key={cert.id} className="exp__compact-card">
                  <strong>{cert.name}</strong>
                  <span>
                    {cert.issuer}
                    {cert.code ? ` · ${cert.code}` : ''} · {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
