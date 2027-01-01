export default function Footer({ onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="assets/logo.jpg" alt="Lily's Bridals Crest" className="footer-logo" loading="lazy" decoding="async" />
          <p className="footer-tagline">
            Crafting timeless bridal elegance since 2015. Every bride deserves her dream look.
          </p>
        </div>

        <div className="footer-col">
          <h4>Collections</h4>
          <ul>
            <li>
              <a href="#collections" onClick={() => onSelectCategory('Bridal Dress')}>
                Bridal Dresses
              </a>
            </li>
            <li>
              <a href="#collections" onClick={() => onSelectCategory('Bridal Saree & Kandyan')}>
                Bridal Saree &amp; Kandyan
              </a>
            </li>
            <li>
              <a href="#collections" onClick={() => onSelectCategory('Veils & Robes')}>
                Veils &amp; Bridal Robes
              </a>
            </li>
            <li>
              <a href="#collections" onClick={() => onSelectCategory('Evening & Bridal Party')}>
                Evening &amp; Bridesmaids
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a href="https://www.facebook.com/colombobridalgowns" target="_blank" rel="noopener noreferrer">
                Facebook (115K+)
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/lilysbridals/?hl=en" target="_blank" rel="noopener noreferrer">
                Instagram (@lilysbridals)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@lilysbridals5860" target="_blank" rel="noopener noreferrer">
                YouTube Channel
              </a>
            </li>
            <li>
              <a href="https://share.google/oWZfPI89hvf2M3LLu" target="_blank" rel="noopener noreferrer">
                Google Reviews (5.0 ★)
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Moratuwa Showroom</h4>
          <p className="footer-address">
            No 85, John Rodrigo Mawatha,
            <br />
            Katubedda, Moratuwa 10400
            <br />
            Sri Lanka
            <br />
            <br />
            WhatsApp: 075 970 9352
            <br />
            Tel: 011 265 1757
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Lily’s Bridals. Made with love in Sri Lanka.</p>
        <p>Founder &amp; Creative Director: Ms. Tharika Weerawardena</p>
      </div>
    </footer>
  );
}
