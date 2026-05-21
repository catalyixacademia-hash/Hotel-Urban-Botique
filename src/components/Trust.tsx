import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Award, MapPin, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: <Star size={24} fill="#B89B5E" className="text-[#B89B5E]" />,
    value: '4.9/5',
    label: 'Guest Rating',
    sub: 'Based on 2,000+ reviews',
  },
  {
    icon: <MapPin size={24} className="text-[#B89B5E]" />,
    value: '#1',
    label: 'Prime Location',
    sub: 'Lakeside Pokhara',
  },
  {
    icon: <Award size={24} className="text-[#B89B5E]" />,
    value: 'Top',
    label: 'Boutique Hotel',
    sub: 'Modern boutique experience',
  },
  {
    icon: <TrendingUp size={24} className="text-[#B89B5E]" />,
    value: '98%',
    label: 'Guest Satisfaction',
    sub: 'Would recommend us',
  },
];

const logos = [
  { name: 'TripAdvisor', emoji: '🏆' },
  { name: 'Booking.com', emoji: '🌐' },
  { name: 'Google', emoji: '⭐' },
  { name: 'Agoda', emoji: '🏅' },
  { name: 'Expedia', emoji: '✈️' },
];

export default function Trust() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="trust" ref={ref} className="py-20 bg-[#1E1E1E] relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, #B89B5E 0, #B89B5E 1px, transparent 0, transparent 50%)`,
          backgroundSize: '30px 30px',
        }} />
      </div>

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
              Trusted Worldwide
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-white"
          >
            Loved by Travelers from{' '}
            <span className="italic text-[#D4B97A]">Around the World</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-white/50 mt-4 max-w-2xl mx-auto leading-relaxed"
          >
            Guests consistently praise our peaceful atmosphere, breathtaking lake views,
            spacious rooms, and warm personalized hospitality.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group relative border border-white/8 p-6 md:p-8 text-center hover:border-[#B89B5E]/40 transition-all duration-500 cursor-default"
            >
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#B89B5E]/0 group-hover:border-[#B89B5E] transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#B89B5E]/0 group-hover:border-[#B89B5E] transition-all duration-500" />

              <div className="flex justify-center mb-3">{stat.icon}</div>
              <div className="font-serif text-3xl md:text-4xl text-white mb-1">{stat.value}</div>
              <div className="font-sans text-xs tracking-[0.2em] uppercase text-[#B89B5E] font-semibold mb-1">
                {stat.label}
              </div>
              <div className="font-sans text-xs text-white/40">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Platform logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-6 md:gap-12 pt-8 border-t border-white/10"
        >
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors duration-300">
              <span className="text-xl">{logo.emoji}</span>
              <span className="font-sans text-xs tracking-widest uppercase">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
