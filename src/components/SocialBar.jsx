import { useState, useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../data/collections';

export default function SocialBar() {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setPastHero(window.scrollY > 180);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const footerEl = document.querySelector('.site-footer');
    let observer = null;
    if (footerEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.02 }
      );
      observer.observe(footerEl);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const visible = pastHero && !footerVisible;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Lily's Bridals! I'm browsing your collection and would love to connect."
  )}`;

  return (
    <aside
      className={`floating-social-bar ${visible ? 'is-visible' : ''}`}
      aria-label="Social Media Quick Links"
      aria-hidden={!visible}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="social-fab whatsapp"
        aria-label="Chat on WhatsApp"
        data-tooltip="WhatsApp"
        tabIndex={visible ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>

      <a
        href="https://www.instagram.com/lilysbridals/?hl=en"
        target="_blank"
        rel="noopener noreferrer"
        className="social-fab instagram"
        aria-label="Follow on Instagram"
        data-tooltip="Instagram"
        tabIndex={visible ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>

      <a
        href="https://www.facebook.com/colombobridalgowns"
        target="_blank"
        rel="noopener noreferrer"
        className="social-fab facebook"
        aria-label="Follow on Facebook"
        data-tooltip="Facebook"
        tabIndex={visible ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>
    </aside>
  );
}
