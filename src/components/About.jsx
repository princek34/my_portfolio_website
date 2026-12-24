import { GraduationCap, Layers, MapPin, ShieldCheck, Trophy } from 'lucide-react'
import { achievements, education, profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  const primaryEducation = education[0]

  return (
    <section id="about" className="section about">
      <div className="container reveal" ref={ref}>
        <p className="eyebrow">about</p>
        <h2 className="section-title">Taking models all the way to working software.</h2>
        <p className="section-desc">
          Building systems that stay fast in production and transparent to the people relying on them.
        </p>

        <div className="about__bento">
          <article className="card-surface about__card about__card--wide">
            <div className="about__card-head">
              <Layers size={18} className="about__icon about__icon--cyan" aria-hidden="true" />
              <span className="about__card-label">Engineering Summary</span>
            </div>
            <p className="about__summary">{profile.summary}</p>
            <p className="about__summary about__summary--secondary">{profile.aboutExtended}</p>
          </article>

          <article className="card-surface about__card">
            <div className="about__card-head">
              <GraduationCap size={18} className="about__icon about__icon--amber" aria-hidden="true" />
              <span className="about__card-label">Currently</span>
            </div>
            <h3 className="about__mini-title">{primaryEducation.degree}</h3>
            <p className="about__mini-sub">{primaryEducation.school}</p>
            <span className="tag">{primaryEducation.detail}</span>
          </article>

          <article className="card-surface about__card">
            <div className="about__card-head">
              <Trophy size={18} className="about__icon about__icon--amber" aria-hidden="true" />
              <span className="about__card-label">Key Achievements</span>
            </div>
            <ul className="about__pillars">
              {achievements.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                </li>
              ))}
            </ul>
          </article>

          <article className="card-surface about__card">
            <div className="about__card-head">
              <MapPin size={18} className="about__icon about__icon--cyan" aria-hidden="true" />
              <span className="about__card-label">Location &amp; Availability</span>
            </div>
            <p className="about__mini-title">{profile.shortLocation}</p>
            <p className="about__mini-sub">Originally from {profile.origin}</p>
            <span className="about__trust">
              <ShieldCheck size={14} aria-hidden="true" />
              Remote &amp; onsite friendly
            </span>
          </article>

          <article className="card-surface about__card about__card--terminal">
            <div className="mini-term__bar">
              <span className="mini-term__dot mini-term__dot--r" />
              <span className="mini-term__dot mini-term__dot--a" />
              <span className="mini-term__dot mini-term__dot--g" />
              <span className="mini-term__title">prince@dev: ~</span>
            </div>
            <pre className="mini-term__code">
              <code>
                <span className="t-p">$</span> whoami{'\n'}
                <span className="t-d">prince_kumar — swe / ai-ml</span>{'\n'}
                <span className="t-p">$</span> cat stack.json{'\n'}
                <span className="t-c">[&quot;react&quot;,&quot;fastapi&quot;,&quot;xgb&quot;,&quot;voice-ai&quot;]</span>
              </code>
            </pre>
          </article>
        </div>
      </div>
    </section>
  )
}
