import { COLLECTIONS } from '../data/collections';

const CATEGORIES = [
  { id: 'All', label: 'All Designs (15)' },
  { id: 'Bridal Dress', label: 'Bridal Dress' },
  { id: 'Bridal Saree & Kandyan', label: 'Bridal Saree & Kandyan' },
  { id: 'Veils & Robes', label: 'Veils & Robes' },
  { id: 'Evening & Bridal Party', label: 'Evening & Bridal Party' }
];

export default function Collections({
  activeCategory,
  onSelectCategory,
  searchQuery,
  showAllInDefault,
  onToggleShowAll,
  onViewAll,
  savedIds,
  onToggleSave,
  onOpenModal
}) {
  const filtered = COLLECTIONS.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.productType.toLowerCase().includes(q) ||
      item.tagline.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const shouldSlice = activeCategory === 'All' && !searchQuery && !showAllInDefault;
  const visibleItems = shouldSlice ? filtered.slice(0, 8) : filtered;

  return (
    <section className="section collections-section" id="collections">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header-spacer"></div>
          <div className="section-header-center">
            <p className="eyebrow">THE BRIDAL EDIT</p>
            <h2 className="section-title">CURATED. ELEGANT. TIMELESS.</h2>
          </div>
          <div className="section-header-action">
            <button type="button" className="btn-outline" onClick={onViewAll}>
              <span>VIEW ALL COLLECTIONS</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Collection Categories">
          {CATEGORIES.map((cat) => {
            const isMatch = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-tab ${isMatch ? 'active' : ''}`}
                role="tab"
                aria-selected={isMatch}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="product-grid">
          {visibleItems.length === 0 ? (
            <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--ink-muted)', padding: '40px 0' }}>
              No designs matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or selecting another category.
            </p>
          ) : (
            visibleItems.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article key={item.id} className="product-card">
                  <div className="card-media" onClick={() => onOpenModal(item)} style={{ cursor: 'pointer' }}>
                    <img src={item.image} alt={`${item.name} — ${item.productType}`} loading="lazy" decoding="async" />
                    <span className="card-badge">{item.badge}</span>
                    <button
                      type="button"
                      className={`wishlist-btn ${isSaved ? 'saved' : ''}`}
                      aria-label={`Save ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(item.id);
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>
                  <div className="card-info">
                    <h3 className="card-title">{item.name}</h3>
                    <p className="card-category">
                      {item.productType} • {item.tagline}
                    </p>
                    <button type="button" className="card-btn" onClick={() => onOpenModal(item)}>
                      <span>VIEW DRESS</span>
                      <span>→</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {activeCategory === 'All' && !searchQuery && filtered.length > 8 && (
          <div className="grid-footer-actions">
            <button type="button" className="btn-outline" onClick={onToggleShowAll}>
              <span>{showAllInDefault ? 'SHOW FEATURED 8 DESIGNS' : `EXPLORE ALL ${filtered.length} SIGNATURE DESIGNS`}</span>
              <span>→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
