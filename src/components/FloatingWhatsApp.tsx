import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ROYAL_EASE } from '../utils/animations';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello CakeKing! I would like to inquire about ordering a cake.'
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat with CakeKing on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5, ease: ROYAL_EASE }}
      whileHover={{ scale: 1.07, y: -3 }}
      whileTap={{ scale: 0.96 }}
    >
      <span className="floating-wa-pulse" aria-hidden="true" />
      <MessageCircle size={24} strokeWidth={2.2} />
      <span className="floating-wa-label">Order via WhatsApp</span>
    </motion.a>
  );
}
