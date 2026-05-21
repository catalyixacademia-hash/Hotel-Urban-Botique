import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const nearbyPlaces = [
  { icon: '🌊', name: 'Phewa Lake', distance: '10 min walk' },
  { icon: '✈️', name: 'Pokhara Airport', distance: 'Short drive' },
  { icon: '☕', name: 'Lakeside Cafes', distance: '2 min walk' },
  { icon: '⛩️', name: 'Tal Barahi Temple', distance: '15 min walk' },
  { icon: '🕊️', name: 'World Peace Pagoda', distance: '30 min drive' },
  { icon: '🪂', name: 'Paragliding Site', distance: '20 min drive' },
];

export default function Location() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="contact" ref={ref} className="section-padding bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-[#B89B5E]" />
            <span className="font-sans text-xs tracking-[0.4em] uppercase text-[#B89B5E] font-semibold">
              Find Us
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1E1E1E]"
          >
            Plan Your Stay{' '}
            <span className="italic text-[#2F4A45]">in Pokhara</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base text-[#7a7a7a] mt-4"
          >
            Perfectly located in the heart of Lakeside, Pokhara
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden shadow-2xl" style={{ paddingBottom: '70%' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3516.0612580498445!2d83.9562!3d28.2096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995959ddb3d2c75%3A0xd3f9bc9b8a2c86a0!2sLakeside%2C%20Pokhara%2C%20Nepal!5e0!3m2!1sen!2snp!4v1701000000000!5m2!1sen!2snp"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Urban Boutique Hotel Pokhara Location"
              />
            </div>
            {/* Map overlay badge */}
            <div className="absolute top-4 left-4 bg-white shadow-lg px-4 py-3 flex items-center gap-2">
              <MapPin size={16} className="text-[#B89B5E]" />
              <span className="font-sans text-xs font-semibold text-[#1E1E1E]">Urban Boutique Hotel</span>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#B89B5E]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[#B89B5E]" />
                </div>
                <div>
                  <div className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold mb-2">
                    Address
                  </div>
                  <p className="font-sans text-sm text-[#1E1E1E] leading-relaxed font-medium">
                    Baidam Road, Lakeside, Hallanchowk
                  </p>
                  <p className="font-sans text-sm text-[#7a7a7a]">Pokhara-6, Gandaki Province, Nepal</p>
                  <a
                    href="https://maps.google.com/?q=Lakeside,Pokhara,Nepal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 font-sans text-xs text-[#B89B5E] hover:text-[#9A7E48] transition-colors duration-200 font-semibold"
                  >
                    <Navigation size={12} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Numbers */}
            <div className="bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#B89B5E]/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-[#B89B5E]" />
                </div>
                <div>
                  <div className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold mb-3">
                    Phone
                  </div>
                  <div className="space-y-2">
                    <a href="tel:+97761590211" className="block font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200 font-medium">
                      +977 61-590211
                    </a>
                    <a href="tel:+97761590212" className="block font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200">
                      +977 61-590212
                    </a>
                    <a
                      href="https://wa.me/97761590211"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-1 text-[#25D366] font-sans text-xs font-semibold hover:opacity-80 transition-opacity duration-200"
                    >
                      <span>💬</span> WhatsApp Available
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#B89B5E]/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-[#B89B5E]" />
                </div>
                <div>
                  <div className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold mb-2">
                    Email
                  </div>
                  <a
                    href="mailto:info@urbanboutiquepokhara.com"
                    className="font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200"
                  >
                    info@urbanboutiquepokhara.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#B89B5E]/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-[#B89B5E]" />
                </div>
                <div>
                  <div className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold mb-2">
                    Reception Hours
                  </div>
                  <p className="font-sans text-sm text-[#1E1E1E] font-medium">Open 24 / 7</p>
                  <p className="font-sans text-xs text-[#7a7a7a] mt-1">Check-in: 2:00 PM · Check-out: 12:00 PM</p>
                </div>
              </div>
            </div>

            {/* Nearby */}
            <div className="bg-[#1E1E1E] p-6">
              <div className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold mb-4">
                Nearby Attractions
              </div>
              <div className="grid grid-cols-2 gap-3">
                {nearbyPlaces.map((place) => (
                  <div key={place.name} className="flex items-center gap-2.5">
                    <span className="text-base flex-shrink-0">{place.icon}</span>
                    <div>
                      <div className="font-sans text-xs text-white font-medium">{place.name}</div>
                      <div className="font-sans text-[10px] text-white/40">{place.distance}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
