import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  Copy,
  FileCode2,
  Github,
  Linkedin,
  Search,
  X,
} from 'lucide-react'
import { profile, projects } from '../data.js'
import './CommandPalette.css'

export default function CommandPalette({ open, onClose, onOpenProject, onNotify }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const returnFocusRef = useRef(null)

  const commands = useMemo(() => {
    const nav = [
      { id: 'nav-work', group: 'Navigate', label: 'Selected Work', hint: '#work', run: () => { window.location.hash = '#work' } },
      { id: 'nav-arch', group: 'Navigate', label: 'Architecture & Decisions', hint: '#architecture', run: () => { window.location.hash = '#architecture' } },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience & Education', hint: '#experience', run: () => { window.location.hash = '#experience' } },
      { id: 'nav-stack', group: 'Navigate', label: 'Technical Stack', hint: '#stack', run: () => { window.location.hash = '#stack' } },
      { id: 'nav-about', group: 'Navigate', label: 'About', hint: '#about', run: () => { window.location.hash = '#about' } },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: '#contact', run: () => { window.location.hash = '#contact' } },
    ]

    const projItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      hint: 'Open case study',
      icon: FileCode2,
      run: () => onOpenProject?.(p),
    }))

    const actions = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: ArrowDownToLine,
        run: () => {
          const a = document.createElement('a')
          a.href = profile.resume
          a.download = 'Prince_Kumar_Resume.pdf'
          a.click()
          onNotify?.('Resume download started')
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            onNotify?.('Email copied to clipboard')
          } catch {
            onNotify?.(profile.email)
          }
        },
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: 'github.com/princek34',
        icon: Github,
        run: () => window.open(profile.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        icon: Linkedin,
        run: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-leetcode',
        group: 'Links',
        label: 'Open LeetCode Profile',
        hint: '50+ solved',
        icon: ArrowRight,
        run: () => window.open(profile.leetcode, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-hackerrank',
        group: 'Links',
        label: 'Open HackerRank Profile',
        hint: 'Certified',
        icon: ArrowRight,
        run: () => window.open(profile.hackerrank, '_blank', 'noopener,noreferrer'),
      },
    ]

    return [...nav, ...projItems, ...actions]
  }, [onNotify, onOpenProject])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) {
      if (returnFocusRef.current && typeof returnFocusRef.current.focus === 'function') {
        returnFocusRef.current.focus()
        returnFocusRef.current = null
      }
      return undefined
    }

    returnFocusRef.current = document.activeElement
    setQuery('')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 16)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((idx) => (results.length ? (idx + 1) % results.length : 0))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((idx) => (results.length ? (idx - 1 + results.length) % results.length : 0))
      } else if (event.key === 'Enter' && results[activeIndex]) {
        event.preventDefault()
        const cmd = results[activeIndex]
        onClose()
        cmd.run()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, results, activeIndex])

  if (!open) return null

  return (
    <div
      className="modal-backdrop cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="modal-panel cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search">
          <Search size={15} className="cmd-search__icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open case study, or run action..."
            aria-label="Search commands"
            aria-activedescendant={results[activeIndex] ? `cmd-opt-${results[activeIndex].id}` : undefined}
          />
          <button type="button" className="cmd-close" aria-label="Close command palette" onClick={onClose}>
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <ul className="cmd-list" role="listbox">
          {results.length === 0 ? (
            <li className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</li>
          ) : (
            results.map((cmd, index) => {
              const Icon = cmd.icon || ArrowRight
              const isActive = index === activeIndex
              return (
                <li key={cmd.id} role="option" aria-selected={isActive} id={`cmd-opt-${cmd.id}`}>
                  <button
                    type="button"
                    className={`cmd-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      onClose()
                      cmd.run()
                    }}
                  >
                    <Icon size={14} className="cmd-item__icon" aria-hidden="true" />
                    <span className="cmd-item__label">{cmd.label}</span>
                    <span className="cmd-item__hint">{cmd.hint}</span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="cmd-foot" aria-hidden="true">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> select</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
