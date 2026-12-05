import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, MessageCircle, Sparkles, Users } from 'lucide-react';
import {
  MENU_CAKES,
  MENU_CATEGORIES,
  type MenuFilterCategory,
} from '../data/menuCakes';
import {
  buildCakeOrderUrl,
  buildWhatsAppUrl,
  formatUgx,
} from '../utils/whatsapp';
import {
  cardHoverTransition,
  fadeUpVariants,
  ROYAL_EASE,
  VIEWPORT_CONFIG,
} from '../utils/animations';
import './MenuPage.css';

export function MenuPage() {
  const [activeCategory, setActiveCategory] =
    useState<MenuFilterCategory>('All');

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuFilterCategory, number> = {
      All: MENU_CAKES.length,
      Birthdays: 0,
      Weddings: 0,
      Cupcakes: 0,
      Custom: 0,
    };

    for (const cake of MENU_CAKES) {
      counts[cake.category] += 1;
    }

    return counts;
  }, []);

  const filteredCakes = useMemo(() => {
    if (activeCategory === 'All') {
      return MENU_CAKES;
    }
    return MENU_CAKES.filter((cake) => cake.category === activeCategory);
  }, [activeCategory]);

  const customInquiryUrl = buildWhatsAppUrl(
    'Hello CakeKing! I would like to request a custom cake quote. Here are my event details:'
  );

  return (
    <div className="menu-page">
      <section className="menu-hero">
        <div className="container">
          <motion.div
            className="menu-hero-content"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <span className="section-eyebrow">
              <Crown size={14} />
              <span>CakeKing Patisserie Menu</span>
            </span>
            <h1 className="menu-hero-title">
              Handcrafted Cakes for Every Royal Occasion
            </h1>
            <p className="menu-hero-subtitle">
              Browse our freshly baked birthday classics, tiered wedding
              centerpieces, luxury cupcake boxes, and bespoke creations. Tap{' '}
              <strong>Order Now</strong> on any cake to message us directly on
              WhatsApp.
            </p>
          </motion.div>

          <motion.div
            className="menu-tabs-bar"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            role="tablist"
            aria-label="Filter cakes by category"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`menu-tab ${isActive ? 'menu-tab--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menuActiveTabPill"
                      className="menu-tab-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="menu-tab-label">{category}</span>
                  <span className="menu-tab-count">
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-padding menu-catalog-section">
        <div className="container">
          <div className="menu-results-meta">
            <p className="menu-results-count">
              Showing <strong>{filteredCakes.length}</strong>{' '}
              {filteredCakes.length === 1 ? 'creation' : 'creations'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
          </div>

          <motion.div layout className="menu-grid">
            <AnimatePresence mode="popLayout">
              {filteredCakes.map((cake) => {
                const orderUrl = buildCakeOrderUrl(
                  cake.name,
                  cake.priceUgx,
                  cake.flavor
                );

                return (
                  <motion.article
                    key={cake.id}
                    layout
                    className="menu-card"
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.4,
                        ease: ROYAL_EASE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.94,
                      transition: {
                        duration: 0.2,
                        ease: ROYAL_EASE,
                      },
                    }}
                    whileHover={{ y: -7, transition: cardHoverTransition }}
                  >
                    <div className="menu-card-media">
                      <img
                        src={cake.image}
                        alt={`${cake.name} — ${cake.flavor}`}
                        className="menu-card-image"
                        loading="lazy"
                      />
                      <span className="menu-card-category">
                        {cake.category}
                      </span>
                      {cake.badge && (
                        <span className="menu-card-badge">{cake.badge}</span>
                      )}
                    </div>

                    <div className="menu-card-body">
                      <div className="menu-card-meta">
                        <span className="menu-card-price">
                          {formatUgx(cake.priceUgx)}
                        </span>
                        <span className="menu-card-servings">
                          <Users size={13} />
                          {cake.servings}
                        </span>
                      </div>

                      <h2 className="menu-card-name">{cake.name}</h2>
                      <p className="menu-card-flavor">{cake.flavor}</p>
                      <p className="menu-card-desc">{cake.description}</p>

                      <a
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-card-order-btn"
                      >
                        <MessageCircle size={17} />
                        <span>Order Now</span>
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="menu-custom-banner"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <div className="menu-custom-banner-text">
              <span className="section-eyebrow">
                <Sparkles size={14} />
                <span>Bespoke Patisserie</span>
              </span>
              <h2 className="menu-custom-banner-title">
                Have a Custom Theme or Multi-Tier Vision?
              </h2>
              <p className="menu-custom-banner-desc">
                Share your inspiration photo, guest count, and preferred flavors
                on WhatsApp—our master bakers will craft a royal cake tailored
                to your celebration.
              </p>
            </div>

            <a
              href={customInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-gold menu-custom-banner-cta"
            >
              <MessageCircle size={18} />
              <span>Request Custom Quote</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
