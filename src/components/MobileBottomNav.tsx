import type { MouseEvent } from 'react';
import { CakeSlice, Home, Phone, Sparkles } from 'lucide-react';
import {
  navigateTo,
  useCurrentRoute,
  type AppRoute,
} from '../utils/navigation';
import './MobileBottomNav.css';

const MOBILE_NAV_ITEMS: Array<{
  label: string;
  route: AppRoute;
  icon: typeof Home;
}> = [
  { label: 'Home', route: '/', icon: Home },
  { label: 'Menu', route: '/menu', icon: CakeSlice },
  { label: 'Custom', route: '/custom-order', icon: Sparkles },
  { label: 'Contact', route: '/contact', icon: Phone },
];

export function MobileBottomNav() {
  const currentRoute = useCurrentRoute();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    navigateTo(route);
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
      {MOBILE_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = currentRoute === item.route;

        return (
          <a
            key={item.route}
            href={item.route}
            onClick={(e) => handleClick(e, item.route)}
            className={`mobile-bottom-link ${isActive ? 'mobile-bottom-link--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="mobile-bottom-icon-wrap">
              <Icon size={20} strokeWidth={isActive ? 2.3 : 1.9} />
            </span>
            <span className="mobile-bottom-label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
