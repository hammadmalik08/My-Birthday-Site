import { motion } from 'framer-motion'
import { aboutText, milestones } from '../data/journey'

type Props = { reduced: boolean }

export default function About({ reduced }: Props) {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="about__decor" aria-hidden="true">
        <span className="about__blob about__blob--1" />
        <span className="about__blob about__blob--2" />
        <span className="about__ring" />
        <span className="about__ribbon about__ribbon--1" />
        <span className="about__ribbon about__ribbon--2" />
        <span className="about__spark about__spark--1" />
        <span className="about__spark about__spark--2" />
        <span className="about__spark about__spark--3" />
        <span className="about__spark about__spark--4" />
        <div className="about__petals">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={`about__petal about__petal--${(i % 3) + 1}`} style={{ left: `${6 + i * 9}%`, animationDelay: `${i * 0.9}s`, animationDuration: `${10 + (i % 4) * 2}s` }} />
          ))}
        </div>
        <div className="bg-floaters">
          <span className="bg-floater bg-floater--heart" style={{ left: '8%', top: '18%', animationDelay: '0s', animationDuration: '11s' }}><HeartIcon /></span>
          <span className="bg-floater bg-floater--star" style={{ left: '86%', top: '16%', animationDelay: '1.2s', animationDuration: '13s' }}><StarIcon /></span>
          <span className="bg-floater bg-floater--heart" style={{ left: '78%', top: '72%', animationDelay: '2.4s', animationDuration: '12s' }}><HeartIcon /></span>
          <span className="bg-floater bg-floater--star" style={{ left: '14%', top: '78%', animationDelay: '0.8s', animationDuration: '10s' }}><StarIcon /></span>
          <span className="bg-floater bg-floater--dot" style={{ left: '52%', top: '10%', animationDelay: '1.8s' }} />
          <span className="bg-floater bg-floater--dot" style={{ left: '92%', top: '48%', animationDelay: '3.2s' }} />
          <span className="bg-floater bg-floater--dot" style={{ left: '4%', top: '52%', animationDelay: '2.1s' }} />
        </div>
      </div>

      <div className="container">
        <div className="about__grid">
          <motion.div
            className="about__intro"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">About</p>
            <h2 className="section-heading" id="about-heading">
              A little about <span className="about__name-accent">Hammad</span>
            </h2>
            <p className="section-intro about__lead">{aboutText.intro}</p>
            <p className="about__note">{aboutText.note}</p>

            <div className="about__highlights">
              <div className="about__highlight">
                <span className="about__highlight-num">19</span>
                <span className="about__highlight-label">Years of life</span>
              </div>
              <div className="about__highlight">
                <span className="about__highlight-num">28/12</span>
                <span className="about__highlight-label">Special day</span>
              </div>
              <div className="about__highlight">
                <span className="about__highlight-num">∞</span>
                <span className="about__highlight-label">Good memories</span>
              </div>
            </div>

            <div className="about__signature" aria-hidden="true">
              <svg viewBox="0 0 120 40" width="120" height="40" fill="none">
                <path d="M5 28 C 20 10, 35 10, 45 22 S 70 35, 85 18 C 95 8, 110 12, 115 20" stroke="var(--cherry)" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M75 30 C 85 28, 100 28, 112 26" stroke="var(--rose)" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <span className="about__signature-text">With love, on your day</span>
            </div>

            <div className="about__photo-card">
              <div className="about__photo-frame">
                <span className="about__photo-tape about__photo-tape--tl" aria-hidden="true" />
                <span className="about__photo-tape about__photo-tape--br" aria-hidden="true" />
                <span className="about__photo-corner about__photo-corner--tr" aria-hidden="true" />
                <span className="about__photo-corner about__photo-corner--bl" aria-hidden="true" />
                <div className="about__photo-shine" aria-hidden="true" />
                <img
                  src={`${import.meta.env.BASE_URL}assets/images/memory-2.jpg`}
                  alt="Portrait of Hammad Malik"
                  className="about__photo"
                  loading="lazy"
                  width="600"
                  height="750"
                  decoding="async"
                />
                <div className="about__photo-badge" aria-hidden="true">
                  <span className="about__photo-badge-num">19</span>
                  <span className="about__photo-badge-txt">years</span>
                </div>
              </div>
              <div className="about__photo-tag">
                <span className="about__photo-tag-dot" aria-hidden="true" />
                <span>The one weâ€™re celebrating</span>
              </div>
            </div>
          </motion.div>

          <div className="about__journey">
            <motion.div
              className="about__journey-head"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="about__journey-label">
                <span className="about__journey-label-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M3 12h4l3 8 4-16 3 8h4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                My Journey
              </p>
              <p className="about__journey-sub">A few chapters that make the story.</p>
            </motion.div>

            <div className="timeline">
              {milestones.map((m, i) => (
                <motion.article
                  className="timeline__item"
                  key={m.title}
                  initial={reduced ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: reduced ? 0 : i * 0.08 }}
                >
                  <div className="timeline__marker" aria-hidden="true">
                    <span className="timeline__dot" />
                    {i < milestones.length - 1 && <span className="timeline__line" />}
                  </div>
                  <motion.div className="timeline__card" whileHover={reduced ? undefined : { y: -4, x: 2 }}>
                    <span className="timeline__card-num" aria-hidden="true">0{i + 1}</span>
                    <p className="timeline__label">{m.label}</p>
                    <h3 className="timeline__title">{m.title}</h3>
                    <p className="timeline__desc">{m.description}</p>
                  </motion.div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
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

