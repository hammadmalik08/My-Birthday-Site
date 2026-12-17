import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { memories } from '../data/memories'

type Props = { reduced: boolean }

export default function Memories({ reduced }: Props) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [touchStart, setTouchStart] = useState<number | null>(null)

  const total = memories.length
  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + total) % total)
  }, [total])

  const openLightbox = (i: number) => setLightbox(i)
  const closeLightbox = () => setLightbox(null)
  const lbGo = useCallback((dir: number) => {
    setLightbox((i) => (i === null ? 0 : (i + dir + total) % total))
  }, [total])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') lbGo(1)
      if (e.key === 'ArrowLeft') lbGo(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, lbGo])

  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX)
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    const delta = e.changedTouches[0].clientX - touchStart
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1)
    setTouchStart(null)
  }

  const active = memories[index]

  return (
    <section className="memories section" id="memories" aria-labelledby="memories-heading">
      <div className="memories__decor" aria-hidden="true">
        <span className="memories__glow" />
        <span className="memories__glow memories__glow--b" />
        <span className="memories__string" />
        <span className="memories__frame memories__frame--tl" />
        <span className="memories__frame memories__frame--br" />
        <div className="memories__confetti">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`memories__confetti-piece memories__confetti-piece--${(i % 4) + 1}`} style={{ left: `${(i * 8.5) % 100}%`, animationDelay: `${i * 0.6}s`, animationDuration: `${8 + (i % 4)}s` }} />
          ))}
        </div>
        <div className="bg-floaters">
          <span className="bg-floater bg-floater--heart" style={{ left: '6%', top: '14%', animationDelay: '0.4s', animationDuration: '12s' }}><HeartIcon /></span>
          <span className="bg-floater bg-floater--star" style={{ left: '90%', top: '20%', animationDelay: '1.6s', animationDuration: '11s' }}><StarIcon /></span>
          <span className="bg-floater bg-floater--heart" style={{ left: '84%', top: '78%', animationDelay: '2.8s', animationDuration: '13s' }}><HeartIcon /></span>
          <span className="bg-floater bg-floater--star" style={{ left: '18%', top: '86%', animationDelay: '1.1s', animationDuration: '10s' }}><StarIcon /></span>
          <span className="bg-floater bg-floater--dot" style={{ left: '12%', top: '70%', animationDelay: '1s' }} />
          <span className="bg-floater bg-floater--dot" style={{ left: '48%', top: '8%', animationDelay: '2.2s' }} />
          <span className="bg-floater bg-floater--dot" style={{ left: '72%', top: '42%', animationDelay: '3.5s' }} />
          <span className="bg-floater bg-floater--dot" style={{ left: '30%', top: '32%', animationDelay: '2.8s' }} />
        </div>
      </div>
      <div className="container">
        <motion.div
          className="memories__head"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="section-label">Memories</p>
            <h2 className="section-heading" id="memories-heading">
              Moments that <span className="memories__accent">matter</span>
            </h2>
            <p className="section-intro">
              A small collection of snapshots - the kind of moments that make a story worth telling.
            </p>
          </div>
          <div className="memories__controls">
            <button type="button" className="gallery-btn" onClick={() => go(-1)} aria-label="Previous photo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="memories__counter" aria-live="polite">
              <span className="memories__counter-now">{String(index + 1).padStart(2, '0')}</span>
              <span className="memories__counter-sep">/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </span>
            <button type="button" className="gallery-btn" onClick={() => go(1)} aria-label="Next photo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </motion.div>

        <div className="memories__layout">
          <motion.div
            className="memories__featured"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <button
              type="button"
              className="polaroid polaroid--featured"
              onClick={() => openLightbox(index)}
              aria-label={`Open photo: ${active.caption}`}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className="polaroid__tape polaroid__tape--tl" aria-hidden="true" />
              <div className="polaroid__tape polaroid__tape--br" aria-hidden="true" />
              <div className="polaroid__photo-wrap">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.src}
                    src={active.src}
                    alt={active.alt}
                    className="polaroid__photo"
                    loading="eager"
                    decoding="async"
                    width="900"
                    height="1100"
                    initial={reduced ? false : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  />
                </AnimatePresence>
                <div className="polaroid__zoom" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5M11 8v6M8 11h6" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="polaroid__caption">
                <span className="polaroid__caption-text">{active.caption}</span>
                <span className="polaroid__caption-tag">Memory {String(index + 1).padStart(2, '0')}</span>
              </div>
            </button>
          </motion.div>

          <div className="memories__thumbs">
            {memories.map((m, i) => (
              <motion.button
                type="button"
                key={m.src}
                className={`polaroid polaroid--thumb ${i === index ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}: ${m.caption}`}
                aria-pressed={i === index}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.06 }}
              >
                <div className="polaroid__photo-wrap">
                  <img
                    src={m.src}
                    alt={m.alt}
                    className="polaroid__photo"
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="500"
                  />
                </div>
                <div className="polaroid__caption">
                  <span className="polaroid__caption-text">{m.caption}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <p className="memories__hint">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          <span>Tap a photo to view it full size. Use arrows or swipe to browse.</span>
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <button className="lightbox__backdrop" aria-label="Close photo viewer" onClick={closeLightbox} />
            <div className="lightbox__chrome">
              <div className="lightbox__topbar">
                <span className="lightbox__counter">
                  {String(lightbox + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button type="button" className="lightbox__close" onClick={closeLightbox} aria-label="Close (Escape)">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="lightbox__stage">
                <button type="button" className="gallery-btn gallery-btn--light lightbox__nav lightbox__nav--prev" onClick={() => lbGo(-1)} aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <figure className="lightbox__figure">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={memories[lightbox].src}
                      src={memories[lightbox].src}
                      alt={memories[lightbox].alt}
                      className="lightbox__img"
                      initial={reduced ? false : { opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduced ? { opacity: 1 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.28 }}
                    />
                  </AnimatePresence>
                  <figcaption className="lightbox__caption">{memories[lightbox].caption}</figcaption>
                </figure>
                <button type="button" className="gallery-btn gallery-btn--light lightbox__nav lightbox__nav--next" onClick={() => lbGo(1)} aria-label="Next photo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function HeartIcon() {
  return (
    <svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor' aria-hidden='true'>
      <path d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' />
    </svg>
  )
}
function StarIcon() {
  return (
    <svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor' aria-hidden='true'>
      <path d='M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.57 6.1 20.68l1.13-6.58L2.45 9.44l6.6-.96L12 2.5z' />
    </svg>
  )
}

