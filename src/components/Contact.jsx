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
    <section id="contact" className="section contact">
      <div className="container reveal" ref={ref}>
        <p className="comment-eyebrow">// Contact</p>
        <h2 className="section-heading contact__heading">Let&apos;s build something together.</h2>

        <div className="contact__tiles">
          <button
            type="button"
            className="contact-tile contact-tile--light"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${profile.email}`}
          >
            <span className="contact-tile__label">EMAIL</span>
            <span className="contact-tile__value">{profile.email}</span>
          </button>

          <a href={PHONE_HREF} className="contact-tile contact-tile--dark">
            <span className="contact-tile__label">PHONE</span>
            <span className="contact-tile__value">{PHONE_DISPLAY}</span>
          </a>

          <div className="contact-tile contact-tile--dark">
            <span className="contact-tile__label">LOCATION</span>
            <span className="contact-tile__value">Patna, Bihar</span>
          </div>
        </div>

        <div className="contact__elsewhere">
          <p className="comment-eyebrow">// Elsewhere online</p>
          <div className="contact__links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub: {profile.github.replace(/^https?:\/\//, '')}
            </a>
            <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer">
              HackerRank: {profile.hackerrank.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
            <a href={profile.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode: {profile.leetcode.replace(/^https?:\/\//, '')}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn: {profile.linkedin.replace(/^https?:\/\//, '')}
            </a>
          </div>

          <a
            href={profile.resume}
            download="Prince_Kumar_Resume.pdf"
            className="btn-sharp btn-sharp--outline contact__resume"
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
