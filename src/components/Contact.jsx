import { useState } from 'react'
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react'
import { profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Contact.css'

export default function Contact({ onNotify }) {
  const ref = useReveal()
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      onNotify?.('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      onNotify?.(`Copy email: ${profile.email}`)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setError('Please fill in your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSending(true)

    try {
      if (profile.contactEndpoint) {
        const res = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        })
        if (!res.ok) throw new Error('Request failed')
        onNotify?.('Message sent! I will reply soon.')
      } else {
        // Fallback opens user's email client pre-filled with the message
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`)
        const body = encodeURIComponent(`Hi Prince,\n\n${message}\n\n— ${name} (${email})`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
        onNotify?.('Opening your email client with the message ready')
      }
      setForm({ name: '', email: '', message: '' })
    } catch {
      setError('Could not send right now. Please copy the email address instead.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container reveal" ref={ref}>
        <div className="contact__layout">
          <div className="contact__info">
            <p className="eyebrow">contact</p>
            <h2 className="contact__title">
              Let&apos;s build <span>something real.</span>
            </h2>
            <p className="contact__desc">
              Open to Software Engineering and AI/ML internships or entry-level roles. Email is the fastest way to reach me — I typically respond within 24 hours.
            </p>

            <div className="contact__quick">
              <button type="button" className="btn btn-primary" onClick={handleCopyEmail}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? 'Email Copied' : profile.email}
              </button>

              <a
                href={profile.resume}
                download="Prince_Kumar_Resume.pdf"
                className="btn btn-ghost"
                onClick={() => onNotify?.('Resume download started')}
              >
                <ArrowDownToLine size={15} aria-hidden="true" />
                Resume (PDF)
              </a>
            </div>

            <div className="contact__socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact__social">
                <Github size={16} aria-hidden="true" />
                <span>github.com/princek34</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact__social">
                <Linkedin size={16} aria-hidden="true" />
                <span>linkedin.com/in/prince-kumar</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="contact__social">
                <Code2 size={16} aria-hidden="true" />
                <span>leetcode.com/u/Princek56</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer" className="contact__social">
                <Terminal size={16} aria-hidden="true" />
                <span>hackerrank.com/princek07194</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="contact__social">
                <Mail size={16} aria-hidden="true" />
                <span>{profile.email}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <form className="card-surface contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Recruiter or collaborator name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about the role, project, or idea..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </div>

            {error && (
              <p className="contact__error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-amber contact__submit" disabled={sending}>
              <Send size={15} aria-hidden="true" />
              {sending ? 'Preparing...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
