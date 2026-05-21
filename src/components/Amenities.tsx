import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Wifi, Coffee, Car, Clock, Utensils, Waves, ParkingSquare,
  MapPin, Users, Wind, Sparkles, ChevronUp
} from 'lucide-react';

const amenities = [
  { icon: <Waves size={26} />, title: 'Rooftop Terrace', desc: 'Panoramic lake & mountain views from our signature rooftop' },
  { icon: <Wifi size={26} />, title: 'Free High-Speed WiFi', desc: 'Lightning-fast connectivity throughout the entire property' },
  { icon: <Coffee size={26} />, title: 'Complimentary Breakfast', desc: 'Start every morning with a fresh, curated breakfast spread' },
  { icon: <Car size={26} />, title: 'Airport Pickup', desc: 'Comfortable transfers from Pokhara Airport on request' },
  { icon: <Clock size={26} />, title: '24/7 Front Desk', desc: 'Round-the-clock assistance for all your needs' },
  { icon: <Utensils size={26} />, title: 'Room Service', desc: 'In-room dining available throughout the day' },
  { icon: <ParkingSquare size={26} />, title: 'Free Parking', desc: 'Complimentary on-site parking for all guests' },
  { icon: <Utensils size={26} />, title: 'Restaurant & Lounge', desc: 'Savor Nepalese and international cuisine on-site' },
  { icon: <MapPin size={26} />, title: 'Travel Assistance', desc: 'Expert local tour planning and activity booking' },
  { icon: <Waves size={26} />, title: 'Balcony Rooms', desc: 'Private balconies with breathtaking scenic views' },
  { icon: <Users size={26} />, title: 'Family-Friendly', desc: 'Spacious rooms and facilities for family stays' },
  { icon: <ChevronUp size={26} />, title: 'Elevator Access', desc: 'Convenient lift access to all guest floors' },
  { icon: <Sparkles size={26} />, title: 'Daily Housekeeping', desc: 'Meticulous room preparation and turndown service' },
  { icon: <Wind size={26} />, title: 'Air Conditioning', desc: 'Climate-controlled comfort in every room' },
];

export default function Amenities() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="amenities" ref={ref} className="section-padding bg-[#1E1E1E] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#B89B5E]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2F4A45]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B89B5E]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B89B5E]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
              Premium Amenities
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
          >
            Every Comfort,{' '}
            <span className="italic text-[#D4B97A]">Thoughtfully</span>{' '}
            Curated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-white/50 mt-4 max-w-xl mx-auto"
          >
            From sunrise to sunset, we've thoughtfully curated every amenity
            to elevate your Pokhara experience.
          </motion.p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-px bg-white/5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
          {amenities.map((amenity, i) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * i }}
              className="group relative bg-[#1E1E1E] p-6 md:p-8 flex flex-col items-center text-center hover:bg-[#2F4A45]/30 transition-all duration-500 cursor-default"
            >
              {/* Gold glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-[#B89B5E]/10 to-transparent" />
              </div>

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center text-[#B89B5E]/70 group-hover:text-[#D4B97A] transition-all duration-300 group-hover:scale-110 mb-4 relative">
                {amenity.icon}
                <div className="absolute inset-0 bg-[#B89B5E]/10 rounded-full opacity-0 group-hover:opacity-100 blur-lg transition-all duration-300" />
              </div>

              {/* Title */}
              <div className="font-sans text-xs font-semibold tracking-wide text-white/80 group-hover:text-white transition-colors duration-300 leading-tight">
                {amenity.title}
              </div>

              {/* Desc on hover */}
              <div className="font-sans text-[10px] text-white/0 group-hover:text-white/50 transition-all duration-300 mt-2 leading-relaxed">
                {amenity.desc}
              </div>

              {/* Gold bottom accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#B89B5E] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 relative overflow-hidden"
        >
          <div className="bg-[#2F4A45] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-sans text-xs tracking-[0.3em] uppercase text-[#B89B5E] font-semibold mb-2">
                Exclusive Offer
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-white">
                Best Rate Guarantee
              </h3>
              <p className="font-sans text-sm text-white/60 mt-2">
                Book directly with us and receive the best available rate — always.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('booking');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-[#B89B5E] text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#9A7E48] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Book Directly
              </button>
              <a
                href="https://wa.me/97761590211"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/30 text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:border-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
