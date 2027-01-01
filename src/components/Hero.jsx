import { useState, useEffect } from 'react';
import { HERO_SLIDES, WHATSAPP_NUMBER } from '../data/collections';

export default function Hero({ isPageLoading }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section className={`hero${isPageLoading ? '' : ' hero-loaded'}`}>
      <div className="hero-ambient" aria-hidden="true"></div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge-row hero-intro-item">
            <span className="hero-pill">EST. 2015 • MORATUWA</span>
            <span className="hero-pill rose">11-YEAR ANNIVERSARY SALE</span>
          </div>

          <h1 className="hero-title hero-intro-item">
            <span className="title-line">YOUR</span>
            <span className="title-line">DREAM DRESS</span>
            <span className="title-line accent-rose italic-display">Awaits.</span>
          </h1>

          <div className="ornament-divider hero-intro-item" aria-hidden="true">
            <span className="line"></span>
            <span className="fleur">✦</span>
            <span className="line"></span>
          </div>

          <p className="hero-subtitle hero-intro-item">
            <span className="hero-subtitle-lead">
              Every stitch tells a story, every detail creates a dream.
            </span>
            <span className="hero-subtitle-support">
              Custom-designed bridal gowns, sarees, and couture crafted with love in Sri Lanka.
            </span>
          </p>

          <div className="hero-cta-group hero-intro-item">
            <a href="#collections" className="btn-primary">
              <span>EXPLORE COLLECTIONS</span>
              <span className="arrow">→</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Lily's Bridals, I would like to book a private bridal fitting.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              BOOK PRIVATE FITTING
            </a>
          </div>

          <div className="hero-pillars hero-intro-item">
            <div className="pillar">
              <strong>421+ 5-STAR</strong>
              <span>Verified Google Reviews</span>
            </div>
            <div className="pillar">
              <strong>115K+ BRIDES</strong>
              <span>Facebook &amp; IG Community</span>
            </div>
            <div className="pillar">
              <strong>CUSTOM FIT</strong>
              <span>Tailored in Moratuwa</span>
            </div>
          </div>
        </div>

        <div className="hero-showcase">
          <div className="hero-arch-frame" aria-label="Featured Bridal Gowns Slideshow">
            {HERO_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`hero-img ${idx === current ? 'active' : ''}`}
                loading={idx === current ? 'eager' : 'lazy'}
                fetchPriority={idx === current ? 'high' : 'low'}
                decoding="async"
              />
            ))}
            <div className="arch-vignette"></div>
          </div>

          <div className="hero-look-card">
            <div className="look-meta">
              <span className="look-label">
                FEATURED LOOK <strong>{`0${current + 1} / 0${HERO_SLIDES.length}`}</strong>
              </span>
              <h3>{activeSlide.title}</h3>
              <p>{activeSlide.subtitle}</p>
            </div>
            <div className="look-controls">
              <button
                type="button"
                className="look-arrow"
                aria-label="Previous look"
                onClick={() => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              >
                ←
              </button>
              <button
                type="button"
                className="look-arrow"
                aria-label="Next look"
                onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
              >
                →
              </button>
            </div>
            <div className="look-progress-track">
              <div key={current} className="look-progress-bar running"></div>
            </div>
          </div>

          <div className="hero-seal" aria-hidden="true">
            <img src="assets/lilys-bridals-nav.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
