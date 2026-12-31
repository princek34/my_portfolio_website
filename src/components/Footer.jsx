import { useEffect, useState } from 'react'
import { ArrowUp, Mail, MessageSquarePlus, Send, Star, X } from 'lucide-react'
import { profile } from '../data.js'
import './Footer.css'

const STORAGE_KEY = 'portfolio_reviews_v1'
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

function loadReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function buildMailtoHref(entry) {
  const subject = encodeURIComponent(
    `Portfolio Review (${entry.rating}/5) from ${entry.name}`
  )
  const lines = [
    `Name: ${entry.name}`,
    entry.role ? `Role / Company: ${entry.role}` : null,
    entry.email ? `Email: ${entry.email}` : null,
    entry.phone ? `Phone: ${entry.phone}` : null,
    `Rating: ${entry.rating} / 5 stars`,
    `Date: ${entry.date}`,
    '',
    'Feedback / Review:',
    entry.message,
  ].filter((line) => line !== null)
  const body = encodeURIComponent(lines.join('\n'))
  return `mailto:${profile.email}?subject=${subject}&body=${body}`
}

export default function Footer({ onNotify }) {
  const [open, setOpen] = useState(false)
  const [reviews, setReviews] = useState([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [honey, setHoney] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [lastSubmitted, setLastSubmitted] = useState(null)

  useEffect(() => {
    setReviews(loadReviews())
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const saveLocal = (entry) => {
    const updated = [entry, ...reviews]
    setReviews(updated)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const cleanName = name.trim()
    const cleanRole = role.trim()
    const cleanEmail = email.trim()
    const cleanPhone = phone.trim()
    const cleanMessage = message.trim()
    if (!cleanName || !cleanEmail || !cleanPhone || !cleanMessage) {
      setError('Please fill in your name, email, phone number, and feedback.')
      setStatus('')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      setStatus('')
      return
    }

    // Honeypot spam guard
    if (honey.trim()) return

    const publicEntry = {
      id: Date.now(),
      name: cleanName,
      role: cleanRole,
      rating,
      message: cleanMessage,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    }

    const emailEntry = {
      ...publicEntry,
      email: cleanEmail,
      phone: cleanPhone,
    }

    const web3Key = (profile.web3formsKey || '').trim()
    const customEndpoint = (profile.contactEndpoint || '').trim()

    setSubmitting(true)
    setError('')
    setStatus('')
    setLastSubmitted(null)

    try {
      if (web3Key) {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New Portfolio Review (${rating}/5) from ${cleanName}`,
            from_name: cleanName,
            replyto: cleanEmail,
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            role: cleanRole || 'Not provided',
            rating: `${rating} / 5 stars`,
            message: cleanMessage,
            date: publicEntry.date,
          }),
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok || !data?.success) {
          throw new Error(data?.message || 'Web3Forms failed')
        }
        saveLocal(publicEntry)
        setStatus('Thank you! Your feedback has been sent to Prince.')
        onNotify?.('Feedback sent! Thank you for your review.')
      } else if (customEndpoint) {
        const response = await fetch(customEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            subject: `New Portfolio Review (${rating}/5) from ${cleanName}`,
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            role: cleanRole || 'Not provided',
            rating: `${rating} / 5 stars`,
            message: cleanMessage,
            date: publicEntry.date,
          }),
        })
        if (!response.ok) {
          throw new Error('Submission failed')
        }
        saveLocal(publicEntry)
        setStatus('Thank you! Your feedback has been sent to Prince.')
        onNotify?.('Feedback sent! Thank you for your review.')
      } else {
        saveLocal(publicEntry)
        setLastSubmitted(emailEntry)
        setStatus(
          'Review saved! Click "SEND VIA EMAIL" below to send your feedback straight to Prince.'
        )
        onNotify?.('Review saved! Click Send via Email to deliver.')
      }

      setName('')
      setRole('')
      setEmail('')
      setPhone('')
      setRating(5)
      setMessage('')
    } catch {
      setError(
        'Could not send automatically right now. Please try again or click Send via Email below.'
      )
      setLastSubmitted(emailEntry)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>

        <button
          type="button"
          className="footer__review-btn"
          onClick={() => setOpen(true)}
        >
          <MessageSquarePlus size={14} aria-hidden="true" />
          Write a Review
          {reviews.length > 0 && (
            <span className="footer__review-count">{reviews.length}</span>
          )}
        </button>

        <a href="#top" className="footer__top">
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={() => setOpen(false)}
        >
          <div className="modal-panel review-modal" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal__head">
              <div>
                <p className="review-modal__meta">// Portfolio Review</p>
                <h3 id="review-modal-title" className="review-modal__title">
                  Share your feedback
                </h3>
              </div>
              <button
                type="button"
                className="review-modal__close"
                aria-label="Close review modal"
                onClick={() => setOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form className="review-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                className="review-honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="review-form__group">
                <label className="review-form__label">RATING</label>
                <div className="review-stars" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={`review-star ${value <= rating ? 'is-active' : ''}`}
                      onClick={() => setRating(value)}
                      aria-label={`${value} star${value > 1 ? 's' : ''}`}
                      aria-pressed={value === rating}
                    >
                      <Star
                        size={18}
                        fill={value <= rating ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="review-form__row">
                <div className="review-form__group">
                  <label htmlFor="review-name" className="review-form__label">
                    NAME *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    className="review-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError('')
                    }}
                    maxLength={80}
                    required
                  />
                </div>
                <div className="review-form__group">
                  <label htmlFor="review-role" className="review-form__label">
                    ROLE / COMPANY
                  </label>
                  <input
                    id="review-role"
                    type="text"
                    className="review-input"
                    placeholder="Optional"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    maxLength={100}
                  />
                </div>
              </div>

              <div className="review-form__row">
                <div className="review-form__group">
                  <label htmlFor="review-email" className="review-form__label">
                    EMAIL *
                  </label>
                  <input
                    id="review-email"
                    type="email"
                    className="review-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    maxLength={120}
                    required
                  />
                </div>
                <div className="review-form__group">
                  <label htmlFor="review-phone" className="review-form__label">
                    PHONE NUMBER *
                  </label>
                  <input
                    id="review-phone"
                    type="tel"
                    className="review-input"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value)
                      if (error) setError('')
                    }}
                    maxLength={20}
                    required
                  />
                </div>
              </div>

              <div className="review-form__group">
                <label htmlFor="review-message" className="review-form__label">
                  YOUR REVIEW *
                </label>
                <textarea
                  id="review-message"
                  className="review-input review-textarea"
                  placeholder="Write your review or feedback about my portfolio..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (error) setError('')
                  }}
                  rows={4}
                  maxLength={600}
                  required
                />
              </div>

              {error && (
                <p className="review-form__error" role="alert">
                  {error}
                </p>
              )}

              {status && (
                <p className="review-form__status" role="status">
                  {status}
                </p>
              )}

              <div className="review-form__foot">
                <button
                  type="submit"
                  className="btn-sharp btn-sharp--white"
                  disabled={submitting}
                >
                  <Send size={13} aria-hidden="true" />
                  {submitting ? 'SENDING...' : 'SUBMIT REVIEW'}
                </button>
                {lastSubmitted && (
                  <a
                    href={buildMailtoHref(lastSubmitted)}
                    className="btn-sharp btn-sharp--outline"
                  >
                    <Mail size={13} aria-hidden="true" />
                    SEND VIA EMAIL
                  </a>
                )}
              </div>
            </form>

            {reviews.length > 0 && (
              <div className="review-list">
                <h4 className="review-list__heading">
                  REVIEWS ({reviews.length})
                </h4>
                <div className="review-list__items">
                  {reviews.map((item) => (
                    <article className="review-item" key={item.id}>
                      <div className="review-item__top">
                        <div>
                          <strong className="review-item__name">{item.name}</strong>
                          {item.role && (
                            <span className="review-item__role"> · {item.role}</span>
                          )}
                        </div>
                        <span className="review-item__date">{item.date}</span>
                      </div>
                      <div
                        className="review-item__stars"
                        aria-label={`Rated ${item.rating} out of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            size={12}
                            fill={n <= item.rating ? 'currentColor' : 'none'}
                            className={n <= item.rating ? 'is-active' : ''}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="review-item__text">{item.message}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
