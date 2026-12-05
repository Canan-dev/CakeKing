import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import {
  navigateTo,
  useCurrentRoute,
  type AppRoute,
} from '../utils/navigation';
import './Header.css';

const NAV_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Cake Menu', route: '/menu' },
  { label: 'Custom Order', route: '/custom-order' },
  { label: 'Contact & Delivery', route: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const currentRoute = useCurrentRoute();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    event.preventDefault();
    navigateTo(route);
  };

  const orderUrl = buildWhatsAppUrl(
    'Hello CakeKing! I would love to order a custom celebration cake.'
  );

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="brand-link"
          aria-label="CakeKing Home"
        >
          <span className="brand-logo-wrap">
            <img
              src="/images/cakeking-logo.jpg"
              alt="CakeKing Logo"
              className="brand-logo-img"
            />
          </span>
          <span className="brand-wordmark">
            Cake<span className="brand-gold">King</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleNavClick(e, item.route)}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            <MessageCircle size={16} />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
