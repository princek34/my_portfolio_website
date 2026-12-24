import { ArrowUp, Search } from 'lucide-react'
import { profile } from '../data.js'
import './Footer.css'

export default function Footer({ onOpenPalette }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>

        <div className="footer__actions">
          <button type="button" className="footer__btn" onClick={onOpenPalette}>
            <Search size={13} aria-hidden="true" />
            Command Palette (Ctrl+K)
          </button>
          <a href="#top" className="footer__btn">
            <ArrowUp size={13} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
