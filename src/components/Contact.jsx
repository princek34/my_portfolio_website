import { ArrowDownToLine } from 'lucide-react'
import { profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Contact.css'

const PHONE_DISPLAY = '+91 7644820439'
const PHONE_HREF = 'tel:+917644820439'

export default function Contact({ onNotify }) {
  const ref = useReveal()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      onNotify?.('Email copied to clipboard')
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="container">
        <p className="comment-eyebrow" data-reveal>// Contact</p>
        <h2 className="section-heading contact__heading" data-reveal data-delay="60">
          Let&apos;s build something together.
        </h2>

        <div className="contact__tiles">
          <button
            type="button"
            className="contact-tile contact-tile--light"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${profile.email}`}
            data-reveal="scale"
            data-delay="90"
          >
            <span className="contact-tile__label">EMAIL</span>
            <span className="contact-tile__value">{profile.email}</span>
          </button>

          <a
            href={PHONE_HREF}
            className="contact-tile contact-tile--dark"
            data-reveal="scale"
            data-delay="180"
          >
            <span className="contact-tile__label">PHONE</span>
            <span className="contact-tile__value">{PHONE_DISPLAY}</span>
          </a>

          <div
            className="contact-tile contact-tile--dark"
            data-reveal="scale"
            data-delay="270"
          >
            <span className="contact-tile__label">LOCATION</span>
            <span className="contact-tile__value">Vaishali, Hajipur, Bihar</span>
          </div>
        </div>

        <div className="contact__elsewhere" data-reveal data-delay="200">
          <p className="comment-eyebrow">// Elsewhere online</p>
          <div className="contact__links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-btn">
              GitHub: {profile.github.replace(/^https?:\/\//, '')}
            </a>
            <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer" className="social-btn">
              HackerRank: {profile.hackerrank.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
            <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="social-btn">
              LeetCode: {profile.leetcode.replace(/^https?:\/\//, '')}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
              LinkedIn: {profile.linkedin.replace(/^https?:\/\//, '')}
            </a>
          </div>

          <a
            href={profile.resume}
            download="Prince_Kumar_Resume.pdf"
            className="btn-sharp btn-sharp--white contact__resume"
            onClick={() => onNotify?.('Resume download started')}
          >
            <ArrowDownToLine size={14} aria-hidden="true" />
            DOWNLOAD RESUME (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
