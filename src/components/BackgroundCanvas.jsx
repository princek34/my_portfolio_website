import { useEffect, useRef } from 'react'
import './BackgroundCanvas.css'

/**
 * Lightweight Canvas2D constellation replacing the ~650 kB Three.js bundle.
 * - Zero WebGL crash risk
 * - Pauses automatically when tab is hidden
 * - Static frame when prefers-reduced-motion is enabled
 * - Cleans up all listeners and RAF handles on unmount
 */
export default function BackgroundCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let rafId = null
    let nodes = []
    const pointer = { x: -9999, y: -9999 }

    const initNodes = () => {
      const mobile = width < 720
      const count = mobile ? 26 : 52
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1,
        accent: i % 5 === 0,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initNodes()
      drawFrame(false)
    }

    const drawFrame = (advance = true) => {
      ctx.clearRect(0, 0, width, height)
      const maxDist = width < 720 ? 115 : 150

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]
        if (advance) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }

        // Subtle connections between nearby nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.stroke()
          }
        }

        // Subtle cursor attraction line
        const pdx = n.x - pointer.x
        const pdy = n.y - pointer.y
        const pDist = Math.hypot(pdx, pdy)
        if (pDist < 170) {
          const alpha = (1 - pDist / 170) * 0.25
          ctx.strokeStyle = `rgba(255, 180, 84, ${alpha.toFixed(3)})`
          ctx.lineWidth = 0.9
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }

        ctx.fillStyle = n.accent ? 'rgba(255, 180, 84, 0.55)' : 'rgba(94, 234, 212, 0.45)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (!document.hidden) {
        drawFrame(true)
      }
      rafId = window.requestAnimationFrame(loop)
    }

    const onPointerMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }

    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      } else if (!document.hidden && !reducedMotion && !rafId) {
        loop()
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerleave', onPointerLeave, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      loop()
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="bg-layer__grid" />
      <canvas ref={canvasRef} className="bg-layer__canvas" />
    </div>
  )
}
