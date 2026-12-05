import { motion } from 'framer-motion';
import { Crown, MessageCircle, Users } from 'lucide-react';
import { FEATURED_CAKES } from '../data/cakes';
import { buildCakeOrderUrl, formatUgx } from '../utils/whatsapp';
import {
  cardHoverTransition,
  cardRevealVariants,
  fadeUpVariants,
  staggerGridVariants,
  VIEWPORT_CONFIG,
} from '../utils/animations';
import './FeaturedCakes.css';

export function FeaturedCakes() {
  return (
    <section id="cakes" className="section-padding cakes-section">
      <div className="container">
        <motion.div
          className="cakes-header"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-eyebrow">
            <Crown size={14} />
            <span>Royal Collection</span>
          </span>
          <h2 className="section-title">Featured Signature Cakes</h2>
          <p className="section-subtitle">
            Every CakeKing creation is baked to order with premium ingredients. Pick
            your favorite below and tap Order Now to message us directly on WhatsApp.
          </p>
        </motion.div>

        <motion.div
          className="cakes-grid"
          variants={staggerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {FEATURED_CAKES.map((cake) => {
            const orderUrl = buildCakeOrderUrl(
              cake.name,
              cake.priceUgx,
              cake.flavor
            );

            return (
              <motion.article
                key={cake.id}
                className="cake-card"
                variants={cardRevealVariants}
                whileHover={{ y: -7 }}
                transition={cardHoverTransition}
              >
                <div className="cake-media-wrap">
                  <img
                    src={cake.image}
                    alt={`${cake.name} — ${cake.flavor}`}
                    className="cake-image"
                    loading="lazy"
                  />
                  {cake.badge && (
                    <span className="cake-badge">{cake.badge}</span>
                  )}
                </div>

                <div className="cake-body">
                  <div className="cake-meta-row">
                    <span className="cake-price">{formatUgx(cake.priceUgx)}</span>
                    <span className="cake-servings">
                      <Users size={13} />
                      {cake.servings}
                    </span>
                  </div>

                  <h3 className="cake-name">{cake.name}</h3>
                  <p className="cake-flavor">{cake.flavor}</p>
                  <p className="cake-desc">{cake.description}</p>

                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cake-order-btn"
                  >
                    <MessageCircle size={17} />
                    <span>Order Now</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
