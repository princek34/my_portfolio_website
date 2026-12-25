import { certificates, education, profile, skills } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Skills.css'

export default function Skills() {
  const ref = useReveal()
  const primaryEd = education[0]
  const certSummary = [...new Set(certificates.map((c) => c.issuer))].join(', ')

  return (
    <section id="skills" className="section skills">
      <div className="container reveal" ref={ref}>
        <p className="comment-eyebrow">// Skills</p>
        <h2 className="section-heading">What I work with</h2>

        <div className="skills__grid">
          {skills.map((group) => (
            <div className="skills__group" key={group.category}>
              <h3 className="skills__title">{group.label}</h3>
              <p className="skills__items">{group.items.join(', ')}</p>
            </div>
          ))}
        </div>

        <div className="skills__terminal" role="region" aria-label="Developer summary terminal">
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
