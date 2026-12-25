import { useState } from 'react'
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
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

  const hasEndpoint = Boolean(profile.contactEndpoint)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      onNotify?.('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      onNotify?.(`Email: ${profile.email}`)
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

    if (hasEndpoint) {
      setSending(true)
      try {
        const res = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        })
        if (!res.ok) throw new Error('Request failed')
        setForm({ name: '', email: '', message: '' })
        onNotify?.('Message sent. I will reply soon.')
      } catch {
        setError('Could not send right now. Please email me directly or copy the address.')
      } finally {
        setSending(false)
      }
      return
    }

    // Honest fallback: opens pre-filled email draft and keeps form content intact
    // in case the visitor has no default mail app configured.
    const subject = encodeURIComponent(`Software Engineering Inquiry from ${name}`)
    const body = encodeURIComponent(`Hi Prince,\n\n${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    onNotify?.('Draft opened in your email client')
  }

  return (
    <section id="contact" className="section contact">
      <div className="container reveal" ref={ref}>
        <div className="contact__layout">
          <div className="contact__info">
            <p className="eyebrow">Contact</p>
            <h2 className="contact__title">Let&apos;s talk engineering.</h2>
            <p className="contact__desc">
              I&apos;m looking for Software Engineering internships and entry-level roles (backend, full-stack, or applied ML). Email is the fastest way to reach me.
            </p>

            <div className="contact__quick">
              <button type="button" className="btn btn-primary" onClick={handleCopyEmail}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Email Copied' : profile.email}
              </button>

              <a
                href={profile.resume}
                download="Prince_Kumar_Resume.pdf"
                className="btn btn-secondary"
                onClick={() => onNotify?.('Resume download started')}
              >
                <ArrowDownToLine size={14} aria-hidden="true" />
                Resume (PDF)
              </a>
            </div>

            <ul className="contact__links">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={14} aria-hidden="true" />
                  <span>{profile.email}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <span>github.com/princek34</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <span>linkedin.com/in/prince-kumar-0a24862b3</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <form className="panel contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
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
                placeholder="Role, team, or project details..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </div>

            {error && (
              <p className="contact__error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary contact__submit" disabled={sending}>
              <Send size={14} aria-hidden="true" />
              {hasEndpoint ? (sending ? 'Sending...' : 'Send Message') : 'Open Draft in Email Client'}
            </button>

            {!hasEndpoint && (
              <p className="contact__hint">
                This static site has no backend mail server attached — clicking above opens a pre-filled draft in your email app and keeps your text here.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
