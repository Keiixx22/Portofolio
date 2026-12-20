import { useEffect } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'

const follow = { stiffness: 100, damping: 20 }

export function ParallaxBackground() {
  const x = useSpring(0, follow)
  const y = useSpring(0, follow)
  const opacity = useSpring(0, follow)
  const farX = useTransform(x, [-1000, 1000], [-18, 18])
  const farY = useTransform(y, [-1000, 1000], [-18, 18])
  const nearX = useTransform(x, [-1000, 1000], [-64, 64])
  const nearY = useTransform(y, [-1000, 1000], [-64, 64])

  useEffect(() => {
    const media = window.matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)')

    function followPointer(event) {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX - window.innerWidth / 2)
      y.set(event.clientY - window.innerHeight / 2)
      opacity.set(1)
    }

    function reset() {
      x.set(0)
      y.set(0)
      opacity.set(0)
    }

    function sync() {
      if (media.matches) window.addEventListener('pointermove', followPointer)
      else {
        window.removeEventListener('pointermove', followPointer)
        reset()
      }
    }

    sync()
    media.addEventListener('change', sync)
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('pointermove', followPointer)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
    }
  }, [x, y, opacity])

  return (
    <div className="parallax" aria-hidden="true">
      <motion.div className="parallax__glow" style={{ x, y, opacity }} />
      <motion.div className="parallax__dots" style={{ x: farX, y: farY }} />
      <motion.div className="parallax__specks" style={{ x: nearX, y: nearY }} />
    </div>
  )
}
