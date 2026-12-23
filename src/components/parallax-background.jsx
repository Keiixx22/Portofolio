import { useEffect, useRef } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'

const follow = { stiffness: 100, damping: 20 }

const randomBetween = (min, max) => min + Math.random() * (max - min)

function ShootingStar() {
  const starRef = useRef(null)

  useEffect(() => {
    const star = starRef.current
    let timer
    let flight

    function launch() {
      const rightward = Math.random() < 0.5
      const angle = randomBetween(18, 38)
      const start = randomBetween(4, 52)
      const distance = Math.min(innerWidth * 0.48, innerHeight * 0.58, 720) * randomBetween(0.7, 1)

      // Rotate the whole streak so its tail always trails the moving tip.
      star.style.left = `${rightward ? start : 100 - start}%`
      star.style.top = `${randomBetween(5, 60)}%`
      star.style.rotate = `${rightward ? angle : 180 - angle}deg`
      star.style.width = `${distance * randomBetween(0.25, 0.45)}px`
      flight = star.animate([
        { transform: 'translateX(0) scaleX(0.15)', opacity: 0 },
        { transform: `translateX(${distance * 0.32}px) scaleX(1)`, opacity: randomBetween(0.6, 0.95), offset: 0.32 },
        { transform: `translateX(${distance}px) scaleX(0.35)`, opacity: 0 },
      ], { duration: randomBetween(850, 1350) })
      timer = window.setTimeout(launch, randomBetween(3200, 7400))
    }

    function stop() {
      window.clearTimeout(timer)
      flight?.cancel()
    }

    function syncVisibility() {
      stop()
      if (!document.hidden) timer = window.setTimeout(launch, randomBetween(600, 1600))
    }

    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  return <div className="shooting-star" ref={starRef} />
}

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
      <ShootingStar />
    </div>
  )
}
