import { useEffect, useRef } from 'react'
import { motion, useSpring } from 'motion/react'

const follow = { stiffness: 600, damping: 42, mass: 0.8 }
const sparks = Array.from({ length: 24 }, (_, i) => <i key={i} />)

export function StarTrail() {
  const trail = useRef(null)
  const last = useRef(null)
  const next = useRef(0)
  const x = useSpring(0, follow)
  const y = useSpring(0, follow)

  useEffect(() => {
    const layer = trail.current

    function move(event) {
      if (event.pointerType !== 'mouse') return hide()
      // Leave the native pointer and its click target clear.
      const left = event.clientX + 17
      const top = event.clientY + 17
      if (!last.current) {
        x.jump(left)
        y.jump(top)
        last.current = { x: left, y: top }
        layer.style.opacity = 1
      } else {
        x.set(left)
        y.set(top)
      }
    }

    function hide() {
      last.current = null
      layer.style.opacity = 0
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('blur', hide)
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [x, y])

  function scatter() {
    const from = last.current
    if (!from) return
    const dx = x.get() - from.x
    const dy = y.get() - from.y
    const distance = Math.hypot(dx, dy)
    if (distance < 15) return

    // Fill gaps on fast sweeps, reusing a fixed set of stars.
    const count = Math.min(4, Math.floor(distance / 15))
    for (let i = 0; i < count; i++) {
      const spark = trail.current.children[next.current]
      next.current = (next.current + 1) % sparks.length
      const left = from.x + dx * i / count
      const top = from.y + dy * i / count
      const drift = Math.random() * 24 - 12
      spark.getAnimations().forEach(animation => animation.cancel())
      spark.animate([
        { transform: `translate(${left}px, ${top}px) scale(${0.4 + Math.random() * 0.6})`, opacity: 0.85 },
        { transform: `translate(${left + drift}px, ${top + 12}px) rotate(65deg) scale(0)`, opacity: 0 },
      ], { duration: 520, easing: 'ease-out' })
    }
    last.current = { x: x.get(), y: y.get() }
  }

  return (
    <div ref={trail} className="star-trail" aria-hidden="true">
      {sparks}
      <motion.span style={{ x, y }} onUpdate={scatter} />
    </div>
  )
}
