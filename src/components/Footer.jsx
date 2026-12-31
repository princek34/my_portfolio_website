import { useEffect, useState } from 'react'
import { ArrowUp, MessageSquarePlus, Send, Star, X } from 'lucide-react'
import { profile } from '../data.js'
import './Footer.css'

const STORAGE_KEY = 'portfolio_reviews_v1'
const REVIEW_EMAIL_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

function loadReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function Footer({ onNotify }) {
  const [open, setOpen] = useState(false)
  const [reviews, setReviews] = useState([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [honey, setHoney] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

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

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const cleanName = name.trim()
    const cleanRole = role.trim()
    const cleanMessage = message.trim()
    if (!cleanName || !cleanMessage) {
      setError('Please enter your name and review.')
      setStatus('')
      return
    }

    // Honeypot spam guard
    if (honey.trim()) return

    const entry = {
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

    setSubmitting(true)
    setError('')
    setStatus('')

    try {
      const response = await fetch(REVIEW_EMAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Portfolio Review (${rating}/5) from ${cleanName}`,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
          Name: cleanName,
          'Role / Company': cleanRole || 'Not provided',
          Rating: `${rating} / 5 stars`,
          Review: cleanMessage,
          Date: entry.date,
        }),
      })

      const data = await response.json().catch(() => ({}))
      const isSuccess =
        response.ok && (data?.success === true || data?.success === 'true')
      const needsActivation =
        typeof data?.message === 'string' &&
        /activation/i.test(data.message)

      if (!isSuccess && !needsActivation) {
        throw new Error(data?.message || 'Submission failed')
      }

      const updated = [entry, ...reviews]
      setReviews(updated)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      } catch {
        // Ignore storage quota or privacy mode errors
      }

      setName('')
      setRole('')
      setRating(5)
      setMessage('')

      if (needsActivation) {
        setStatus(
          'Review saved! Email delivery needs one-time activation — the site owner just needs to click the confirmation link sent to their inbox.'
        )
        onNotify?.('Review saved! Check inbox for one-time activation.')
      } else {
        setStatus('Thank you! Your review has been sent to Prince.')
        onNotify?.('Review sent! Thank you for your feedback.')
      }
    } catch {
      setError('Could not send your review by email right now. Please try again.')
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
