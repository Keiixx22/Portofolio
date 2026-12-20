import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { DISPLAY_NAME } from '@/data'
import useClickOutside from '@/hooks/useClickOutside'

export function NameStory() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  useClickOutside(ref, close)

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [open])

  return (
    <motion.span
      ref={ref}
      className="name-story"
      onHoverStart={() => setOpen(true)}
      onHoverEnd={close}
    >
      <button
        type="button"
        aria-label={`Why I chose the name ${DISPLAY_NAME}`}
        aria-describedby="name-origin"
        aria-expanded={open}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) setOpen(true)
        }}
        onBlur={close}
        onClick={() => setOpen(!open)}
      />
      <span id="name-origin" role="tooltip" className="name-story__tip">
        In 2019, I wanted a nickname that started with my favorite letter, K.
        I chose {DISPLAY_NAME}, and it stuck.
      </span>
    </motion.span>
  )
}
