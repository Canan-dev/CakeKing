import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { MobileBottomNav } from './MobileBottomNav';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Shared CakeKing page shell.
 * Any additional page wrapped in <Layout> inherits the glassmorphism Header,
 * royal Footer (+256 751 946854), FloatingWhatsApp button, MobileBottomNav,
 * and reduced-motion config.
 */
export function Layout({ children }: LayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="app-shell">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomNav />
      </div>
    </MotionConfig>
  );
}
