import { motion } from 'framer-motion';
import { CakeSlice, MessageCircleHeart, Sparkles, Truck } from 'lucide-react';
import {
  fadeUpVariants,
  timelineLineVariants,
  timelineStepVariants,
  VIEWPORT_CONFIG,
} from '../utils/animations';
import './HowOrderingWorks.css';

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Royal Cake',
    description:
      'Browse our signature flavors above or share your dream tier design, colors, and custom celebration message.',
    icon: CakeSlice,
  },
  {
    number: '02',
    title: 'Confirm on WhatsApp',
    description:
      'Tap Order Now to send a pre-filled WhatsApp message. We confirm availability, size, and delivery timing in minutes.',
    icon: MessageCircleHeart,
  },
  {
    number: '03',
    title: 'Baked Fresh & Delivered',
    description:
      'Our pastry chefs bake and decorate your cake fresh for your event date, then deliver it safely to your doorstep.',
    icon: Truck,
  },
];

export function HowOrderingWorks() {
  return (
    <section id="how-it-works" className="section-padding timeline-section">
      <div className="container">
        <motion.div
          className="timeline-header"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-eyebrow">
            <Sparkles size={14} />
            <span>Effortless Ordering</span>
          </span>
          <h2 className="section-title">How Ordering Works</h2>
          <p className="section-subtitle">
            From your first message to the first slice, ordering a custom royal cake
            takes just three simple steps.
          </p>
        </motion.div>

        <div className="timeline-track-wrap">
          <motion.div
            className="timeline-connector"
            aria-hidden="true"
            variants={timelineLineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          />

          <div className="timeline-grid">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  className="timeline-card"
                  custom={index}
                  variants={timelineStepVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                >
                  <div className="timeline-step-top">
                    <span className="timeline-icon-wrap" aria-hidden="true">
                      <Icon size={24} strokeWidth={2} />
                    </span>
                    <span className="timeline-step-num">Step {step.number}</span>
                  </div>

                  <h3 className="timeline-step-title">{step.title}</h3>
                  <p className="timeline-step-desc">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
