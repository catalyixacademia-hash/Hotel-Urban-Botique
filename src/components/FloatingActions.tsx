import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function FloatingActions() {
  const [showSticky, setShowSticky] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setShowSticky(scrolled > 600);
      setShowWhatsApp(scrolled > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookNow = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* WhatsApp Button */}
      <AnimatePresence>
        {showWhatsApp && (
          <motion.a
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            href="https://wa.me/97761590211"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-6 z-40 w-14 h-14 bg-[#25D366] flex items-center justify-center shadow-2xl hover:bg-[#1ebc59] transition-all duration-300 hover:scale-110"
            aria-label="Contact via WhatsApp"
          >
            <span className="text-2xl">💬</span>
            {/* Ping animation */}
            <span className="absolute w-full h-full bg-[#25D366] animate-ping opacity-30 rounded-none" />
          </motion.a>
        )}
      </AnimatePresence>

      {/* Sticky Booking CTA - Mobile */}
      <AnimatePresence>
        {showSticky && !dismissed && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-30 md:hidden"
          >
            <div className="bg-[#1E1E1E] border-t border-[#B89B5E]/30 px-4 py-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-sans text-[10px] text-white/50 tracking-wider">Best Rate Guarantee</div>
                <div className="font-serif text-white text-lg">Book Direct & Save</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={handleBookNow}
                  className="px-5 py-3 bg-[#B89B5E] text-white font-sans text-xs font-semibold tracking-wider uppercase hover:bg-[#9A7E48] transition-colors duration-200"
                >
                  Book Now
                </button>
                <button
                  onClick={() => setDismissed(true)}
                  className="w-9 h-9 flex items-center justify-center text-white/40 hover:text-white transition-colors duration-200"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
