import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Star } from 'lucide-react';

const features = [
  { icon: '🌊', label: 'Lake View Rooms' },
  { icon: '🏔️', label: 'Rooftop Terrace' },
  { icon: '☕', label: 'Free Breakfast' },
  { icon: '📍', label: 'Prime Lakeside' },
  { icon: '📶', label: 'Free WiFi' },
  { icon: '🚗', label: 'Airport Pickup' },
];

const heroImages = [
  'https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
  'https://images.pexels.com/photos/32778510/pexels-photo-32778510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
  'https://images.pexels.com/photos/19899428/pexels-photo-19899428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('trust');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Images with Ken Burns Effect */}
      {heroImages.map((img, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{
            opacity: i === currentImage ? 1 : 0,
            scale: i === currentImage ? 1.08 : 1.05,
          }}
          transition={{
            opacity: { duration: 1.5, ease: 'easeInOut' },
            scale: { duration: 8, ease: 'easeOut' },
          }}
        >
          <img
            src={img}
            alt="Urban Boutique Hotel Pokhara"
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}

      {/* Multi-layer Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#B89B5E] to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 flex flex-col min-h-screen">
        <div className="flex-1 flex flex-col justify-center">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-[#B89B5E]" />
            <span className="font-sans text-xs tracking-[0.4em] uppercase text-[#B89B5E] font-semibold">
              Lakeside • Pokhara, Nepal
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] tracking-tight max-w-4xl"
          >
            Experience{' '}
            <span className="italic text-[#D4B97A]">Boutique</span>{' '}
            Luxury in the{' '}
            <br className="hidden md:block" />
            Heart of{' '}
            <span className="italic text-[#D4B97A]">Pokhara</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-sans text-base md:text-lg text-white/75 mt-6 max-w-2xl leading-relaxed"
          >
            Wake up to breathtaking lake views, warm Nepalese hospitality, elegant modern rooms,
            and unforgettable moments near the peaceful shores of Phewa Lake.
          </motion.p>

          {/* Star Rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center gap-2 mt-6"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#B89B5E" className="text-[#B89B5E]" />
              ))}
            </div>
            <span className="font-sans text-xs text-white/60 tracking-wider">
              4.9/5 • Loved by 2,000+ Travelers
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <button
              onClick={() => {
                const el = document.getElementById('booking');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#B89B5E] text-white font-sans font-semibold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#9A7E48] hover:shadow-2xl hover:-translate-y-1"
            >
              Book Your Stay
              <span className="w-6 h-px bg-white group-hover:w-8 transition-all duration-300" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('rooms');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-white/50 text-white font-sans font-semibold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:border-white hover:bg-white/10 hover:-translate-y-1"
            >
              Explore Rooms
            </button>
          </motion.div>
        </div>

        {/* Feature Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-auto"
        >
          <div className="border-t border-white/15 pt-8">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                  className="flex flex-col items-center gap-2 text-center group cursor-default"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-lg transition-all duration-300 group-hover:bg-[#B89B5E]/40 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <span className="font-sans text-[10px] md:text-xs text-white/65 tracking-wider leading-tight">
                    {feature.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors duration-300"
        aria-label="Scroll down"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      {/* Image Dots */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`transition-all duration-300 ${
              i === currentImage
                ? 'w-6 h-1.5 bg-[#B89B5E]'
                : 'w-1.5 h-1.5 bg-white/40 rounded-full hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
