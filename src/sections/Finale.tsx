import { motion } from 'framer-motion'

type Props = { reduced: boolean }

export default function Finale({ reduced }: Props) {
  return (
    <section className="finale section" id="finale" aria-labelledby="finale-heading">
      <div className="finale__bg" aria-hidden="true">
        <span className="finale__glow finale__glow--a" />
        <span className="finale__glow finale__glow--b" />
        <span className="finale__glow finale__glow--c" />
        <span className="finale__ring finale__ring--a" />
        <span className="finale__ring finale__ring--b" />
        <div className="finale__fireworks">
          <span className="finale__firework finale__firework--a" />
          <span className="finale__firework finale__firework--b" />
          <span className="finale__firework finale__firework--c" />
        </div>
        <div className="finale__particles">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className={`finale__particle finale__particle--${(i % 6) + 1}`}
              style={{
                left: `${(i * 37 + 7) % 100}%`,
                top: `${(i * 29 + 11) % 100}%`,
                animationDelay: `${(i % 9) * 0.7}s`,
                animationDuration: `${9 + (i % 5) * 2}s`,
              }}
            />
          ))}
        </div>
        <div className="finale__floaters">
          <span className="finale__floater finale__floater--heart finale__floater--1"><Heart /></span>
          <span className="finale__floater finale__floater--heart finale__floater--2"><Heart /></span>
          <span className="finale__floater finale__floater--star finale__floater--3"><Star /></span>
          <span className="finale__floater finale__floater--star finale__floater--4"><Star /></span>
          <span className="finale__floater finale__floater--spark finale__floater--5" />
          <span className="finale__floater finale__floater--spark finale__floater--6" />
        </div>
      </div>

      <div className="container finale__inner">
        <motion.p
          className="finale__eyebrow"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="finale__eyebrow-line" />
          <span>A special day for a special one</span>
          <span className="finale__eyebrow-line" />
        </motion.p>

        <motion.p
          className="finale__script"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          Happy
        </motion.p>

        <motion.h2
          className="finale__title"
          id="finale-heading"
          initial={reduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="finale__age">19th</span>
          <span className="finale__birthday">Birthday</span>
        </motion.h2>

        <motion.p
          className="finale__name"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Hammad
        </motion.p>

        <motion.div
          className="finale__date-wrap"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <span className="finale__date-line" aria-hidden="true" />
          <p className="finale__date">
            <span className="finale__date-label">Born to shine</span>
            <span className="finale__date-value">28 . 12 . 2006</span>
          </p>
          <span className="finale__date-line" aria-hidden="true" />
        </motion.div>

        <motion.p
          className="finale__wish"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.42 }}
        >
          May this year bring you closer to every dream, every smile, and every beautiful thing you deserve.
        </motion.p>

        <motion.div
          className="finale__signature"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          aria-hidden="true"
        >
          <span className="finale__signature-mark">HM</span>
        </motion.div>
      </div>
    </section>
  )
}

function Heart() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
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
