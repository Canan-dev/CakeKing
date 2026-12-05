import { motion } from 'framer-motion';
import {
  Clock,
  Crown,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import {
  cardHoverTransition,
  cardRevealVariants,
  fadeUpVariants,
  staggerGridVariants,
  VIEWPORT_CONFIG,
} from '../utils/animations';
import {
  buildWhatsAppUrl,
  DISPLAY_PHONE,
  formatUgx,
  WHATSAPP_NUMBER,
} from '../utils/whatsapp';
import './ContactPage.css';

interface DeliveryZone {
  id: string;
  name: string;
  eta: string;
  feeUgx: number;
  coverage: string;
  tierLabel: string;
}

const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'central-kololo-nakasero',
    name: 'Central / Kololo / Nakasero',
    eta: '30 – 45 mins',
    feeUgx: 10000,
    coverage: 'City Centre, Kololo Hill, Nakasero, Kamwokya & Bugolobi',
    tierLabel: 'Zone 1 • Express',
  },
  {
    id: 'naguru-ntinda-bukoto',
    name: 'Naguru / Ntinda / Bukoto',
    eta: '40 – 60 mins',
    feeUgx: 15000,
    coverage: 'Naguru, Ntinda, Bukoto, Kiwatule & Kisaasi',
    tierLabel: 'Zone 2 • Inner Metro',
  },
  {
    id: 'muyenga-buziga-munyonyo',
    name: 'Muyenga / Buziga / Munyonyo',
    eta: '45 – 70 mins',
    feeUgx: 18000,
    coverage: 'Muyenga, Kansanga, Bunga, Buziga & Munyonyo',
    tierLabel: 'Zone 3 • Lakeside',
  },
  {
    id: 'kira-naalya-namugongo',
    name: 'Kira / Naalya / Namugongo',
    eta: '55 – 80 mins',
    feeUgx: 22000,
    coverage: 'Kira Town, Naalya Estates, Kyaliwajjala & Namugongo',
    tierLabel: 'Zone 4 • Eastern Belt',
  },
  {
    id: 'entebbe-road-kajjansi',
    name: 'Entebbe Road / Kajjansi',
    eta: '60 – 90 mins',
    feeUgx: 25000,
    coverage: 'Najjanankumbi, Lubowa, Seguku, Lweza & Kajjansi',
    tierLabel: 'Zone 5 • Southern Corridor',
  },
];

const PICKUP_HOURS = [
  { days: 'Mon – Sat', hours: '8:00 AM – 8:00 PM' },
  { days: 'Sunday', hours: '10:00 AM – 6:00 PM' },
];

export function ContactPage() {
  const directWhatsAppUrl = buildWhatsAppUrl();
  const customOrderWhatsAppUrl = buildWhatsAppUrl(
    'Hello CakeKing! I would like to inquire about Kampala delivery or studio pickup.'
  );
  const telUrl = `tel:+${WHATSAPP_NUMBER}`;

  return (
    <div className="contact-page">
      {/* Page Hero & Direct Contact */}
      <section className="contact-hero section-padding">
        <div className="container">
          <motion.div
            className="contact-hero-header"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <span className="section-eyebrow">
              <Crown size={14} />
              <span>Kampala Delivery &amp; Studio</span>
            </span>
            <h1 className="section-title contact-hero-title">
              Contact &amp; Delivery Info
            </h1>
            <p className="section-subtitle contact-hero-subtitle">
              Freshly baked royal cakes delivered safely across Kampala, or ready for
              curbside pickup from our studio. Reach us instantly on WhatsApp or by
              phone.
            </p>
          </motion.div>

          <motion.div
            className="contact-channels-grid"
            variants={staggerGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <motion.a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card contact-channel-card--whatsapp"
              variants={cardRevealVariants}
              whileHover={{ y: -5 }}
              transition={cardHoverTransition}
            >
              <div className="contact-channel-icon contact-channel-icon--whatsapp">
                <MessageCircle size={24} />
              </div>
              <div className="contact-channel-body">
                <span className="contact-channel-label">Direct WhatsApp Line</span>
                <strong className="contact-channel-value">{DISPLAY_PHONE}</strong>
                <span className="contact-channel-hint">
                  Tap to open WhatsApp chat ({directWhatsAppUrl.replace('https://', '')})
                </span>
              </div>
            </motion.a>

            <motion.a
              href={telUrl}
              className="contact-channel-card contact-channel-card--phone"
              variants={cardRevealVariants}
              whileHover={{ y: -5 }}
              transition={cardHoverTransition}
            >
              <div className="contact-channel-icon contact-channel-icon--phone">
                <Phone size={24} />
              </div>
              <div className="contact-channel-body">
                <span className="contact-channel-label">Direct Call Line</span>
                <strong className="contact-channel-value">{DISPLAY_PHONE}</strong>
                <span className="contact-channel-hint">
                  Tap to call our Kampala patisserie desk directly
                </span>
              </div>
            </motion.a>
          </motion.div>

          <motion.div
            className="contact-hero-cta-wrap"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <a
              href={customOrderWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-gold"
            >
              <MessageCircle size={18} />
              <span>Book Delivery or Pickup on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Kampala Delivery Zones */}
      <section className="delivery-zones-section section-padding">
        <div className="container">
          <motion.div
            className="zones-header"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <span className="section-eyebrow">
              <Truck size={14} />
              <span>Chilled Kampala Dispatch</span>
            </span>
            <h2 className="section-title">Kampala Delivery Zones</h2>
            <p className="section-subtitle">
              Every cake travels in temperature-controlled packaging with dedicated
              riders. Estimated times are measured from studio dispatch.
            </p>
          </motion.div>

          <motion.div
            className="zones-grid"
            variants={staggerGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {DELIVERY_ZONES.map((zone) => {
              const zoneOrderUrl = buildWhatsAppUrl(
                `Hello CakeKing! I would like to book cake delivery to ${zone.name} (${formatUgx(zone.feeUgx)}).`
              );

              return (
                <motion.article
                  key={zone.id}
                  className="zone-card"
                  variants={cardRevealVariants}
                  whileHover={{ y: -6 }}
                  transition={cardHoverTransition}
                >
                  <div className="zone-card-top">
                    <span className="zone-tier-pill">{zone.tierLabel}</span>
                    <span className="zone-fee">{formatUgx(zone.feeUgx)}</span>
                  </div>

                  <h3 className="zone-name">{zone.name}</h3>
                  <p className="zone-coverage">{zone.coverage}</p>

                  <div className="zone-meta-footer">
                    <span className="zone-eta">
                      <Clock size={15} />
                      <span>Est. {zone.eta}</span>
                    </span>
                    <a
                      href={zoneOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="zone-book-link"
                    >
                      <span>Select Zone</span>
                      <Navigation size={13} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Pickup Hours & Studio Info */}
      <section className="studio-pickup-section section-padding">
        <div className="container">
          <motion.div
            className="studio-grid"
            variants={staggerGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {/* Pickup Hours Card */}
            <motion.article
              className="studio-card"
              variants={cardRevealVariants}
              whileHover={{ y: -5 }}
              transition={cardHoverTransition}
            >
              <div className="studio-card-header">
                <span className="studio-icon-wrap" aria-hidden="true">
                  <Clock size={22} />
                </span>
                <div>
                  <span className="section-eyebrow studio-eyebrow">
                    <Sparkles size={13} />
                    <span>Bakery Schedule</span>
                  </span>
                  <h2 className="studio-card-title">Pickup Hours</h2>
                </div>
              </div>

              <ul className="pickup-hours-list">
                {PICKUP_HOURS.map((slot) => (
                  <li key={slot.days} className="pickup-hours-item">
                    <span className="pickup-days">{slot.days}</span>
                    <span className="pickup-time">{slot.hours}</span>
                  </li>
                ))}
              </ul>

              <p className="studio-card-note">
                Ready-to-go celebration cakes can be collected same-day during pickup
                hours. Custom multi-tier orders require 48–72 hours advance notice.
              </p>
            </motion.article>

            {/* Kampala Studio Pickup Info Card */}
            <motion.article
              className="studio-card studio-card--highlight"
              variants={cardRevealVariants}
              whileHover={{ y: -5 }}
              transition={cardHoverTransition}
            >
              <div className="studio-card-header">
                <span className="studio-icon-wrap" aria-hidden="true">
                  <Store size={22} />
                </span>
                <div>
                  <span className="section-eyebrow studio-eyebrow">
                    <MapPin size={13} />
                    <span>Kampala, Uganda</span>
                  </span>
                  <h2 className="studio-card-title">Kampala Studio Pickup</h2>
                </div>
              </div>

              <p className="studio-card-desc">
                Prefer to collect your cake in person? Visit our Kampala baking studio
                (Kololo / Central corridor) for complimentary curbside handoff and
                zero delivery fee.
              </p>

              <ul className="studio-perks-list">
                <li>
                  <ShieldCheck size={16} />
                  <span>
                    Exact Google Maps pin shared via WhatsApp upon order confirmation
                  </span>
                </li>
                <li>
                  <ShieldCheck size={16} />
                  <span>
                    Sturdy royal gift boxes &amp; flat-base stabilization for safe car
                    rides
                  </span>
                </li>
              </ul>

              <div className="studio-actions">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-action-btn studio-action-btn--whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp {DISPLAY_PHONE}</span>
                </a>
                <a
                  href={telUrl}
                  className="studio-action-btn studio-action-btn--call"
                >
                  <Phone size={16} />
                  <span>Call {DISPLAY_PHONE}</span>
                </a>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
