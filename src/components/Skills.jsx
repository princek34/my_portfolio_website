import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react'
import { certificates, education, profile, skills } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Skills.css'

const GROUP_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  ml: BrainCircuit,
  ai: Sparkles,
  databases: Database,
}

export default function Skills() {
  const ref = useReveal()
  const primaryEd = education[0]
  const certSummary = [...new Set(certificates.map((c) => c.issuer))].join(', ')

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container">
        <p className="comment-eyebrow" data-reveal>// Skills</p>
        <h2 className="section-heading" data-reveal data-delay="60">
          What I work with
        </h2>

        <div className="skills__grid">
          {skills.map((group, idx) => {
            const Icon = GROUP_ICONS[group.category] || Code2
            return (
              <article
                className="skill-card"
                key={group.category}
                data-reveal="scale"
                data-delay={String(80 + idx * 75)}
              >
                <div className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="skill-card__title">{group.label}</h3>
                    <span className="skill-card__count">{group.items.length} skills</span>
                  </div>
                </div>

                <ul className="skill-card__chips">
                  {group.items.map((item) => (
                    <li key={item} className="skill-btn">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div
          className="skills__terminal"
          role="region"
          aria-label="Developer summary terminal"
          data-reveal
          data-delay="220"
        >
          <pre>
            <code>
              <span className="term-cmd">$ whoami</span>
              {'\n'}
              <span className="term-out">
                &gt; {profile.name}, {profile.role} ({primaryEd.degree}, {primaryEd.detail})
              </span>
              {'\n'}
              <span className="term-cmd">$ cat certifications.txt</span>
              {'\n'}
              <span className="term-out">&gt; {certSummary}</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
