import { ArrowDownToLine, ArrowRight, Github } from 'lucide-react'
import { heroSignals, profile } from '../data.js'
import './Hero.css'

export default function Hero({ onNotify }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__inner">
          <div className="hero__copy">
            <p className="hero__meta">
              {profile.title} · {profile.shortLocation}
            </p>

            <h1 className="hero__name">{profile.name}</h1>

            <p className="hero__headline">{profile.headline}</p>

            <p className="hero__tagline">{profile.tagline}</p>

            <div className="hero__actions">
              <a href="#work" className="btn btn-primary">
                View Selected Work
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                download="Prince_Kumar_Resume.pdf"
                className="btn btn-secondary"
                onClick={() => onNotify?.('Resume download started')}
              >
                <ArrowDownToLine size={14} aria-hidden="true" />
                Resume (PDF)
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          <figure className="hero__portrait">
            <div className="hero__frame">
              <img
                src="/prince_profile_studio.jpg"
                alt="Prince Kumar, Software Engineer"
                width="720"
                height="960"
                decoding="sync"
              />
            </div>
            <figcaption className="hero__caption">
              {profile.availability}
            </figcaption>
          </figure>
        </div>

        <ul className="hero__signals" aria-label="Verified engineering highlights">
          {heroSignals.map((item) => (
            <li key={item.label} className="hero__signal">
              <strong>{item.value}</strong>
              <span className="hero__signal-label">{item.label}</span>
              <span className="hero__signal-detail">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
