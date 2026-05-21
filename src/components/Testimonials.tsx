import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    country: 'United Kingdom',
    flag: '🇬🇧',
    rating: 5,
    title: 'Absolutely breathtaking lake views',
    review: 'The lake views from the balcony were absolutely stunning. Waking up every morning to see Phewa Lake with the Annapurna range in the background was an experience I will never forget. The rooms were modern, spotless, and incredibly comfortable. The staff made us feel genuinely welcomed throughout our stay.',
    stayType: 'Deluxe Lake View Room',
    stayDate: 'November 2024',
    avatar: '👩‍🦰',
  },
  {
    id: 2,
    name: 'Takeshi Yamamoto',
    country: 'Japan',
    flag: '🇯🇵',
    rating: 5,
    title: 'One of the best boutique stays in Pokhara',
    review: 'Perfect location, peaceful atmosphere, amazing rooftop terrace, and exceptional hospitality. The breakfast was fantastic and the staff went out of their way to help us plan our itinerary. I have stayed in many hotels across Asia but Urban Boutique Pokhara stands out for its genuine warmth and attention to detail.',
    stayType: 'Deluxe King Room',
    stayDate: 'October 2024',
    avatar: '👨‍💼',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    country: 'Spain',
    flag: '🇪🇸',
    rating: 5,
    title: 'Beautiful hotel with warm service',
    review: 'Everything felt thoughtfully designed — from breakfast to the room experience. The rooftop terrace is magical at sunset. The team helped us book paragliding and organized our entire adventure itinerary. We felt like royalty. Cannot recommend this hotel enough!',
    stayType: 'Superior Family Room',
    stayDate: 'December 2024',
    avatar: '👩‍🦱',
  },
  {
    id: 4,
    name: 'Michael Chen',
    country: 'Australia',
    flag: '🇦🇺',
    rating: 5,
    title: 'Premium boutique experience',
    review: 'Stayed here for our honeymoon and it was simply magical. The flower-decorated room, the rooftop dinner arrangement, the personalized attention — everything was exceptional. The views of the lake from our balcony were better than any photo could ever show. Worth every penny.',
    stayType: 'Deluxe Lake View Room',
    stayDate: 'January 2025',
    avatar: '👨‍🦲',
  },
  {
    id: 5,
    name: 'Anna Patel',
    country: 'India',
    flag: '🇮🇳',
    rating: 5,
    title: 'The perfect Pokhara retreat',
    review: 'Visited Pokhara three times and this was by far my best stay. Clean, luxurious, peaceful, and perfectly located. The breakfast spread is incredible. Room service was prompt. Staff remembered my name from day one. This hotel truly understands hospitality.',
    stayType: 'Deluxe King Room',
    stayDate: 'February 2025',
    avatar: '👩‍🦳',
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  const next = () => {
    setCurrent((current + 1) % testimonials.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  const t = testimonials[current];

  return (
    <section ref={ref} className="section-padding bg-[#E8DDCF] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
        <Quote size={256} className="text-[#B89B5E]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
              Guest Stories
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1E1E1E]"
          >
            What Our Guests{' '}
            <span className="italic text-[#2F4A45]">Are Saying</span>
          </motion.h2>
        </div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Large quote mark */}
          <div className="absolute -top-6 left-0 text-[#B89B5E]/20">
            <Quote size={80} fill="currentColor" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-12 shadow-lg relative"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#B89B5E" className="text-[#B89B5E]" />
                ))}
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl text-[#1E1E1E] mb-4 italic">
                "{t.title}"
              </h3>

              {/* Review */}
              <p className="font-sans text-base text-[#5a5a5a] leading-relaxed mb-8">
                {t.review}
              </p>

              {/* Divider */}
              <div className="w-12 h-px bg-[#B89B5E] mb-6" />

              {/* Guest info */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E8DDCF] rounded-full flex items-center justify-center text-2xl">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-sans font-semibold text-[#1E1E1E] text-sm">{t.name}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-sm">{t.flag}</span>
                      <span className="font-sans text-xs text-[#9a9a9a]">{t.country}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-sans text-xs text-[#B89B5E] font-semibold tracking-wide">{t.stayType}</div>
                  <div className="font-sans text-xs text-[#9a9a9a] mt-0.5">{t.stayDate}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setIsPaused(true); }}
                  className={`transition-all duration-300 ${
                    i === current
                      ? 'w-8 h-2 bg-[#B89B5E]'
                      : 'w-2 h-2 bg-[#C8B9A6] hover:bg-[#B89B5E] rounded-full'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 border border-[#C8B9A6] hover:border-[#1E1E1E] flex items-center justify-center transition-colors duration-200 hover:bg-[#1E1E1E] hover:text-white group"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 border border-[#C8B9A6] hover:border-[#1E1E1E] flex items-center justify-center transition-colors duration-200 hover:bg-[#1E1E1E] hover:text-white group"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Platform badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-12 pt-8 border-t border-[#C8B9A6]/40"
        >
          {[
            { name: 'TripAdvisor', rating: '4.9', emoji: '🏆' },
            { name: 'Booking.com', rating: '9.4', emoji: '🌐' },
            { name: 'Google Reviews', rating: '4.9', emoji: '⭐' },
          ].map((platform) => (
            <div key={platform.name} className="flex items-center gap-3 bg-white/60 px-5 py-3">
              <span className="text-xl">{platform.emoji}</span>
              <div>
                <div className="font-sans text-xs text-[#7a7a7a]">{platform.name}</div>
                <div className="font-sans font-bold text-[#1E1E1E] text-sm">{platform.rating}/5</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
