import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Crown, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { heroItemVariants, heroStaggerVariants } from '../utils/animations';
import './Hero.css';

interface HeroVideoClip {
  id: string;
  src: string;
  label: string;
}

const HERO_PLAYLIST: HeroVideoClip[] = [
  {
    id: 'baker-decorating',
    src: 'https://assets.mixkit.co/videos/50053/50053-720.mp4',
    label: 'Pastry chef decorating a cake',
  },
  {
    id: 'luxury-wedding-cake',
    src: 'https://assets.mixkit.co/videos/50014/50014-720.mp4',
    label: 'Luxury pearl celebration cake',
  },
  {
    id: 'birthday-candles',
    src: 'https://assets.mixkit.co/videos/5111/5111-720.mp4',
    label: 'Birthday cake with lit candles and confetti',
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const advancingRef = useRef(false);

  const orderHref = buildWhatsAppUrl(
    'Hello CakeKing! I would like to order a cake. Please share your availability.'
  );

  const advanceToNext = useCallback(() => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    setActiveIndex((prev) => (prev + 1) % HERO_PLAYLIST.length);
    window.setTimeout(() => {
      advancingRef.current = false;
    }, 600);
  }, []);

  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    if (!activeVideo) return;

    activeVideo.muted = true;
    activeVideo.defaultMuted = true;
    activeVideo.playsInline = true;
    if (activeVideo.currentTime > 0.2) {
      activeVideo.currentTime = 0;
    }

    const playPromise = activeVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback poster remains visible if autoplay is restricted
      });
    }
  }, [activeIndex]);

  const handleTimeUpdate = (index: number) => {
    if (index !== activeIndex) return;
    const video = videoRefs.current[index];
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    // Trigger crossfade slightly before the clip ends for a seamless transition
    if (video.duration - video.currentTime <= 0.75) {
      advanceToNext();
    }
  };

  return (
    <section className="hero-section" aria-label="CakeKing Royal Showcase">
      {/* Static poster fallback + 3-video crossfading HTML5 playlist */}
      <div className="hero-media" aria-hidden="true">
        {HERO_PLAYLIST.map((clip, index) => {
          const isActive = index === activeIndex;
          return (
            <video
              key={clip.id}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              className={`hero-video ${isActive ? 'hero-video--active' : ''}`}
              src={clip.src}
              poster="/images/hero-poster.jpg"
              autoPlay={index === 0}
              muted
              playsInline
              preload="auto"
              onEnded={() => {
                if (index === activeIndex) advanceToNext();
              }}
              onTimeUpdate={() => handleTimeUpdate(index)}
              onError={() => {
                if (index === activeIndex) advanceToNext();
              }}
            />
          );
        })}
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-inner"
          variants={heroStaggerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={heroItemVariants} className="hero-eyebrow">
            <Crown size={15} />
            <span>Handcrafted Royal Patisserie • Uganda</span>
          </motion.div>

          <motion.h1 variants={heroItemVariants} className="hero-headline">
            Royal Cakes Crafted for{' '}
            <span className="hero-headline-accent">Unforgettable</span> Moments
          </motion.h1>

          <motion.p variants={heroItemVariants} className="hero-tagline">
            Rich Belgian chocolate, Madagascar vanilla bean, and 24k gold-leaf
            artistry—baked fresh to order and delivered right to your celebration.
          </motion.p>

          <motion.div variants={heroItemVariants} className="hero-cta-row">
            <a
              href={orderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-gold"
            >
              <MessageCircle size={19} />
              <span>Order a Cake</span>
              <Sparkles size={16} />
            </a>

            <a href="#cakes" className="hero-secondary-btn">
              Explore Signature Cakes
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#cakes"
        className="hero-scroll-cue"
        aria-label="Scroll to Featured Cakes"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <span>Scroll to Explore</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
