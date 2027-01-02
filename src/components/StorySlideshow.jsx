import { useState, useEffect, useRef } from 'react';
import { SHOP_SLIDES } from '../data/collections';

export default function StorySlideshow() {
  const [indices, setIndices] = useState({ main: 0, left: 1, right: 2, next: 3, tick: 0 });
  const [paused, setPaused] = useState(false);
  const [socialCounts, setSocialCounts] = useState({ facebook: 0, instagram: 0, rating: 0 });
  const socialStatsRef = useRef(null);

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

  useEffect(() => {
    const stats = socialStatsRef.current;
    if (!stats) return;

    const finalCounts = { facebook: 115000, instagram: 26900, rating: 5 };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSocialCounts(finalCounts);
      return;
    }

    let animationFrame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      const startedAt = performance.now();
      const duration = 1800;

      const updateCounts = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setSocialCounts({
          facebook: finalCounts.facebook * easedProgress,
          instagram: finalCounts.instagram * easedProgress,
          rating: finalCounts.rating * easedProgress
        });

        if (progress < 1) animationFrame = requestAnimationFrame(updateCounts);
      };

      animationFrame = requestAnimationFrame(updateCounts);
    }, { threshold: 0.35 });

    observer.observe(stats);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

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

          <div className="social-stats" ref={socialStatsRef}>
            <a href="https://www.facebook.com/colombobridalgowns" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong aria-label="115K+">{Math.floor(socialCounts.facebook / 1000)}K+</strong>
              <span>Facebook Followers</span>
            </a>
            <a href="https://www.instagram.com/lilysbridals/?hl=en" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong aria-label="26.9K+">{(socialCounts.instagram / 1000).toFixed(1)}K+</strong>
              <span>Instagram Brides</span>
            </a>
            <a href="https://share.google/oWZfPI89hvf2M3LLu" target="_blank" rel="noopener noreferrer" className="stat-box">
              <strong aria-label="5.0 out of 5 stars">{socialCounts.rating.toFixed(1)} ★</strong>
              <span>421 Google Reviews</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
