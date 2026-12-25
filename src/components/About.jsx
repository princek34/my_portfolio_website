import { education, profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  const primary = education[0]

  return (
    <section id="about" className="section about">
      <div className="container reveal" ref={ref}>
        <p className="comment-eyebrow">// About me</p>

        <div className="about__top">
          <div className="about__copy">
            <h2 className="about__headline">
              Hi, I&apos;m Prince. I turn ideas into working software.
            </h2>
            <p className="about__text">{profile.summary}</p>
            <p className="about__text about__text--secondary">{profile.aboutExtended}</p>
          </div>

          <div className="about__portrait">
            <img
              src="/prince_profile_studio.jpg"
              alt={`${profile.name} — ${profile.role}`}
              width="720"
              height="960"
              decoding="sync"
            />
          </div>
        </div>

        <dl className="about__meta">
          <div className="about__meta-item">
            <dt>DEGREE</dt>
            <dd className="about__meta-val">{primary.degree}</dd>
            <dd className="about__meta-sub">{primary.period}</dd>
          </div>
          <div className="about__meta-item">
            <dt>CGPA</dt>
            <dd className="about__meta-val">{primary.detail}</dd>
            <dd className="about__meta-sub">{primary.school}</dd>
          </div>
          <div className="about__meta-item">
            <dt>BASED IN</dt>
            <dd className="about__meta-val">{profile.location}</dd>
            <dd className="about__meta-sub">{profile.availability}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
