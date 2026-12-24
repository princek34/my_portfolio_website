import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile, stats } from '../data.js'
import './Hero.css'

const PORTRAIT_SRC = '/prince_profile_studio.jpg'

export default function Hero({ onNotify }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const cardRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length)
    }, 2800)
    return () => window.clearInterval(interval)
  }, [])

  // Real pointer-driven 3D tilt (without overflow:hidden flattening preserve-3d)
  const handlePointerMove = (event) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${(-py * 8).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`)
    card.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`)
    card.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
    card.style.setProperty('--mx', '50%')
    card.style.setProperty('--my', '30%')
  }

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
            <span className="hero__status-sep" aria-hidden="true">·</span>
            <span className="hero__status-loc">
              <MapPin size={12} aria-hidden="true" />
              {profile.shortLocation}
            </span>
          </div>

          <h1 className="hero__title">
            <span className="hero__greeting">Hi, I&apos;m</span>
            <span className="hero__name">{profile.name}</span>
            <span className="hero__role-slot" aria-live="off">
              <span key={roleIndex} className="hero__role">
                {profile.rotatingRoles[roleIndex]}
              </span>
            </span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a
              href={profile.resume}
              download="Prince_Kumar_Resume.pdf"
              className="btn btn-primary"
              onClick={() => onNotify?.('Resume download started')}
            >
              <ArrowDownToLine size={15} aria-hidden="true" />
              Download Resume
            </a>
            <a href="#projects" className="btn btn-ghost">
              Explore Projects
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={15} aria-hidden="true" />
              Contact
            </a>
          </div>

          <dl className="hero__stats">
            {stats.map((item) => (
              <div key={item.label} className="hero__stat">
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
                <span className="hero__stat-sub">{item.sub}</span>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__portrait-wrap">
          <div
            className="portrait-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-card" ref={cardRef}>
              <div className="portrait-frame">
                <img
                  src={PORTRAIT_SRC}
                  alt="Prince Kumar — Software Engineer specializing in Full Stack and AI/ML"
                  width="720"
                  height="960"
                  fetchPriority="high"
                  decoding="sync"
                  className="portrait-img"
                />
                <div className="portrait-vignette" aria-hidden="true" />
                <div className="portrait-sheen" aria-hidden="true" />
              </div>

              <div className="portrait-badge portrait-badge--bottom">
                <span className="portrait-badge__dot" aria-hidden="true" />
                <div>
                  <strong>Full Stack + AI/ML</strong>
                  <span>React · FastAPI · XGBoost · Voice AI</span>
                </div>
              </div>

              <div className="portrait-badge portrait-badge--top">
                <Sparkles size={13} aria-hidden="true" />
                <span>B.Tech AI/ML · 7.84 CGPA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
