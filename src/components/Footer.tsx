import type { MouseEvent } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../utils/whatsapp';
import { navigateTo, type AppRoute } from '../utils/navigation';
import './Footer.css';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello CakeKing! I would like to place a cake order.'
  );

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    navigateTo(route);
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-wrap">
              <img
                src="/images/cakeking-logo.jpg"
                alt="CakeKing Logo"
                className="footer-logo-img"
              />
            </span>
            <span className="footer-wordmark">
              Cake<span className="footer-gold">King</span>
            </span>
          </div>
          <p className="footer-tagline">
            Handcrafted royal celebration cakes baked fresh daily with rich Belgian cocoa,
            real butter, and warm Ugandan hospitality.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Order &amp; Enquiries</h3>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-pill"
          >
            <Phone size={18} />
            <span>{DISPLAY_PHONE}</span>
          </a>
          <p className="footer-note">Tap to chat directly on WhatsApp for custom quotes.</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Bakery Hours</h3>
          <ul className="footer-list">
            <li>
              <Clock size={15} />
              <span>Mon – Sat: 8:00 AM – 8:00 PM</span>
            </li>
            <li>
              <Clock size={15} />
              <span>Sunday: 10:00 AM – 6:00 PM</span>
            </li>
            <li>
              <MapPin size={15} />
              <span>Kampala, Uganda</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} CakeKing Patisserie. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="/" onClick={(e) => handleLink(e, '/')}>Home</a>
          <a href="/menu" onClick={(e) => handleLink(e, '/menu')}>Cake Menu</a>
          <a href="/custom-order" onClick={(e) => handleLink(e, '/custom-order')}>Custom Order</a>
          <a href="/contact" onClick={(e) => handleLink(e, '/contact')}>Contact &amp; Delivery</a>
        </div>
      </div>
    </footer>
  );
}
