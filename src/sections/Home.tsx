import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Confetti, { type ConfettiHandle } from '../components/Confetti'

type Props = {
  ready: boolean
  reduced: boolean
}

export default function Home({ ready, reduced }: Props) {
  const confettiRef = useRef<ConfettiHandle>(null)
  const [celebrated, setCelebrated] = useState(false)
  const [greetingPhase, setGreetingPhase] = useState<'waiting' | 'wave' | 'idle'>('waiting')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  useEffect(() => () => clearTimers(), [])

  // Greeting sequence: plays on load for ~2.5s, then idle
  useEffect(() => {
    if (!ready) return
    clearTimers()
    if (reduced) {
      setGreetingPhase('idle')
      return
    }
    setGreetingPhase('wave')
    timers.current.push(window.setTimeout(() => setGreetingPhase('idle'), 2600))
    // small celebration confetti on reveal
    timers.current.push(window.setTimeout(() => confettiRef.current?.burst(55, 35), 450))
  }, [ready, reduced])

  const celebrate = () => {
    setCelebrated(true)
    confettiRef.current?.burst(62, 40)
    timers.current.push(window.setTimeout(() => confettiRef.current?.burst(40, 30), 180))
    timers.current.push(window.setTimeout(() => confettiRef.current?.burst(75, 32), 360))
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  const onStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: px * 10, y: py * -10 })
  }
  const onStageLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <section className="home section" id="home" aria-label="Birthday celebration home">
      <Confetti ref={confettiRef} reduced={reduced} />
      <div className="home__ambient" aria-hidden="true">
        <span className="home__glow home__glow--a" />
        <span className="home__glow home__glow--b" />
        <span className="home__glow home__glow--c" />
      </div>

      {/* Decorative elements */}
      <div className="home__decor" aria-hidden="true">
        <span className="home__grain" />
        <span className="home__orb home__orb--1" />
        <span className="home__orb home__orb--2" />
        <span className="deco-balloon deco-balloon--1">
          <Balloon color="#e6395b" />
        </span>
        <span className="deco-balloon deco-balloon--2">
          <Balloon color="#f48fb1" />
        </span>
        <span className="deco-balloon deco-balloon--3">
          <Balloon color="#e8c99b" />
        </span>
        <span className="deco-star deco-star--1"><Star /></span>
        <span className="deco-star deco-star--2"><Star /></span>
        <span className="deco-star deco-star--3"><Star /></span>
        <span className="deco-star deco-star--4"><Star /></span>
        <span className="deco-heart deco-heart--1"><Heart /></span>
        <span className="deco-heart deco-heart--2"><Heart /></span>
        <span className="deco-ribbon deco-ribbon--tl" />
        <span className="deco-ribbon deco-ribbon--br" />
        <span className="deco-bokeh deco-bokeh--1" />
        <span className="deco-bokeh deco-bokeh--2" />
        <span className="deco-bokeh deco-bokeh--3" />
        <span className="deco-bokeh deco-bokeh--4" />
        <span className="deco-sparkle-dot deco-sparkle-dot--1" />
        <span className="deco-sparkle-dot deco-sparkle-dot--2" />
        <span className="deco-sparkle-dot deco-sparkle-dot--3" />
        <span className="deco-sparkle-dot deco-sparkle-dot--4" />
        <span className="deco-sparkle-dot deco-sparkle-dot--5" />
        <div className="home__garland">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={`home__bulb home__bulb--${(i % 4) + 1}`} style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </div>
      </div>

      <div className="home__inner container">
        <div className="home__copy">
          <motion.p
            className="home__eyebrow"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="home__eyebrow-line" />
            <span>A day worth celebrating</span>
          </motion.p>

          <motion.h1
            className="home__title"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="home__title-top">Happy Birthday,</span>
            <span className="home__title-name">Hammad Malik!</span>
          </motion.h1>

          <motion.p
            className="home__message"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            Another year, another chapter, and countless memories waiting to be made.
          </motion.p>

          <motion.div
            className="home__actions"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.48 }}
          >
            <button className="btn btn--primary" onClick={() => scrollTo('about')}>
              <span>Explore the Celebration</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="btn btn--outline" onClick={() => scrollTo('memories')}>
              <span>View Memories</span>
            </button>
          </motion.div>

          <motion.div
            className="home__meta"
            initial={reduced ? false : { opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="home__meta-item">
              <span className="home__meta-num">19</span>
              <span className="home__meta-label">beautiful years</span>
            </div>
            <span className="home__meta-divider" aria-hidden="true" />
            <div className="home__meta-item">
              <span className="home__meta-num">28·12</span>
              <span className="home__meta-label">a day to remember</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="home__stage"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={onStageMove}
          onMouseLeave={onStageLeave}
        >
          <div className={`hero-card ${greetingPhase === 'wave' ? 'is-greeting' : ''} ${greetingPhase === 'idle' ? 'is-idle' : ''}`}>
            <div className="hero-card__glow" aria-hidden="true" />
            <div
              className="hero-card__frame"
              style={reduced ? undefined : { transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`, transition: tilt.x === 0 && tilt.y === 0 ? 'transform 500ms ease' : 'transform 120ms linear' }}
            >
              <div className="hero-card__sheen" aria-hidden="true" />
              <div className="hero-card__ribbon hero-card__ribbon--tl" aria-hidden="true">
                <span />
              </div>
              <div className="hero-card__photo-wrap">
                <img
                  src={`${import.meta.env.BASE_URL}assets/images/memory-1.jpg`}
                  alt="Hammad Malik smiling warmly"
                  className="hero-card__photo"
                  width="640"
                  height="800"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero-card__photo-overlay" aria-hidden="true" />
                <div className="hero-card__greeting" aria-hidden="true">
                  <span className="hero-card__greeting-bubble">
                    <span className="hero-card__greeting-hand">👋</span>
                    <span className="hero-card__greeting-text">Hey there!</span>
                  </span>
                </div>
                <div className="hero-card__nameplate">
                  <span className="hero-card__nameplate-label">The birthday star</span>
                  <span className="hero-card__nameplate-name">Hammad Malik</span>
                </div>
              </div>

              <div className={`celebration-badge ${celebrated ? 'is-pop' : ''}`} aria-hidden="true">
                <span className="celebration-badge__ring" />
                <span className="celebration-badge__inner">
                  <span className="celebration-badge__top">Chapter</span>
                  <span className="celebration-badge__num">19</span>
                  <span className="celebration-badge__sub">Just getting started</span>
                </span>
              </div>

              <div className="hero-card__sparkle hero-card__sparkle--1" aria-hidden="true" />
              <div className="hero-card__sparkle hero-card__sparkle--2" aria-hidden="true" />
            </div>

            <div className="hero-card__actions">
              <button
                type="button"
                className="btn btn--primary btn--small cake-btn"
                onClick={celebrate}
                aria-label="Celebrate this moment"
              >
                {celebrated ? 'Celebrated!' : 'Celebrate the moment'}
              </button>
              <p className="hero-card__hint" aria-live="polite">
                {celebrated ? 'Make a wish - this moment is yours.' : 'A little sparkle for the birthday star.'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a className="home__scroll" href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }} aria-label="Scroll to About section">
        <span className="home__scroll-line" aria-hidden="true" />
        <span className="home__scroll-text">Scroll</span>
      </a>
</section>
  )
}

function Balloon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 64 90" width="64" height="90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`bg-${color.replace('#','')}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="34" rx="26" ry="32" fill={`url(#bg-${color.replace('#','')})`} />
      <ellipse cx="32" cy="34" rx="26" ry="32" fill={color} fillOpacity="0.75" />
      <ellipse cx="24" cy="24" rx="6" ry="8" fill="#fff" fillOpacity="0.35" />
      <path d="M28 66 L32 72 L36 66" fill={color} fillOpacity="0.9" />
      <path d="M32 72 C32 78 28 80 30 88" stroke="rgba(255,246,248,0.5)" strokeWidth="1" />
    </svg>
  )
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.57 6.1 20.68l1.13-6.58L2.45 9.44l6.6-.96L12 2.5z" />
    </svg>
  )
}

function Heart() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}
