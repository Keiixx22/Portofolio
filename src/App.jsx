import { useEffect, useRef } from 'react'
import { animate, motion, useReducedMotion, useSpring } from 'motion/react'
import gsap from 'gsap'
import 'lenis/dist/lenis.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, MapPin } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProjectCard } from '@/components/project-card'
import { NameStory } from '@/components/name-story'
import { ParallaxBackground } from '@/components/parallax-background'
import { StarTrail } from '@/components/star-trail'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { DISPLAY_NAME, PROJECTS, WORK_EXPERIENCE, SOCIAL_LINKS, EMAIL } from '@/data'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const featuredProjects = [...PROJECTS].sort((a, b) => {
  if (a.id === 'tapkit') return -1
  if (b.id === 'tapkit') return 1
  return 0
})

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

const tiltSpring = { stiffness: 160, damping: 22 }

function HeroArt() {
  const reduceMotion = useReducedMotion()
  const artRef = useRef(null)
  const rotateX = useSpring(0, tiltSpring)
  const rotateY = useSpring(0, tiltSpring)

  useEffect(() => {
    if (reduceMotion) return
    const art = artRef.current
    const orbit = art.querySelector('.hero-art__orbit--outer')
    let pointer = null
    let frame = 0
    let tracking = false

    const idle = animate(0, 1, {
      duration: 4.5,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
      onUpdate(progress) {
        if (tracking) return
        rotateY.set(-18 + 36 * progress)
        rotateX.set(10 - 18 * progress)
      },
    })

    function updateTilt() {
      frame = 0
      const { left, top, width, height } = art.getBoundingClientRect()
      const dx = pointer.clientX - left - width / 2
      const dy = pointer.clientY - top - height / 2
      tracking = Math.hypot(dx, dy) <= orbit.getBoundingClientRect().width / 2
      if (!tracking) return
      rotateY.set(23 * Math.tanh(dx / width * 2.4))
      rotateX.set(-17 * Math.tanh(dy / height * 2.4))
    }

    function scheduleTilt() {
      if (pointer && !frame) frame = requestAnimationFrame(updateTilt)
    }

    function track(event) {
      if (event.pointerType !== 'mouse') return
      pointer = event
      scheduleTilt()
    }

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      pointer = null
      tracking = false
    }

    window.addEventListener('pointermove', track)
    window.addEventListener('scroll', scheduleTilt)
    window.addEventListener('resize', scheduleTilt)
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      idle.stop()
      reset()
      rotateX.jump(0)
      rotateY.jump(0)
      window.removeEventListener('pointermove', track)
      window.removeEventListener('scroll', scheduleTilt)
      window.removeEventListener('resize', scheduleTilt)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [reduceMotion, rotateX, rotateY])

  return (
    <div className="hero-art" ref={artRef}>
      <div className="hero-art__grid" />
      <div className="hero-art__orbit hero-art__orbit--outer" />
      <div className="hero-art__orbit hero-art__orbit--inner" />
      <motion.div className="hero-art__sculpture" aria-hidden="true"
        style={{ rotateX, rotateY }}
        animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="hero-art__back" />
        <div className="hero-art__middle" />
        <div className="hero-art__front"><span>{DISPLAY_NAME[0]}</span></div>
        <div className="hero-art__ring hero-art__ring--one" />
        <div className="hero-art__ring hero-art__ring--two" />
      </motion.div>
      <div className="hero-art__caption hero-art__caption--top" aria-hidden="true">IDEAS / BUILT TO INTERACT</div>
      <div className="hero-art__caption hero-art__caption--bottom" aria-hidden="true">01 — DIGITAL CRAFT</div>
      <div className="hero-art__spark hero-art__spark--one" />
      <div className="hero-art__spark hero-art__spark--two" />
      <NameStory />
    </div>
  )
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-heading__label"><span>{number}</span><span>{eyebrow}</span></div>
      <div className="section-heading__content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

function App() {
  const pageRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return

    let disposed = false
    let lenis
    // Share GSAP's clock. Lenis expects milliseconds instead of seconds.
    const tick = (seconds) => lenis.raf(seconds * 1000)
    import('lenis').then(({ default: Lenis }) => {
      if (disposed) return
      lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        smoothKeyboard: true,
        lerp: 0.095,
      })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
    }).catch((error) => console.warn('Using native scrolling', error))

    return () => {
      disposed = true
      gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [reduceMotion])

  useGSAP(() => {
    if (reduceMotion) return

    const revealOnScroll = (selector, distance = 36) => {
      gsap.utils.toArray(selector).forEach((element) => {
        gsap.fromTo(element,
          { autoAlpha: 0.35, y: distance },
          {
            autoAlpha: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 94%',
              end: 'clamp(top 66%)',
              scrub: 1,
            },
          }
        )
      })
    }

    revealOnScroll('.intro-band__inner > div', 22)
    revealOnScroll('.section-heading', 45)
    revealOnScroll('.project-card', 48)
    revealOnScroll('.experience-item', 32)
    revealOnScroll('.contact-card', 58)
    revealOnScroll('.social-row', 22)

    // Keep scroll transforms separate from Motion's pointer and tilt transforms.
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
      .to('.parallax__dots', { '--drift': '-320px' }, 0)
      .to('.parallax__specks', { '--drift': '-1120px' }, 0)

    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.hero', start: 0, end: 'bottom top', scrub: true },
    })
      .to('.hero__copy', { yPercent: -20 }, 0)
      .to('.hero-art', { yPercent: 18, scale: 0.82 }, 0)
      .to('.hero-art__grid', { yPercent: -35 }, 0)
      .to('.hero-art__spark--one', { y: -145 }, 0)
      .to('.hero-art__spark--two', { y: 85 }, 0)

    gsap.utils.toArray('.project-card__media').forEach((media) => {
      gsap.fromTo(media, { y: -24 }, {
        y: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: media.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.3,
        },
      })
    })

    gsap.to('.intro-band__asterisk', {
      rotation: 180,
      ease: 'none',
      scrollTrigger: { trigger: '.intro-band', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
    })

    gsap.from('.contact-card', {
      '--orbit-y': '-240px',
      ease: 'none',
      scrollTrigger: { trigger: '.contact-section', start: 'top bottom', end: 'max', scrub: 0.6 },
    })

  }, { scope: pageRef, dependencies: [reduceMotion], revertOnUpdate: true })

  return (
    <div className="site-shell" ref={pageRef}>
      {!reduceMotion && <ParallaxBackground />}
      {!reduceMotion && <StarTrail />}
      {!reduceMotion && <ScrollProgress className="scroll-progress" />}
      <Header />
      <main>
        <section className="hero page-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero__copy">
            <Reveal className="eyebrow hero__eyebrow"><span className="status-dot" /> AVAILABLE TO CONNECT <span className="eyebrow__slash">/</span> SURAKARTA, INDONESIA</Reveal>
            <Reveal delay={0.08}><h1 id="hero-title">Building for<br />the web<span className="hero__comma">,</span><br /><em>with intention.</em></h1></Reveal>
            <Reveal delay={0.16} className="hero__intro">
              <p>I’m {DISPLAY_NAME}, a web developer creating clean, responsive experiences that make every interaction feel considered.</p>
            </Reveal>
            <Reveal delay={0.24} className="hero__actions">
              <a className="button button--primary" href="#work">Explore my work <ArrowDownRight size={18} strokeWidth={1.8} /></a>
              <a className="button button--text" href={`mailto:${EMAIL}`}>Let’s talk <ArrowUpRight size={17} strokeWidth={1.8} /></a>
            </Reveal>
          </div>
          <Reveal className="hero__visual" delay={0.2}><HeroArt /></Reveal>
          <div className="hero__bottom"><span>SCROLL TO DISCOVER</span><span>PORTFOLIO / 2026</span></div>
        </section>

        <section className="intro-band" aria-label="At a glance">
          <div className="page-wrap intro-band__inner">
            <div><span className="intro-band__number">0{PROJECTS.length}</span><span className="intro-band__label">Selected projects</span></div>
            <div><span className="intro-band__number">0{WORK_EXPERIENCE.length}</span><span className="intro-band__label">Experiences</span></div>
            <div className="intro-band__location"><MapPin size={21} strokeWidth={1.4} /><span>Based in<br />Surakarta, ID</span></div>
            <Asterisk className="intro-band__asterisk" size={44} strokeWidth={1.1} />
          </div>
        </section>

        <section className="section page-wrap" id="work" aria-labelledby="work-heading">
          <SectionHeading number="01 /" eyebrow="SELECTED WORK" title={<span id="work-heading">Work that speaks<br /><em>for itself.</em></span>} description="A selection of projects where ideas become useful, polished digital experiences." />
          <div className="project-grid">
            {featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-heading">
          <div className="page-wrap">
            <SectionHeading number="02 /" eyebrow="THE JOURNEY" title={<span id="experience-heading">Experience &amp;<br /><em>involvement.</em></span>} description="The programs, communities, and opportunities shaping how I work." />
            <div className="experience-list">
              {WORK_EXPERIENCE.map((job, index) => (
                <div key={job.id}>
                  <a className="experience-item" href={job.link.startsWith('http') ? job.link : `https://${job.link}`} target="_blank" rel="noreferrer">
                    <span className="experience-item__index">0{index + 1}</span>
                    <span className="experience-item__body"><strong>{job.title}</strong><span>{job.company}</span></span>
                    <span className="experience-item__dates">{job.start} — {job.end}</span>
                    <span className="experience-item__arrow"><ArrowUpRight size={22} strokeWidth={1.4} /></span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section page-wrap" id="contact" aria-labelledby="contact-heading">
          <div className="contact-card">
            <div className="contact-card__top"><span>03 / LET’S CONNECT</span><Asterisk size={24} strokeWidth={1.3} /></div>
            <div className="contact-card__main">
              <p>Have an idea in mind?</p>
              <h2 id="contact-heading">Let’s make it<br /><em>happen.</em></h2>
              <a href={`mailto:${EMAIL}`} className="contact-card__button" aria-label={`Email ${EMAIL}`}><ArrowUpRight size={36} strokeWidth={1.4} /></a>
            </div>
            <div className="contact-card__bottom"><a href={`mailto:${EMAIL}`}>{EMAIL} <ArrowRight size={17} /></a><span>OPEN TO CONVERSATIONS &amp; COLLABORATIONS</span></div>
          </div>
          <div className="social-row"><span>FIND ME ELSEWHERE</span><div>{SOCIAL_LINKS.map((social) => <a key={social.label} href={social.link} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={14} /></a>)}</div></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
