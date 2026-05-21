import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms & Suites', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <span className="text-sm">📸</span>, label: 'Instagram', href: '#' },
  { icon: <span className="text-sm">📘</span>, label: 'Facebook', href: '#' },
  { icon: <span className="text-sm font-bold text-xs">TA</span>, label: 'TripAdvisor', href: '#' },
  { icon: <span className="text-sm font-bold text-xs">B.</span>, label: 'Booking.com', href: '#' },
];

export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={ref} className="bg-[#111111] text-white relative overflow-hidden">
      {/* Top gold line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#B89B5E] to-transparent" />

      {/* Background texture */}
      <div className="absolute inset-0 opacity-3" style={{
        backgroundImage: `radial-gradient(circle, #B89B5E 0.5px, transparent 0.5px)`,
        backgroundSize: '30px 30px',
        opacity: 0.03,
      }} />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="mb-4">
              <div className="font-serif text-3xl text-white tracking-wide">Urban Boutique</div>
              <div className="font-sans text-xs tracking-[0.4em] uppercase text-[#B89B5E] mt-1">
                Hotel Pokhara
              </div>
            </div>

            <p className="font-sans text-sm text-white/50 leading-relaxed max-w-md mb-6">
              Nestled in the vibrant Lakeside area of Pokhara, we offer a refined hospitality experience
              inspired by Nepal's warmth, nature, and tranquility. Where modern comfort meets breathtaking
              Himalayan hospitality.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#B89B5E] mt-0.5 flex-shrink-0" />
                <span className="font-sans text-xs text-white/50 leading-relaxed">
                  Baidam Road, Lakeside, Hallanchowk, Pokhara-6, Nepal
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-[#B89B5E] flex-shrink-0" />
                <div className="font-sans text-xs text-white/50">
                  <a href="tel:+97761590211" className="hover:text-[#B89B5E] transition-colors duration-200">+977 61-590211</a>
                  <span className="mx-2">·</span>
                  <a href="tel:+97761590212" className="hover:text-[#B89B5E] transition-colors duration-200">+977 61-590212</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-[#B89B5E] flex-shrink-0" />
                <a href="mailto:info@urbanboutiquepokhara.com" className="font-sans text-xs text-white/50 hover:text-[#B89B5E] transition-colors duration-200">
                  info@urbanboutiquepokhara.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all duration-300 hover:bg-[#B89B5E]/10"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="font-sans text-xs tracking-[0.3em] uppercase text-[#B89B5E] font-semibold mb-6">
              Navigation
            </div>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-sans text-sm text-white/50 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-[#B89B5E]/0 group-hover:bg-[#B89B5E] transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Book */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="font-sans text-xs tracking-[0.3em] uppercase text-[#B89B5E] font-semibold mb-6">
              Book With Us
            </div>

            <div className="space-y-3 mb-8">
              <div className="font-sans text-xs text-white/50 leading-relaxed">
                Best Rate Guarantee when booking directly with us.
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#B89B5E] text-xs">✓</span>
                <span className="font-sans text-xs text-white/40">Free cancellation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#B89B5E] text-xs">✓</span>
                <span className="font-sans text-xs text-white/40">Instant confirmation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#B89B5E] text-xs">✓</span>
                <span className="font-sans text-xs text-white/40">No booking fees</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#B89B5E] text-xs">✓</span>
                <span className="font-sans text-xs text-white/40">Complimentary breakfast</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleNavClick('#booking')}
                className="w-full py-3 bg-[#B89B5E] text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#9A7E48] transition-all duration-300"
              >
                Book Your Stay
              </button>
              <a
                href="https://wa.me/97761590211"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 border border-white/15 text-white/60 text-center font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:border-[#25D366] hover:text-[#25D366] transition-all duration-300"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-sans text-xs text-white/30 text-center sm:text-left">
            © {new Date().getFullYear()} Urban Boutique Hotel Pokhara. All rights reserved.
          </div>
          <div className="font-sans text-xs text-white/30 italic text-center">
            Crafted with Nepalese hospitality and boutique elegance
          </div>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
