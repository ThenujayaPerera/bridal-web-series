import { useEffect } from 'react';
import { COLLECTIONS, WHATSAPP_NUMBER } from '../data/collections';

export default function WishlistDrawer({ isOpen, savedIds, onClose, onRemove }) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedObjects = COLLECTIONS.filter((c) => savedIds.includes(c.id));
  const waHref =
    savedObjects.length === 0
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Lily's Bridals, I would like to book a consultation.")}`
      : `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          `Hi Lily's Bridals! Here is my saved bridal shortlist:\n${savedObjects.map((i) => `• ${i.name}`).join('\n')}\n\nI would love to schedule a private fitting.`
        )}`;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Dresses"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <p className="eyebrow">YOUR CURATED LIST</p>
            <h3>Saved Bridal Designs</h3>
          </div>
          <button type="button" className="modal-close" aria-label="Close wishlist" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="drawer-body">
          {savedObjects.length === 0 ? (
            <p className="empty-wishlist">
              You haven’t saved any designs yet. Tap the heart icon on any gown or saree to build your dream shortlist.
            </p>
          ) : (
            savedObjects.map((item) => (
              <div key={item.id} className="wishlist-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.productType}</span>
                </div>
                <button type="button" className="wishlist-remove" onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-primary full-width">
            <span>SEND SAVED LIST TO STYLIST</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
