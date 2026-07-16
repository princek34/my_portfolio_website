import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  const [typedAbout, setTypedAbout] = useState('')

  useEffect(() => {
    const fullText = `${profile.summary}\n\nBased in ${profile.location}, originally from ${profile.origin}. I like projects where a working interface and a defensible model both matter — building the dashboard is only half the job if no one can trust what it's showing them.`

    setTypedAbout('')

    let charIndex = 0
    const interval = setInterval(() => {
      charIndex += 1
      setTypedAbout(fullText.slice(0, charIndex))
      if (charIndex >= fullText.length) {
        clearInterval(interval)
      }
    }, 16)

    return () => clearInterval(interval)
  }, [profile.summary, profile.location, profile.origin])

  return (
    <section id="about" className="section about">
      <div className="container about__inner reveal" ref={ref}>
        <div className="about__label">
          <p className="eyebrow">about</p>
          <h2 className="section-title">Full stack, with a research habit.</h2>
        </div>
        <div className="about__body">
          <div className="about__card">
            <div className="about__card-content">
              <p className="about__typewriter about__summary">{typedAbout}</p>
              <ul className="about__facts">
                <li>
                  <span className="about__fact-key">focus</span>
                  <span>Full-stack web development · Applied machine learning</span>
                </li>
                <li>
                  <span className="about__fact-key">based in</span>
                  <span>{profile.location}</span>
                </li>
                <li>
                  <span className="about__fact-key">currently</span>
                  <span>B Tech Computer Science Engineering (AI/ML), Gulzar Group of Institutions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
