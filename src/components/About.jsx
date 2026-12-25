import { education, profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  const primary = education[0]

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <p className="comment-eyebrow" data-reveal>// About me</p>

        <div className="about__top">
          <div className="about__copy" data-reveal="left" data-delay="80">
            <h2 className="about__headline">
              Hi, I&apos;m Prince. I turn ideas into working software.
            </h2>
            <p className="about__text">{profile.summary}</p>
            <p className="about__text about__text--secondary">{profile.aboutExtended}</p>
          </div>

          <div className="about__portrait" data-reveal="right" data-delay="160">
            <div className="about__portrait-frame">
              <img
                src="/prince_profile_black.jpg"
                alt={`${profile.name} — ${profile.role}`}
                width="1199"
                height="1312"
                decoding="sync"
              />
            </div>
          </div>
        </div>

        <dl className="about__meta">
          <div className="about__meta-card" data-reveal data-delay="60">
            <dt>DEGREE</dt>
            <dd className="about__meta-val">{primary.degree}</dd>
            <dd className="about__meta-sub">{primary.period}</dd>
          </div>
          <div className="about__meta-card" data-reveal data-delay="150">
            <dt>CGPA</dt>
            <dd className="about__meta-val">{primary.detail}</dd>
            <dd className="about__meta-sub">{primary.school}</dd>
          </div>
          <div className="about__meta-card" data-reveal data-delay="240">
            <dt>BASED IN</dt>
            <dd className="about__meta-val">{profile.location}</dd>
            <dd className="about__meta-sub">{profile.availability}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
