export default function EditorialBanner() {
  return (
    <>
      <section className="editorial-banner">
        <div className="editorial-media">
          <img
            src="587118316_1287480116757694_1083398577399119129_n.jpg"
            alt="Bride in cathedral-length veil and custom gown by Lily's Bridals"
            loading="lazy"
            decoding="async"
          />
          <div className="editorial-gradient"></div>
        </div>
        <div className="container editorial-container">
          <div className="editorial-sakura-rain" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <span className="sakura-petal" key={index} />
            ))}
          </div>
          <div className="editorial-content">
            <h2 className="editorial-title">
              THE ONE
              <br />
              YOU'VE ALWAYS
              <br />
              <span className="accent-rose">IMAGINED.</span>
            </h2>
            <div className="ornament-divider" aria-hidden="true">
              <span className="line"></span>
              <span className="fleur">✦</span>
              <span className="line"></span>
            </div>
            <p className="editorial-copy">
              Feel beautiful, confident, and comfortable on your special day with a bridal gown designed perfectly for you — without compromising on comfort.
            </p>
            <a href="#visit" className="btn-primary">
              <span>BOOK A PRIVATE APPOINTMENT</span>
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <a href="https://share.google/oWZfPI89hvf2M3LLu" target="_blank" rel="noopener noreferrer" className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <div>
              <strong>421+ 5-STAR REVIEWS</strong>
              <span>Verified Google rating</span>
            </div>
          </a>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M3 7h18v10H3z" />
              <path d="M7 7V4h10v3" />
              <circle cx="12" cy="12" r="2" />
            </svg>
            <div>
              <strong>EXPERT CRAFTSMANSHIP</strong>
              <span>Care in every stitch</span>
            </div>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20 12v10H4V12" />
              <path d="M2 7h20v5H2z" />
              <path d="M12 22V7" />
            </svg>
            <div>
              <strong>BESPOKE ALTERATIONS</strong>
              <span>Perfect fit guaranteed</span>
            </div>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 21a9 9 0 1 0-9-9" />
              <path d="M12 7v5l3 3" />
            </svg>
            <div>
              <strong>PERSONAL STYLIST</strong>
              <span>Here to help you shine</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
