import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { addWish, clearWishes, loadWishes, removeWish, WISH_LIMITS, type Wish } from '../utils/localWishes'

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(iso))
  } catch {
    return ''
  }
}

export default function BirthdayWishes() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState<Wish[]>(() => loadWishes())
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})
  const [status, setStatus] = useState<'idle' | 'saved'>('idle')

  const count = useMemo(() => wishes.length, [wishes])

  const validate = () => {
    const next: { name?: string; message?: string } = {}
    const n = name.trim()
    const m = message.trim()
    if (!n) next.name = 'Please enter your name.'
    else if (n.length > WISH_LIMITS.MAX_NAME) next.name = `Name must be under ${WISH_LIMITS.MAX_NAME} characters.`
    if (!m) next.message = 'Please write a short wish.'
    else if (m.length < 6) next.message = 'Your message is a bit too short — add a few more words.'
    else if (m.length > WISH_LIMITS.MAX_MESSAGE) next.message = `Message must be under ${WISH_LIMITS.MAX_MESSAGE} characters.`
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('idle')
    if (!validate()) return
    addWish(name, message)
    setWishes(loadWishes())
    setName('')
    setMessage('')
    setErrors({})
    setStatus('saved')
    window.setTimeout(() => setStatus('idle'), 3500)
  }

  const onRemove = (id: string) => {
    setWishes(removeWish(id))
  }

  const onClear = () => {
    const ok = window.confirm('Clear all wishes saved in this browser? This cannot be undone.')
    if (!ok) return
    clearWishes()
    setWishes([])
  }

  return (
    <section className="wishes section" id="wishes" aria-labelledby="wishes-heading">
      <div className="wishes__decor" aria-hidden="true">
        <span className="wishes__glow wishes__glow--1" />
        <span className="wishes__glow wishes__glow--2" />
      </div>
      <div className="container">
        <div className="wishes__head">
          <div>
            <p className="section-label section-label--light">Birthday Wishes</p>
            <h2 className="section-heading section-heading--light" id="wishes-heading">
              Leave a little <span className="wishes__accent">love</span>
            </h2>
            <p className="section-intro section-intro--light">
              Write a message for Hammad. It’s a small way to make the day feel even more special.
            </p>
          </div>
        </div>

        <div className="wishes__grid">
          <motion.div
            className="wish-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="wish-form-card__top">
              <span className="wish-form-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M21 8V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1l9 6 9-6Z" />
                  <path d="M3 8l9 6 9-6v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
                </svg>
              </span>
              <div>
                <h3 className="wish-form-card__title">Write a wish</h3>
                <p className="wish-form-card__sub">Your message will be saved in this browser.</p>
              </div>
            </div>

            <form className="wish-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="wish-name">Your name</label>
                <input
                  id="wish-name"
                  className={`field__input ${errors.name ? 'is-error' : ''}`}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. A friend"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={WISH_LIMITS.MAX_NAME}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'wish-name-err' : undefined}
                />
                <div className="field__meta">
                  {errors.name ? <span className="field__error" id="wish-name-err" role="alert">{errors.name}</span> : <span />}
                  <span className="field__count">{name.length}/{WISH_LIMITS.MAX_NAME}</span>
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="wish-message">Your message</label>
                <textarea
                  id="wish-message"
                  className={`field__input field__input--area ${errors.message ? 'is-error' : ''}`}
                  name="message"
                  placeholder="Write a warm birthday wish..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={WISH_LIMITS.MAX_MESSAGE}
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'wish-message-err' : undefined}
                />
                <div className="field__meta">
                  {errors.message ? <span className="field__error" id="wish-message-err" role="alert">{errors.message}</span> : <span />}
                  <span className="field__count">{message.length}/{WISH_LIMITS.MAX_MESSAGE}</span>
                </div>
              </div>

              <button type="submit" className="btn btn--primary wish-form__submit">
                <span>Send wish</span>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="wish-form__status" aria-live="polite">
                {status === 'saved' && (
                  <p className="wish-form__success">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Your wish was saved in this browser.</span>
                  </p>
                )}
              </div>

              <p className="wish-form__disclosure">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{flexShrink:0, marginTop:2}}>
                  <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" strokeLinecap="round" />
                </svg>
                <span>
                  <strong>Local demo only:</strong> wishes are stored in this browser’s local storage on this device. They are not uploaded, not shared with other visitors, and not centrally moderated.
                </span>
              </p>
            </form>
          </motion.div>

          <motion.div
            className="wish-list"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="wish-list__head">
              <div>
                <h3 className="wish-list__title">Wishes on this device</h3>
                <p className="wish-list__sub">{count === 0 ? 'No wishes yet — be the first.' : `${count} ${count === 1 ? 'wish' : 'wishes'} saved here.`}</p>
              </div>
              {count > 0 && (
                <button type="button" className="btn btn--ghost btn--small wish-list__clear" onClick={onClear}>
                  Clear all
                </button>
              )}
            </div>

            <div className="wish-list__items" aria-live="polite">
              <AnimatePresence initial={false}>
                {wishes.length === 0 ? (
                  <div className="wish-empty" key="empty">
                    <div className="wish-empty__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                      </svg>
                    </div>
                    <p className="wish-empty__title">No wishes here yet</p>
                    <p className="wish-empty__text">Write something kind — it will appear here on this device.</p>
                  </div>
                ) : (
                  wishes.map((w) => (
                    <motion.article
                      key={w.id}
                      className="wish-card"
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="wish-card__top">
                        <div className="wish-card__avatar" aria-hidden="true">
                          {w.name.trim().charAt(0).toUpperCase() || '♥'}
                        </div>
                        <div className="wish-card__meta">
                          <p className="wish-card__name">{w.name}</p>
                          <p className="wish-card__date">{formatDate(w.createdAt)}</p>
                        </div>
                        <button
                          type="button"
                          className="wish-card__remove"
                          onClick={() => onRemove(w.id)}
                          aria-label={`Remove wish from ${w.name}`}
                          title="Remove"
                        >
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                      <p className="wish-card__message">{w.message}</p>
                    </motion.article>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
