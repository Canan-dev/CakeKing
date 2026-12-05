import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ROYAL_EASE } from '../utils/animations';
import './SplashScreen.css';

interface SplashScreenProps {
  onComplete?: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  const handleExitComplete = () => {
    onComplete?.();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          className="splash-overlay"
          role="dialog"
          aria-label="Welcome to CakeKing"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.65, ease: ROYAL_EASE },
          }}
        >
          {/* Ambient royal gold radial glow */}
          <motion.div
            className="splash-ambient-glow"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.85, scale: 1.1 }}
            transition={{ duration: 1.4, ease: ROYAL_EASE }}
          />

          <div className="splash-center">
            {/* Animated Logo Frame with rotating gold halo */}
            <motion.div
              className="splash-logo-stage"
              initial={{ opacity: 0, scale: 0.65, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 20,
                delay: 0.1,
              }}
            >
              <motion.div
                className="splash-gold-ring"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <div className="splash-logo-frame">
                <img
                  src="/images/cakeking-logo.jpg"
                  alt="CakeKing Logo"
                  className="splash-logo-img"
                />
              </div>
            </motion.div>

            {/* Staggered Business Name */}
            <motion.h1
              className="splash-brand-name"
              initial={{ opacity: 0, y: 22, letterSpacing: '0.12em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.02em' }}
              transition={{ duration: 0.75, delay: 0.45, ease: ROYAL_EASE }}
            >
              Cake<span className="splash-brand-gold">King</span>
            </motion.h1>

            {/* Expanding Royal Gold Divider */}
            <motion.div
              className="splash-divider"
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.72, ease: ROYAL_EASE }}
            />

            {/* Subtitle */}
            <motion.p
              className="splash-tagline"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: ROYAL_EASE }}
            >
              Royal Handcrafted Patisserie
            </motion.p>

            {/* Smooth Gold Progress Line */}
            <div className="splash-progress-track" aria-hidden="true">
              <motion.div
                className="splash-progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.1, delay: 0.2, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <motion.button
            type="button"
            className="splash-skip-btn"
            onClick={() => setVisible(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            Enter Site
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
