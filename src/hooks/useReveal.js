import { useEffect, useRef } from 'react'

/**
 * Observes a section container and smoothly triggers upward scroll reveals
 * on the container AND any descendant marked with `[data-reveal]`, applying
 * clean staggered delays (`data-delay` in ms or automatic index stagger).
 */
export function useReveal(threshold = 0.08) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const targets = Array.from(root.querySelectorAll('[data-reveal]'))
    const nodes = targets.length > 0 ? targets : [root]

    const showAll = () => {
      nodes.forEach((el) => el.classList.add('is-visible'))
    }

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      showAll()
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay')
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`
            }
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    nodes.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [threshold])

  return ref
}
