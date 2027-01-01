import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../data/collections';

export default function VisitBooking() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [interest, setInterest] = useState('Bridal Dress (Custom / Ready-to-Wear)');
  const [notes, setNotes] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const message = [
      "Hello Lily's Bridals! I would like to book a private fitting.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred Date: ${date}`,
      `Collection: ${interest}`,
      notes.trim() ? `Notes: ${notes.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  }

  return (
    <section className="section visit-section" id="visit">
      <div className="container visit-grid">
        <div className="visit-info">
          <p className="eyebrow">KATUBEDDA, MORATUWA</p>
          <h2 className="section-title left">VISIT OUR BOUTIQUE</h2>
          <p className="visit-intro">
            Step into our serene showroom for a private 1-on-1 bridal consultation. Walk-ins are welcome during boutique hours, or reserve your dedicated fitting slot via WhatsApp.
          </p>

          <div className="info-cards">
            <div className="info-block">
              <h4>Boutique Address</h4>
              <p>
                No 85, John Rodrigo Mawatha,
                <br />
                Katubedda, Moratuwa 10400, Sri Lanka
              </p>
            </div>
            <div className="info-block">
              <h4>Direct Contact</h4>
              <p>
                WhatsApp / Mobile: <a href="tel:+94759709352">075 970 9352</a>
                <br />
                Telephone: <a href="tel:+94112651757">011 265 1757</a>
                <br />
                Email: <a href="mailto:tharikaweerawardena@gmail.com">tharikaweerawardena@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="hours-card">
            <h4>Opening Hours</h4>
            <ul className="hours-list">
              <li>
                <span>Monday – Friday</span>
                <span>08:30 – 17:30</span>
              </li>
              <li>
                <span>Saturday</span>
                <span>09:00 – 18:00</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>Closed / By Special Appointment</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="booking-card">
          <p className="eyebrow">PRIVATE CONSULTATION</p>
          <h3>Reserve Your Fitting</h3>
          <p className="booking-sub">
            Complete your details below to send an instant WhatsApp appointment request to our stylists.
          </p>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="brideName">Your Name</label>
              <input
                type="text"
                id="brideName"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Amaya Perera"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bridePhone">Phone / WhatsApp</label>
                <input
                  type="tel"
                  id="bridePhone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07X XXX XXXX"
                />
              </div>
              <div className="form-group">
                <label htmlFor="fittingDate">Preferred Date</label>
                <input
                  type="date"
                  id="fittingDate"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="dressInterest">Collection of Interest</label>
              <select
                id="dressInterest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              >
                <option value="Bridal Dress (Custom / Ready-to-Wear)">Bridal Dress (Custom / Ready-to-Wear)</option>
                <option value="Bridal Saree / Kandyan Heritage">Bridal Saree / Kandyan Heritage</option>
                <option value="Bridal Veil & Bridal Bliss Robes">Bridal Veil &amp; Bridal Bliss Robes</option>
                <option value="Bridesmaid / Motherly Grace / Evening Wear">Bridesmaid / Motherly Grace / Evening Wear</option>
                <option value="Flower Girl Dress (Blossom Grace)">Flower Girl Dress (Blossom Grace)</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="brideNotes">Style Notes (Optional)</label>
              <textarea
                id="brideNotes"
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your wedding date, preferred silhouette, or gown name..."
              ></textarea>
            </div>
            <button type="submit" className="btn-primary full-width">
              <span>REQUEST FITTING VIA WHATSAPP</span>
              <span className="arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
