import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import EditorialBanner from './components/EditorialBanner';
import StorySlideshow from './components/StorySlideshow';
import VisitBooking from './components/VisitBooking';
import Footer from './components/Footer';
import DressModal from './components/DressModal';
import WishlistDrawer from './components/WishlistDrawer';
import SocialBar from './components/SocialBar';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllInDefault, setShowAllInDefault] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lilys_wishlist') || '[]');
    } catch {
      return [];
    }
  });
  const [modalItem, setModalItem] = useState(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('lilys_wishlist', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    document.body.style.overflow = modalItem || wishlistOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalItem, wishlistOpen]);

  useEffect(() => {
    const selectors = [
      '.section-header-row',
      '.filter-tabs',
      '.product-card',
      '.editorial-content',
      '.trust-item',
      '.story-gallery',
      '.story-content',
      '.visit-info',
      '.booking-card',
      '.site-footer .footer-col',
      '.site-footer .footer-brand'
    ].join(', ');

    const targets = Array.from(document.querySelectorAll(selectors));
    targets.forEach((el, index) => {
      el.classList.add('reveal-on-scroll');
      if (el.classList.contains('product-card') || el.classList.contains('trust-item')) {
        el.style.transitionDelay = `${(index % 4) * 75}ms`;
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [activeCategory, showAllInDefault, searchQuery]);

  function toggleSave(id) {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function handleViewAll() {
    setShowAllInDefault(true);
    setActiveCategory('All');
  }

  return (
    <>
      <Header
        wishlistCount={savedIds.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <Hero />
        <Collections
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          showAllInDefault={showAllInDefault}
          onToggleShowAll={() => setShowAllInDefault((prev) => !prev)}
          onViewAll={handleViewAll}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpenModal={setModalItem}
        />
        <EditorialBanner />
        <StorySlideshow />
        <VisitBooking />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <DressModal
        item={modalItem}
        isSaved={modalItem ? savedIds.includes(modalItem.id) : false}
        onClose={() => setModalItem(null)}
        onToggleSave={toggleSave}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        savedIds={savedIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleSave}
      />

      <SocialBar />
    </>
  );
}
