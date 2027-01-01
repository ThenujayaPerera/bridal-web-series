import { useState, useRef, useEffect } from 'react';

export default function Header({
  wishlistCount,
  onOpenWishlist,
  onSelectCategory,
  searchQuery,
  onSearchChange
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  function handleNavFilter(category) {
    onSelectCategory(category);
    setMobileMenuOpen(false);
  }

  return (
    <header className="site-header" id="siteHeader">
      <div className="container header-inner">
        <a href="#" className="brand-lockup" aria-label="Lily's Bridals Home">
          <img src="assets/lilys-bridals-nav.png" alt="Lily's Bridals" className="brand-logo-img" />
        </a>

        <nav className="main-nav" aria-label="Primary Navigation">
          <a href="#collections" className="nav-link" onClick={() => handleNavFilter('Bridal Dress')}>BRIDAL GOWNS</a>
          <a href="#collections" className="nav-link" onClick={() => handleNavFilter('All')}>COLLECTIONS</a>
          <a href="#collections" className="nav-link" onClick={() => handleNavFilter('Veils & Robes')}>VEILS &amp; ROBES</a>
          <a href="#story" className="nav-link">OUR STORY</a>
          <a href="#visit" className="nav-link">VISIT US</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search collections"
            title="Search collections"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            type="button"
            className="icon-btn wishlist-trigger"
            aria-label="Saved dresses"
            title="Saved dresses"
            onClick={onOpenWishlist}
          >
            <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="badge-count">{wishlistCount}</span>
          </button>

          <a href="#visit" className="icon-btn" aria-label="Book fitting" title="Book private fitting">
            <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-drawer">
          <div className="container search-drawer-inner">
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                onSearchChange(val);
                if (val.trim()) {
                  document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              placeholder="Search gowns, sarees, Kandyan, veils, robes..."
              aria-label="Search bridal designs"
            />
            <button type="button" className="btn-text" onClick={() => onSearchChange('')}>
              Clear
            </button>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="mobile-nav">
          <a href="#collections" className="mobile-nav-link" onClick={() => handleNavFilter('Bridal Dress')}>Bridal Gowns</a>
          <a href="#collections" className="mobile-nav-link" onClick={() => handleNavFilter('All')}>All Collections</a>
          <a href="#collections" className="mobile-nav-link" onClick={() => handleNavFilter('Bridal Saree & Kandyan')}>Bridal Saree &amp; Kandyan</a>
          <a href="#collections" className="mobile-nav-link" onClick={() => handleNavFilter('Veils & Robes')}>Veils &amp; Robes</a>
          <a href="#story" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
          <a href="#visit" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Visit &amp; Book Fitting</a>
        </div>
      )}
    </header>
  );
}
