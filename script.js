const COLLECTIONS = [
  {
    id: 'amira-grace',
    name: "Lily’s Amira Grace",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: 'Signature',
    image: '787046365_1527878109384559_8198379270613458230_n.jpg',
    tagline: 'Modest Couture & Graceful Drape',
    description: 'Designed for effortless poise and refined modesty, featuring delicate hand-placed embroidery, luminous fabric, and a tailored silhouette crafted for all-day comfort.',
    features: ['Custom-tailored to your measurements', 'Complimentary private fitting in Moratuwa', 'Breathable luxury lining for Sri Lankan weather']
  },
  {
    id: 'mermaid-grace',
    name: "Lily’s Mermaid Grace",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: 'Bestseller',
    image: '787083101_1527878012717902_4302458750639288560_n.jpg',
    tagline: 'Sculpted Off-Shoulder Lace',
    description: 'A figure-flattering mermaid silhouette with sheer floral lace sleeves, a sweetheart bodice, and soft satin contouring that moves gracefully from ceremony to reception.',
    features: ['Hand-appliquéd floral lace sleeves', 'Structured yet comfortable bodice', 'Available for custom make or fitting']
  },
  {
    id: 'chantilly',
    name: "Lily’s Chantilly",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: 'Classic',
    image: '732050512_1476330351206002_3419187802133567517_n.jpg',
    tagline: 'Timeless Chantilly Lace & Train',
    description: 'Romantic long-sleeve Chantilly lace layered over a flowing satin A-line skirt with an elongated chapel train that photographs like a dream.',
    features: ['Fine French-inspired Chantilly lace', 'Flowing chapel-length train', 'Every stitch crafted with love']
  },
  {
    id: 'satin-grace',
    name: "Lily’s Satin Grace",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: 'Editorial',
    image: '932421349_1206377431745911_5836045539033573492_n.jpeg',
    tagline: 'Minimalist Royal Satin A-Line',
    description: 'Clean architectural lines in lustrous bridal satin with a sculpted strapless neckline and timeless A-line volume—pure, modern sophistication.',
    features: ['Lustrous heavyweight bridal satin', 'Pairs effortlessly with opera gloves', 'Custom alterations included']
  },
  {
    id: 'blush-elegance',
    name: "Lily’s Blush Elegance",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: '11-Yr Special',
    image: '559362248_1251455050360201_6969803066593819861_n.jpg',
    tagline: 'Soft Rose & Hand-Beaded Tulle',
    description: 'A dreamy blush-toned couture gown adorned with shimmering beadwork and a sheer draped dupatta-style train for homecoming or reception glamour.',
    features: ['Intricate hand-beaded embellishments', 'Soft dusty-rose tulle layers', 'Ideal for homecoming & reception']
  },
  {
    id: 'mini-grace',
    name: "Lily’s Mini Grace",
    category: 'Bridal Dress',
    productType: 'Bridal Dress',
    badge: 'Modern',
    image: '619097303_1333649528807419_7787688910048136686_n.jpg',
    tagline: 'Contemporary Slit & Feather Detail',
    description: 'For the modern bride—playful feather off-shoulder accents paired with a sleek tailored drape and a confident side slit.',
    features: ['Feather-trimmed off-shoulder neckline', 'Tailored modern slit silhouette', 'Lightweight for dancing all night']
  },
  {
    id: 'royal-drapes',
    name: "Lily’s Royal Drapes",
    category: 'Bridal Saree & Kandyan',
    productType: 'Bridal Saree',
    badge: 'Signature',
    image: '639810135_1367355348770170_1115547623498284820_n.jpg',
    tagline: 'Regal Bridal Saree Craftsmanship',
    description: 'Exquisite bridal saree styling and custom blouse embroidery blending Sri Lankan heritage with contemporary couture finishing.',
    features: ['Bespoke hand-worked bridal blouse', 'Precision pleating & drape consultation', 'Matching veil options available']
  },
  {
    id: 'divine-drape',
    name: "Lily’s Divine Drape",
    category: 'Bridal Saree & Kandyan',
    productType: 'Bridal Saree',
    badge: 'Couture',
    image: '608742106_1322014096637629_990948082424291580_n.jpg',
    tagline: 'Luminous Ivory & Pearl Detailing',
    description: 'A radiant bridal drape designed for effortless grace, featuring delicate pearl and sequin accents that catch every ray of light.',
    features: ['Delicate hand-sewn pearl accents', 'Tailored comfort for long ceremonies', 'Personal stylist guidance']
  },
  {
    id: 'kandyan-heritage',
    name: "Lily’s Kandyan Heritage",
    category: 'Bridal Saree & Kandyan',
    productType: 'Bridal Kandyan',
    badge: 'Heritage',
    image: '731213592_1476330377872666_8465912817658324582_n.jpg',
    tagline: 'Traditional Osariya Elegance',
    description: 'Honouring Sri Lankan bridal tradition with rich textures, regal gold and ivory artistry, and a flawless custom-fitted Kandyan silhouette.',
    features: ['Authentic Sri Lankan bridal artistry', 'Custom-fitted jacket & drape', 'Crafted in our Moratuwa atelier']
  },
  {
    id: 'amira-veil',
    name: "Lily’s Amira Veil",
    category: 'Veils & Robes',
    productType: 'Bridal Veil',
    badge: 'Custom',
    image: '907634394_1114288268062334_2308130760206097755_n.jpeg',
    tagline: 'Personalized Cathedral Lace Veil',
    description: 'Soft illusion tulle edged with heirloom scalloped lace—available with custom embroidered names and wedding date for an unforgettable keepsake.',
    features: ['Optional custom name & date embroidery', 'Cathedral, chapel, or fingertip lengths', 'Matches every Lily’s Bridals gown']
  },
  {
    id: 'bridal-bliss-robes',
    name: "Lily’s Bridal Bliss Robes",
    category: 'Veils & Robes',
    productType: 'Bridal Robe',
    badge: 'Gift Favorite',
    image: 'shop2.jpg',
    tagline: 'Satin & Lace Getting-Ready Robes',
    description: 'Luxurious ivory bridal robes with delicate lace trim and custom “Bride” embroidery—crafted for serene wedding-morning moments.',
    features: ['Soft ivory satin & lace trim', 'Custom “Bride” & bridal party sets', 'Available at our Katubedda boutique']
  },
  {
    id: 'motherly-grace',
    name: "Lily’s Motherly Grace",
    category: 'Evening & Bridal Party',
    productType: 'Evening Wear',
    badge: 'Bespoke',
    image: '603922234_1311428491029523_8653228620129627947_n.jpg',
    tagline: 'Refined Mother-of-the-Bride Couture',
    description: 'Graceful, comfortable, and deeply flattering sarees and gowns designed especially for mothers of the bride and groom.',
    features: ['Flattering custom silhouettes', 'Subtle shimmer & refined lace', 'Private family fittings welcome']
  },
  {
    id: 'evening-elegance',
    name: "Lily’s Evening Elegance",
    category: 'Evening & Bridal Party',
    productType: 'Evening Wear',
    badge: 'Reception',
    image: '699310430_1435192048653166_5705627355290554948_n.jpg',
    tagline: 'Glamorous Evening & Going-Away',
    description: 'Statement evening gowns tailored for receptions, engagements, and milestone celebrations—crafted to make you shine.',
    features: ['Tailored reception & engagement wear', 'Custom colour palette options', 'Expert alterations included']
  },
  {
    id: 'evermore',
    name: "Lily’s Evermore",
    category: 'Evening & Bridal Party',
    productType: 'Bridesmaid Dress',
    badge: 'Bridal Party',
    image: '623403766_1340705964768442_4817522495489933016_n.jpg',
    tagline: 'Coordinated Bridesmaid Silhouettes',
    description: 'Effortlessly cohesive bridesmaid dresses tailored to flatter every member of your bridal retinue in comfort and style.',
    features: ['Custom sizing for every bridesmaid', 'Coordinated fabrics & shades', 'Group fitting appointments']
  },
  {
    id: 'blossom-grace',
    name: "Lily’s Blossom Grace",
    category: 'Evening & Bridal Party',
    productType: 'Flower Girl Dress',
    badge: 'Little Ones',
    image: '658401779_1394392222733149_9075852442729704674_n.jpg',
    tagline: 'Sweet Tulle & Lace Flower Girl',
    description: 'Soft, comfortable tulle and delicate lace details made for little flower girls to twirl down the aisle with joy.',
    features: ['Gentle, itch-free soft lining', 'Custom-made to child measurements', 'Matches the bride’s gown palette']
  }
];

const WHATSAPP_NUMBER = '94759709352';
let activeCategory = 'All';
let searchQuery = '';
let showAllInDefault = false;
let savedIds = JSON.parse(localStorage.getItem('lilys_wishlist') || '[]');
let currentModalItem = null;

const productGrid = document.getElementById('productGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const toggleShowMoreBtn = document.getElementById('toggleShowMoreBtn');
const gridFooterActions = document.getElementById('gridFooterActions');
const viewAllBtn = document.getElementById('viewAllBtn');
const wishlistCountEl = document.getElementById('wishlistCount');

// Search & Mobile Menu
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

// Modal Elements
const dressModal = document.getElementById('dressModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalTagline = document.getElementById('modalTagline');
const modalDesc = document.getElementById('modalDesc');
const modalFeatures = document.getElementById('modalFeatures');
const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');
const modalWishlistBtn = document.getElementById('modalWishlistBtn');

// Wishlist Drawer Elements
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistOpenBtn = document.getElementById('wishlistOpenBtn');
const wishlistCloseBtn = document.getElementById('wishlistCloseBtn');
const wishlistItemsEl = document.getElementById('wishlistItems');
const wishlistWhatsappBtn = document.getElementById('wishlistWhatsappBtn');

function updateWishlistBadge() {
  wishlistCountEl.textContent = savedIds.length;
}

function toggleSaveItem(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(item => item !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem('lilys_wishlist', JSON.stringify(savedIds));
  updateWishlistBadge();
  renderProducts();
  renderWishlistDrawer();
  if (currentModalItem && currentModalItem.id === id) {
    updateModalWishlistLabel();
  }
}

function getFilteredProducts() {
  return COLLECTIONS.filter(item => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q ||
      item.name.toLowerCase().includes(q) ||
      item.productType.toLowerCase().includes(q) ||
      item.tagline.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const shouldSlice = activeCategory === 'All' && !searchQuery && !showAllInDefault;
  const visibleItems = shouldSlice ? filtered.slice(0, 8) : filtered;

  if (visibleItems.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);padding:40px 0;">No designs matched "${searchQuery}". Try clearing your search or selecting another category.</p>`;
    gridFooterActions.style.display = 'none';
    return;
  }

  productGrid.innerHTML = visibleItems.map(item => {
    const isSaved = savedIds.includes(item.id);
    return `
      <article class="product-card" data-id="${item.id}">
        <div class="card-media">
          <img src="${item.image}" alt="${item.name} — ${item.productType}" loading="lazy" />
          <span class="card-badge">${item.badge}</span>
          <button type="button" class="wishlist-btn ${isSaved ? 'saved' : ''}" data-save-id="${item.id}" aria-label="Save ${item.name}">
            <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="card-info">
          <h3 class="card-title">${item.name}</h3>
          <p class="card-category">${item.productType} • ${item.tagline}</p>
          <button type="button" class="card-btn" data-view-id="${item.id}">
            <span>VIEW DRESS</span>
            <span>→</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  if (activeCategory === 'All' && !searchQuery && filtered.length > 8) {
    gridFooterActions.style.display = 'flex';
    toggleShowMoreBtn.querySelector('span').textContent = showAllInDefault
      ? 'SHOW FEATURED 8 DESIGNS'
      : `EXPLORE ALL ${filtered.length} SIGNATURE DESIGNS`;
  } else {
    gridFooterActions.style.display = 'none';
  }
}

function updateModalWishlistLabel() {
  if (!currentModalItem) return;
  const isSaved = savedIds.includes(currentModalItem.id);
  modalWishlistBtn.textContent = isSaved ? 'SAVED IN YOUR WISHLIST ✓' : 'SAVE TO MY WISHLIST';
}

function openDressModal(id) {
  const item = COLLECTIONS.find(c => c.id === id);
  if (!item) return;
  currentModalItem = item;
  modalImage.src = item.image;
  modalImage.alt = item.name;
  modalCategory.textContent = item.productType;
  modalTitle.textContent = item.name;
  modalTagline.textContent = item.tagline;
  modalDesc.textContent = item.description;
  modalFeatures.innerHTML = item.features.map(f => `<li>${f}</li>`).join('');

  const msg = encodeURIComponent(`Hi Lily's Bridals! I'm interested in "${item.name}" (${item.productType}) and would love to book a private fitting.`);
  modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  updateModalWishlistLabel();
  dressModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDressModal() {
  dressModal.hidden = true;
  document.body.style.overflow = '';
}

function renderWishlistDrawer() {
  const savedObjects = COLLECTIONS.filter(c => savedIds.includes(c.id));
  if (savedObjects.length === 0) {
    wishlistItemsEl.innerHTML = `<p class="empty-wishlist">You haven’t saved any designs yet. Tap the heart icon on any gown or saree to build your dream shortlist.</p>`;
    wishlistWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Lily's Bridals, I would like to book a consultation.")}`;
    return;
  }

  wishlistItemsEl.innerHTML = savedObjects.map(item => `
    <div class="wishlist-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <span>${item.productType}</span>
      </div>
      <button type="button" class="wishlist-remove" data-remove-id="${item.id}">Remove</button>
    </div>
  `).join('');

  const names = savedObjects.map(i => `• ${i.name}`).join('\n');
  const waMsg = encodeURIComponent(`Hi Lily's Bridals! Here is my saved bridal shortlist:\n${names}\n\nI would love to schedule a private fitting.`);
  wishlistWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
}

function setCategory(cat) {
  activeCategory = cat;
  filterTabs.forEach(tab => {
    const isMatch = tab.dataset.category === cat;
    tab.classList.toggle('active', isMatch);
    tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  renderProducts();
}

// Event Listeners
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => setCategory(tab.dataset.category));
});

document.querySelectorAll('[data-filter-nav]').forEach(link => {
  link.addEventListener('click', () => {
    setCategory(link.dataset.filterNav);
    mobileNav.hidden = true;
  });
});

viewAllBtn.addEventListener('click', () => {
  showAllInDefault = true;
  setCategory('All');
});

toggleShowMoreBtn.addEventListener('click', () => {
  showAllInDefault = !showAllInDefault;
  renderProducts();
});

productGrid.addEventListener('click', e => {
  const saveBtn = e.target.closest('[data-save-id]');
  if (saveBtn) {
    toggleSaveItem(saveBtn.dataset.saveId);
    return;
  }
  const viewBtn = e.target.closest('[data-view-id]');
  if (viewBtn) {
    openDressModal(viewBtn.dataset.viewId);
    return;
  }
  const cardMedia = e.target.closest('.card-media');
  if (cardMedia) {
    const card = cardMedia.closest('.product-card');
    if (card) openDressModal(card.dataset.id);
  }
});

modalCloseBtn.addEventListener('click', closeDressModal);
dressModal.addEventListener('click', e => {
  if (e.target === dressModal) closeDressModal();
});
modalWishlistBtn.addEventListener('click', () => {
  if (currentModalItem) toggleSaveItem(currentModalItem.id);
});

wishlistOpenBtn.addEventListener('click', () => {
  renderWishlistDrawer();
  wishlistDrawer.hidden = false;
  document.body.style.overflow = 'hidden';
});

wishlistCloseBtn.addEventListener('click', () => {
  wishlistDrawer.hidden = true;
  document.body.style.overflow = '';
});

wishlistDrawer.addEventListener('click', e => {
  if (e.target === wishlistDrawer) {
    wishlistDrawer.hidden = true;
    document.body.style.overflow = '';
  }
  const remBtn = e.target.closest('[data-remove-id]');
  if (remBtn) toggleSaveItem(remBtn.dataset.removeId);
});

searchToggleBtn.addEventListener('click', () => {
  searchDrawer.hidden = !searchDrawer.hidden;
  if (!searchDrawer.hidden) searchInput.focus();
});

searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  renderProducts();
  if (searchQuery.trim()) {
    document.getElementById('collections').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

searchClearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  renderProducts();
});

mobileMenuBtn.addEventListener('click', () => {
  mobileNav.hidden = !mobileNav.hidden;
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!dressModal.hidden) closeDressModal();
    if (!wishlistDrawer.hidden) {
      wishlistDrawer.hidden = true;
      document.body.style.overflow = '';
    }
  }
});

// WhatsApp Booking Form
document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('brideName').value.trim();
  const phone = document.getElementById('bridePhone').value.trim();
  const date = document.getElementById('fittingDate').value;
  const interest = document.getElementById('dressInterest').value;
  const notes = document.getElementById('brideNotes').value.trim();

  const message = [
    `Hello Lily's Bridals! I would like to book a private fitting.`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Preferred Date: ${date}`,
    `Collection: ${interest}`,
    notes ? `Notes: ${notes}` : ''
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

// Init
document.getElementById('currentYear').textContent = new Date().getFullYear();
updateWishlistBadge();
renderProducts();
