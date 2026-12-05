import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Crown,
  Layers,
  MessageCircle,
  PenLine,
  Sparkles,
  User,
} from 'lucide-react';
import { fadeUpVariants, VIEWPORT_CONFIG } from '../utils/animations';
import { buildWhatsAppUrl, formatUgx } from '../utils/whatsapp';
import './CustomOrderPage.css';

interface FlavorOption {
  id: string;
  name: string;
  description: string;
}

interface SizeOption {
  id: string;
  label: string;
  startingPriceUgx: number;
  serves: string;
}

interface FormErrors {
  flavor?: string;
  size?: string;
  deliveryDate?: string;
}

const FLAVOR_OPTIONS: FlavorOption[] = [
  {
    id: 'belgian-dark-chocolate',
    name: 'Belgian Dark Chocolate',
    description: 'Rich 70% dark cocoa sponge layered with silky chocolate ganache.',
  },
  {
    id: 'royal-red-velvet',
    name: 'Royal Red Velvet',
    description: 'Velvety cocoa-kissed crumb paired with whipped cream cheese frosting.',
  },
  {
    id: 'madagascar-vanilla-caramel',
    name: 'Madagascar Vanilla & Caramel',
    description: 'Bourbon vanilla bean sponge drizzled with salted butter caramel.',
  },
  {
    id: 'berry-mascarpone',
    name: 'Berry Mascarpone',
    description: 'Light sponge filled with mascarpone cream and wild berry compote.',
  },
  {
    id: 'espresso-hazelnut',
    name: 'Espresso Hazelnut',
    description: 'Roasted espresso-infused layers with toasted hazelnut praline crunch.',
  },
  {
    id: 'honey-lemon-blossom',
    name: 'Honey Lemon Blossom',
    description: 'Zesty lemon curd balanced with delicate wildflower honey buttercream.',
  },
];

const SIZE_OPTIONS: SizeOption[] = [
  {
    id: '1-kg',
    label: '1 kg',
    startingPriceUgx: 120000,
    serves: 'Serves 10–12 guests',
  },
  {
    id: '2-kg',
    label: '2 kg',
    startingPriceUgx: 220000,
    serves: 'Serves 20–25 guests',
  },
  {
    id: '3-kg',
    label: '3 kg',
    startingPriceUgx: 320000,
    serves: 'Serves 30–38 guests',
  },
  {
    id: '2-tier-celebration',
    label: '2-Tier Celebration',
    startingPriceUgx: 480000,
    serves: 'Serves 45–60 guests',
  },
  {
    id: '3-tier-royal-wedding',
    label: '3-Tier Royal Wedding',
    startingPriceUgx: 850000,
    serves: 'Serves 90–120+ guests',
  },
];

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-UG', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function CustomOrderPage() {
  const todayIso = useMemo(() => getLocalTodayIso(), []);

  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [cakeMessage, setCakeMessage] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [designNotes, setDesignNotes] = useState<string>('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const selectedSize = useMemo(
    () => SIZE_OPTIONS.find((item) => item.id === selectedSizeId) ?? null,
    [selectedSizeId]
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!selectedFlavor) {
      nextErrors.flavor = 'Please choose a signature flavor for your cake.';
    }

    if (!selectedSize) {
      nextErrors.size = 'Please select a cake size or tier option.';
    }

    if (!deliveryDate) {
      nextErrors.deliveryDate = 'Please select your preferred delivery date.';
    } else if (deliveryDate < todayIso) {
      nextErrors.deliveryDate = 'Delivery date cannot be in the past.';
    }

    return nextErrors;
  };

  const buildOrderText = (): string => {
    const lines: string[] = [
      'Hello CakeKing! I would like to place a Custom Cake Order:',
      '',
      `• Flavor: ${selectedFlavor}`,
      `• Size / Tiers: ${selectedSize?.label ?? ''} (Starting from ${
        selectedSize ? formatUgx(selectedSize.startingPriceUgx) : ''
      })`,
      `• Cake Message: ${cakeMessage.trim() ? `"${cakeMessage.trim()}"` : 'No inscription'}`,
      `• Delivery Date: ${formatReadableDate(deliveryDate)} (${deliveryDate})`,
    ];

    if (customerName.trim()) {
      lines.push(`• Customer Name: ${customerName.trim()}`);
    }

    if (designNotes.trim()) {
      lines.push(`• Design Notes: ${designNotes.trim()}`);
    }

    lines.push('', 'Please confirm availability and final quote. Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(buildOrderText());
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section-padding custom-order-page">
      <div className="container">
        <motion.div
          className="custom-order-header"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-eyebrow">
            <Crown size={14} />
            <span>Bespoke Patisserie</span>
          </span>
          <h1 className="section-title">Design Your Custom Royal Cake</h1>
          <p className="section-subtitle">
            Crafted to order in Kampala for birthdays, graduations, introductions, and royal
            weddings. Choose your flavor, tier, and inscription below to send your bespoke
            brief straight to our pastry chefs on WhatsApp.
          </p>
        </motion.div>

        <div className="custom-order-layout">
          <form className="custom-order-form" onSubmit={handleSubmit} noValidate>
            {/* 1. Flavor Selection */}
            <motion.fieldset
              className={`order-card ${errors.flavor ? 'order-card--error' : ''}`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <legend className="sr-only">1. Select Cake Flavor</legend>
              <div className="order-card-head">
                <span className="step-pill">01</span>
                <div>
                  <h2 className="order-card-title">Choose Your Flavor</h2>
                  <p className="order-card-hint">
                    Baked fresh from scratch with Belgian chocolate, real butter, and natural extracts.
                  </p>
                </div>
              </div>

              <div className="flavor-grid" role="radiogroup" aria-label="Cake Flavor">
                {FLAVOR_OPTIONS.map((flavor) => {
                  const isSelected = selectedFlavor === flavor.name;
                  return (
                    <label
                      key={flavor.id}
                      className={`choice-tile ${isSelected ? 'choice-tile--selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="flavor"
                        value={flavor.name}
                        checked={isSelected}
                        onChange={() => {
                          setSelectedFlavor(flavor.name);
                          if (errors.flavor) {
                            setErrors((prev) => ({ ...prev, flavor: undefined }));
                          }
                        }}
                        className="sr-only"
                      />
                      <span className="choice-tile-top">
                        <span className="choice-tile-title">{flavor.name}</span>
                        <span className="choice-check" aria-hidden="true">
                          {isSelected && <CheckCircle2 size={16} />}
                        </span>
                      </span>
                      <span className="choice-tile-desc">{flavor.description}</span>
                    </label>
                  );
                })}
              </div>

              {errors.flavor && (
                <p className="field-error" role="alert">
                  <AlertCircle size={15} />
                  <span>{errors.flavor}</span>
                </p>
              )}
            </motion.fieldset>

            {/* 2. Size / Tiers & UGX Starting Price Guide */}
            <motion.fieldset
              className={`order-card ${errors.size ? 'order-card--error' : ''}`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <legend className="sr-only">2. Select Size or Tiers</legend>
              <div className="order-card-head">
                <span className="step-pill">02</span>
                <div>
                  <h2 className="order-card-title">
                    <Layers size={18} className="inline-icon" />
                    Select Size &amp; Tiers
                  </h2>
                  <p className="order-card-hint">
                    Transparent UGX starting price guide. Final pricing depends on custom sculpting &amp; florals.
                  </p>
                </div>
              </div>

              <div className="size-grid" role="radiogroup" aria-label="Cake Size or Tiers">
                {SIZE_OPTIONS.map((size) => {
                  const isSelected = selectedSizeId === size.id;
                  return (
                    <label
                      key={size.id}
                      className={`size-tile ${isSelected ? 'size-tile--selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="size"
                        value={size.id}
                        checked={isSelected}
                        onChange={() => {
                          setSelectedSizeId(size.id);
                          if (errors.size) {
                            setErrors((prev) => ({ ...prev, size: undefined }));
                          }
                        }}
                        className="sr-only"
                      />
                      <span className="size-tile-main">
                        <span className="size-tile-label">{size.label}</span>
                        <span className="size-tile-serves">{size.serves}</span>
                      </span>
                      <span className="size-tile-price">
                        <span className="price-from">From</span>
                        <strong>{formatUgx(size.startingPriceUgx)}</strong>
                      </span>
                    </label>
                  );
                })}
              </div>

              {errors.size && (
                <p className="field-error" role="alert">
                  <AlertCircle size={15} />
                  <span>{errors.size}</span>
                </p>
              )}
            </motion.fieldset>

            {/* 3. Cake Message & 4. Delivery Date */}
            <motion.div
              className="order-card"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <div className="order-card-head">
                <span className="step-pill">03</span>
                <div>
                  <h2 className="order-card-title">Inscription &amp; Delivery Date</h2>
                  <p className="order-card-hint">
                    Add your personal message and tell us when you need your cake delivered.
                  </p>
                </div>
              </div>

              <div className="field-row">
                <div className="form-field">
                  <label htmlFor="cake-message" className="field-label">
                    <PenLine size={15} />
                    <span>Cake Message (Inscription)</span>
                  </label>
                  <input
                    id="cake-message"
                    type="text"
                    className="field-input"
                    placeholder='e.g. "Happy 30th Birthday, Grace!"'
                    maxLength={80}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                  />
                  <span className="field-meta">
                    Optional • Hand-piped in gold or chocolate ({cakeMessage.length}/80)
                  </span>
                </div>

                <div className="form-field">
                  <label htmlFor="delivery-date" className="field-label">
                    <Calendar size={15} />
                    <span>
                      Delivery Date <span className="required-star">*</span>
                    </span>
                  </label>
                  <input
                    id="delivery-date"
                    type="date"
                    min={todayIso}
                    className={`field-input ${errors.deliveryDate ? 'field-input--error' : ''}`}
                    value={deliveryDate}
                    onChange={(e) => {
                      setDeliveryDate(e.target.value);
                      if (errors.deliveryDate) {
                        setErrors((prev) => ({ ...prev, deliveryDate: undefined }));
                      }
                    }}
                    required
                  />
                  {errors.deliveryDate ? (
                    <p className="field-error" role="alert">
                      <AlertCircle size={15} />
                      <span>{errors.deliveryDate}</span>
                    </p>
                  ) : (
                    <span className="field-meta">
                      Same-day slots limited; 48h+ notice recommended for tiered cakes.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>

            {/* 5. Optional Customer Name & Design Notes */}
            <motion.div
              className="order-card"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <div className="order-card-head">
                <span className="step-pill">04</span>
                <div>
                  <h2 className="order-card-title">Personal Details &amp; Design Notes</h2>
                  <p className="order-card-hint">
                    Optional details to help our decorators match your theme and color palette.
                  </p>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="customer-name" className="field-label">
                  <User size={15} />
                  <span>Your Name (Optional)</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  className="field-input"
                  placeholder="e.g. Sarah Namukasa"
                  maxLength={60}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="design-notes" className="field-label">
                  <Sparkles size={15} />
                  <span>Design Notes, Colors &amp; Theme (Optional)</span>
                </label>
                <textarea
                  id="design-notes"
                  rows={4}
                  className="field-input field-textarea"
                  placeholder="Share color palette, floral accents, gold leaf, photo inspiration, or dietary notes..."
                  maxLength={500}
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                />
              </div>
            </motion.div>

            <motion.div
              className="form-submit-wrap"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <button type="submit" className="btn-royal-gold custom-order-submit">
                <MessageCircle size={19} />
                <span>Send Custom Order on WhatsApp</span>
              </button>

              {submittedUrl && (
                <div className="submit-success-banner" role="status">
                  <CheckCircle2 size={18} />
                  <span>
                    WhatsApp order prepared! If it didn&apos;t open automatically,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="submit-fallback-link"
                    >
                      tap here to open WhatsApp
                    </a>
                    .
                  </span>
                </div>
              )}
            </motion.div>
          </form>

          {/* Live Order Summary Sidebar */}
          <motion.aside
            className="order-summary-card"
            aria-label="Custom Order Summary"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <div className="summary-header">
              <Crown size={18} className="summary-crown" />
              <h2>Your Royal Brief</h2>
            </div>

            <dl className="summary-list">
              <div className="summary-item">
                <dt>Flavor</dt>
                <dd>{selectedFlavor || 'Not selected yet'}</dd>
              </div>
              <div className="summary-item">
                <dt>Size / Tiers</dt>
                <dd>
                  {selectedSize
                    ? `${selectedSize.label} (${selectedSize.serves})`
                    : 'Not selected yet'}
                </dd>
              </div>
              <div className="summary-item">
                <dt>Starting Price Guide</dt>
                <dd className="summary-price">
                  {selectedSize ? formatUgx(selectedSize.startingPriceUgx) : '—'}
                </dd>
              </div>
              <div className="summary-item">
                <dt>Cake Message</dt>
                <dd>{cakeMessage.trim() ? `"${cakeMessage.trim()}"` : 'No inscription'}</dd>
              </div>
              <div className="summary-item">
                <dt>Delivery Date</dt>
                <dd>{deliveryDate ? formatReadableDate(deliveryDate) : 'Not selected yet'}</dd>
              </div>
              {customerName.trim() && (
                <div className="summary-item">
                  <dt>Customer</dt>
                  <dd>{customerName.trim()}</dd>
                </div>
              )}
              {designNotes.trim() && (
                <div className="summary-item">
                  <dt>Design Notes</dt>
                  <dd className="summary-notes">{designNotes.trim()}</dd>
                </div>
              )}
            </dl>

            <div className="summary-footer-note">
              <Sparkles size={15} />
              <p>
                No payment is charged here. Clicking the gold button opens WhatsApp with your
                formatted brief so our team can confirm design details and delivery.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

export default CustomOrderPage;
