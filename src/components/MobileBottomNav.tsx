import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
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
          <motion.a
            key={item.route}
            href={item.route}
            onClick={(e) => handleClick(e, item.route)}
            className={`mobile-bottom-link ${isActive ? 'mobile-bottom-link--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            {isActive && (
              <motion.span
                layoutId="activeNavGlass"
                className="mobile-bottom-active-glass"
                aria-hidden="true"
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 32,
                  mass: 0.85,
                }}
              />
            )}
            <span className="mobile-bottom-content">
              <Icon size={19} strokeWidth={isActive ? 2.35 : 1.9} />
              <span className="mobile-bottom-label">{item.label}</span>
            </span>
          </motion.a>
        );
      })}
    </nav>
  );
}
