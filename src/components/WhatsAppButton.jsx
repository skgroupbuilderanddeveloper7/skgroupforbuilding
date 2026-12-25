import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { waLink } from '../lib/utils.js';

export default function WhatsAppButton() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 600);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="grid h-11 w-11 place-items-center rounded-full border border-gold bg-navy text-gold shadow-lg hover:bg-gold hover:text-navy" aria-label="Scroll to top">
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with S.K. Group on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-xl transition hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#1FA855]/50" aria-hidden="true" />
        <FaWhatsapp size={30} className="relative" />
      </a>
    </div>
  );
}
