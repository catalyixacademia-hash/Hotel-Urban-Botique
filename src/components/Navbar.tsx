import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    setActiveLink(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#1E1E1E]/97 backdrop-blur-xl shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('#home')}
              className="flex flex-col items-start group"
            >
              <span className="font-serif text-xl md:text-2xl text-white tracking-wide leading-none">
                Urban Boutique
              </span>
              <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#B89B5E] mt-0.5">
                Hotel Pokhara
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`font-sans text-xs tracking-[0.15em] uppercase transition-all duration-300 relative group ${
                    activeLink === link.href.replace('#', '')
                      ? 'text-[#B89B5E]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#B89B5E] transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <a
                href="tel:+97761590211"
                className="hidden md:flex items-center gap-2 text-white/70 hover:text-[#B89B5E] transition-colors duration-300"
              >
                <Phone size={14} />
                <span className="font-sans text-xs">+977 61-590211</span>
              </a>
              <button
                onClick={() => handleNavClick('#booking')}
                className="hidden lg:block font-sans text-xs tracking-[0.2em] uppercase px-6 py-3 bg-[#B89B5E] text-white hover:bg-[#9A7E48] transition-all duration-300"
              >
                Book Now
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white p-2"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#1E1E1E] flex flex-col pt-24 px-8"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-serif text-3xl text-white text-left hover:text-[#B89B5E] transition-colors duration-300 pb-4 border-b border-white/10"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <div className="mt-auto pb-12 space-y-4">
              <button
                onClick={() => handleNavClick('#booking')}
                className="w-full font-sans text-sm tracking-[0.2em] uppercase py-4 bg-[#B89B5E] text-white hover:bg-[#9A7E48] transition-all duration-300"
              >
                Book Your Stay
              </button>
              <div className="flex items-center gap-3 text-white/50">
                <Phone size={14} />
                <a href="tel:+97761590211" className="font-sans text-sm">+977 61-590211</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
