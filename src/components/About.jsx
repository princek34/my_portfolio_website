import { ArrowUpRight } from 'lucide-react'
import { achievements, education, profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  const primary = education[0]

  return (
    <section id="about" className="section about">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="section-title">Engineering approach &amp; background</h2>
          </div>
        </div>

        <div className="about__grid">
          <div className="about__copy">
            <p className="about__lead">{profile.summary}</p>
            <p className="about__body">{profile.aboutExtended}</p>

            <dl className="about__facts">
              <div>
                <dt>Degree</dt>
                <dd>
                  {primary.degree} · {primary.school} ({primary.period})
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  {profile.location} · Originally from {profile.origin}
                </dd>
              </div>
            </dl>
          </div>

          <div className="panel about__side">
            <h3 className="about__side-title">Selected milestones</h3>
            <ul className="about__list">
              {achievements.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>

            <div className="about__profiles">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer">
                HackerRank <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
