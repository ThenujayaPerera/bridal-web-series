import { useState, useEffect } from 'react';
import { SHOP_SLIDES } from '../data/collections';

export default function StorySlideshow() {
  const [indices, setIndices] = useState({ main: 0, left: 1, right: 2, next: 3, tick: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndices((prev) => ({
        main: prev.right,
        left: prev.main,
        right: prev.next,
        next: (prev.next + 1) % SHOP_SLIDES.length,
        tick: prev.tick + 1
      }));
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const mainSlide = SHOP_SLIDES[indices.main];
  const leftSlide = SHOP_SLIDES[indices.left];
  const rightSlide = SHOP_SLIDES[indices.right];
  const hasRotated = indices.tick > 0;

  return (
    <section className="section story-section" id="story">
      <div className="container story-grid">
        <div
          className="story-gallery"
          id="storyGallery"
          aria-label="Lily's Bridals Boutique Slideshow"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div key={`main-${indices.tick}`} className={`story-main-photo story-slot ${hasRotated ? 'anim-up-in' : ''}`}>
            <img src={mainSlide.src} alt={mainSlide.alt} loading="lazy" decoding="async" />
            <span className="photo-caption">{mainSlide.caption}</span>
          </div>
          <div className="story-sub-photos">
            <div key={`left-${indices.tick}`} className={`story-sub-slot story-slot ${hasRotated ? 'anim-left-in' : ''}`}>
              <img src={leftSlide.src} alt={leftSlide.alt} loading="lazy" decoding="async" />
              <span className="sub-caption">{leftSlide.caption}</span>
            </div>
            <div key={`right-${indices.tick}`} className={`story-sub-slot story-slot ${hasRotated ? 'anim-right-in' : ''}`}>
              <img src={rightSlide.src} alt={rightSlide.alt} loading="lazy" decoding="async" />
              <span className="sub-caption">{rightSlide.caption}</span>
            </div>
          </div>
        </div>

        <div className="story-content">
          <p className="eyebrow">MADE IN SRI LANKA • EST. 2015</p>
          <h2 className="section-title left">ELEVEN YEARS OF BRIDAL PERFECTION</h2>
          <p className="story-lead">
            “Every bride deserves her dream look — crafted with passion, dedication, and an uncompromising eye for detail.”
          </p>
          <p className="story-body">
            Founded in 2015 by Creative Director <strong>Ms. Tharika Weerawardena</strong>, Lily’s Bridals has grown from a cherished Moratuwa atelier into one of Sri Lanka’s most beloved bridal houses. Whether you envision a timeless Western lace ballgown, a regal Kandyan drape, or a bespoke bridesmaid ensemble, every fitting at our Katubedda boutique is a promise of perfection.
          </p>

          <div className="anniversary-callout">
            <span className="callout-badge">SPECIAL MILESTONE</span>
            <h3>After 11 Years — Our First-Ever Sale</h3>
            <p>
              Celebrate over a decade of love and craftsmanship with exclusive anniversary offers on selected custom gowns and ready-to-wear bridal pieces in-store.
            </p>
          </div>

          <div className="social-stats">
            <a href="https://www.facebook.com/colombobridalgowns" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong>115K+</strong>
              <span>Facebook Followers</span>
            </a>
            <a href="https://www.instagram.com/lilysbridals/?hl=en" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong>26.9K+</strong>
              <span>Instagram Brides</span>
            </a>
            <a href="https://share.google/oWZfPI89hvf2M3LLu" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong>5.0 ★</strong>
              <span>421 Google Reviews</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
