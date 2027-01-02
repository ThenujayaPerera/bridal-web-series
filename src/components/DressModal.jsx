import { useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../data/collections';

export default function DressModal({ item, isSaved, onClose, onToggleSave }) {
  useEffect(() => {
    if (!item) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const msg = encodeURIComponent(
    `Hi Lily's Bridals! I'm interested in "${item.name}" (${item.productType}) and would love to book a private fitting.`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <span className="modal-close-icon" aria-hidden="true">&times;</span>
        </button>
        <div className="modal-body">
          <div className="modal-image-wrap">
            <img src={item.image} alt={item.name} />
          </div>
          <div className="modal-details">
            <p className="eyebrow">{item.productType}</p>
            <h3 id="modalTitle" className="modal-title">
              {item.name}
            </h3>
            <p className="modal-subtitle">{item.tagline}</p>
            <p className="modal-desc">{item.description}</p>
            <ul className="modal-features">
              {item.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
            <div className="modal-actions">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary full-width"
              >
                <span>INQUIRE &amp; BOOK FITTING ON WHATSAPP</span>
                <span className="arrow">→</span>
              </a>
              <button type="button" className="btn-outline full-width" onClick={() => onToggleSave(item.id)}>
                {isSaved ? 'SAVED IN YOUR WISHLIST ✓' : 'SAVE TO MY WISHLIST'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
