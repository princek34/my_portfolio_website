import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../data.js'
import './Hero.css'

const portraitImage = '/prince_profile.jpeg'

// Lines the terminal "types" out on load. Each entry is a command/output pair.
const BOOT_LINES = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'prince_kumar — software engineer, ai/ml' },
  { type: 'cmd', text: 'cat stack.json' },
  { type: 'out', text: '["react", "node", "express", "python", "xgboost"]' },
  { type: 'cmd', text: './run --status' },
  { type: 'out', text: 'building full-stack apps and interpretable ML models', accent: true },
]

function useTypewriter(lines, active) {
  const [rendered, setRendered] = useState([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!active) return
    let lineIndex = 0
    let charIndex = 0
    let current = ''
    const buffer = []
    let cancelled = false

    function tick() {
      if (cancelled) return
      if (lineIndex >= lines.length) {
        setDone(true)
        return
      }
      const line = lines[lineIndex]
      if (charIndex < line.text.length) {
        current += line.text[charIndex]
        charIndex += 1
        setRendered([...buffer, { ...line, text: current }])
        setTimeout(tick, line.type === 'cmd' ? 32 : 12)
      } else {
        buffer.push({ ...line, text: current })
        lineIndex += 1
        charIndex = 0
        current = ''
        setTimeout(tick, 220)
      }
    }
    tick()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  return { rendered, done }
}

function useLoopingTypewriter(text, active) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    if (!active) return
    let cancelled = false
    let index = 0
    let deleting = false
    let timeoutId

    const tick = () => {
      if (cancelled) return

      if (!deleting) {
        if (index < text.length) {
          index += 1
          setDisplayed(text.slice(0, index))
          timeoutId = setTimeout(tick, 90)
        } else {
          deleting = true
          timeoutId = setTimeout(tick, 1200)
        }
      } else {
        if (index > 0) {
          index -= 1
          setDisplayed(text.slice(0, index))
          timeoutId = setTimeout(tick, 50)
        } else {
          deleting = false
          timeoutId = setTimeout(tick, 400)
        }
      }
    }

    tick()
    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [active, text])

  return displayed
}

export default function Hero() {
  const [active, setActive] = useState(false)
  const [showResumeToast, setShowResumeToast] = useState(false)
  const { rendered, done } = useTypewriter(BOOT_LINES, active)
  const typedRole = useLoopingTypewriter('Software Engineer and Full Stack AI/ML Engineer', active)
  const heroRef = useRef()

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!showResumeToast) return
    const t = window.setTimeout(() => setShowResumeToast(false), 2200)
    return () => window.clearTimeout(t)
  }, [showResumeToast])

  const handleResumeDownload = () => {
    setShowResumeToast(true)
  }

  const resumeUrl = '/Prince_CV_AIML_GGI - Copy.pdf (1).pdf'

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy reveal is-visible">
          <p className="eyebrow">available for internships &amp; SDE roles</p>
          <h1 className="hero__title">
            <span className="hero__title-greeting">Hii I&apos;m</span>
            <span className="hero__title-name">{profile.name}</span>
            <span className="hero__title-sub">{typedRole}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href={resumeUrl} download className="btn btn-resume" onClick={handleResumeDownload}>
              <span className="btn__icon">⇩</span>
              <span>download_resume</span>
            </a>
            <a href="#contact" className="btn btn-primary">
              → get_in_touch
            </a>
            <a href="#projects" className="btn btn-ghost">
              view_repos
            </a>
          {showResumeToast && (
  <div
    className="hero__resume-toast"
    role="status"
    aria-live="polite"
  >
    <span className="hero__resume-toast-icon">✓</span>
    <span>Resume download started</span>
  </div>
)}
          </div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div key={s.label} className="hero__stat">
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual" aria-label="3D profile illustration">
          <div className="hero__portrait-card">
            <div className="glass" />
            <img
  src={portraitImage}
  alt="Prince Kumar"
  className="hero__portrait"
  loading="eager"
  fetchPriority="high"
  decoding="async"
  width="420"
  height="420"
/>
          </div>
          <div className="hero__terminal" role="img" aria-label="Terminal displaying developer profile">
            <div className="hero__terminal-bar">
              <span className="hero__dot hero__dot--red" />
              <span className="hero__dot hero__dot--amber" />
              <span className="hero__dot hero__dot--green" />
              <span className="hero__terminal-title">prince@portfolio: ~</span>
            </div>
            <div className="hero__terminal-body">
              {rendered.map((line, i) => (
                <div key={i} className={`hero__line hero__line--${line.type} ${line.accent ? 'is-accent' : ''}`}>
                  {line.type === 'cmd' && <span className="hero__prompt">$</span>}
                  <span>{line.text}</span>
                </div>
              ))}
              {!done && <span className="hero__cursor" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
