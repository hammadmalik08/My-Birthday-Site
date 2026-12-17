import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import MusicControl from './MusicControl'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Memories', href: '#memories' },
  { label: 'Celebration', href: '#finale' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    // let the drawer close before jumping
    window.setTimeout(() => {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }, open ? 120 : 0)
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a
          className="nav__brand"
          href="#home"
          aria-label="Hammad Malik - home"
          onClick={(e) => {
            e.preventDefault()
            go('#home')
          }}
        >
          <span className="nav__monogram" aria-hidden="true">HM</span>
          <span className="nav__brand-name">Hammad Malik</span>
        </a>

        <nav className="nav__desktop" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              className="nav__link"
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <MusicControl />
          <button
            className={`nav__toggle ${open ? 'is-open' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="nav__backdrop"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              className="nav__drawer"
              aria-label="Mobile"
              initial={reduced ? { opacity: 1 } : { x: '100%' }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reduced ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="nav__drawer-inner">
                <p className="nav__drawer-label">Menu</p>
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    className="nav__drawer-link"
                    href={l.href}
                    initial={reduced ? false : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduced ? 0 : 0.05 + i * 0.04, duration: 0.3 }}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                  >
                    <span className="nav__drawer-num">0{i + 1}</span>
                    <span className="nav__drawer-text">{l.label}</span>
                  </motion.a>
                ))}
                <div className="nav__drawer-note">
                  <span className="nav__drawer-note-line" aria-hidden="true" />
                  <p>A celebration for Hammad</p>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
