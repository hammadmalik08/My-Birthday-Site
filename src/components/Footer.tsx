export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__monogram" aria-hidden="true">HM</span>
            <div>
              <p className="footer__name">Hammad Malik</p>
              <p className="footer__tag">A birthday celebration, made with heart.</p>
            </div>
          </div>
          <p className="footer__note">
            28 December 2006 - a beautiful day to celebrate a beautiful soul.
          </p>
        </div>
        <div className="footer__bottom">
          <p>Made with love for Hammad's 19th Birthday</p>
          <button
            type="button"
            className="footer__top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
