import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Eye, MapPin, Sparkles, Sun } from 'lucide-react';

const highlights = [
  { icon: <Heart size={18} className="text-[#B89B5E]" />, label: 'Personalized Hospitality', desc: 'Every guest is treated like family with thoughtful, attentive service.' },
  { icon: <Eye size={18} className="text-[#B89B5E]" />, label: 'Elegant Lake-View Rooms', desc: 'Wake up to stunning Phewa Lake and Himalayan mountain panoramas.' },
  { icon: <MapPin size={18} className="text-[#B89B5E]" />, label: 'Central Yet Peaceful', desc: 'Located in Lakeside — steps from cafes, shops, and attractions.' },
  { icon: <Sparkles size={18} className="text-[#B89B5E]" />, label: 'Modern Boutique Comfort', desc: 'Thoughtfully designed interiors blending Nepalese art with modern luxury.' },
  { icon: <Sun size={18} className="text-[#B89B5E]" />, label: 'Rooftop Relaxation', desc: 'Our signature rooftop terrace offers 360° views of lake and mountains.' },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="section-padding bg-[#F8F7F4] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle, #B89B5E 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative overflow-hidden group">
              <img
                src="https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600"
                alt="Phewa Lake Pokhara"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Small overlay image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -bottom-8 -right-6 md:-right-10 w-48 md:w-64 h-40 md:h-52 border-4 border-[#F8F7F4] overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.pexels.com/photos/28277464/pexels-photo-28277464.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=350"
                alt="Himalayan Mountains"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute top-6 -left-4 md:-left-8 bg-[#1E1E1E] text-white p-4 md:p-6 shadow-2xl"
            >
              <div className="font-serif text-3xl md:text-4xl text-[#B89B5E]">10+</div>
              <div className="font-sans text-xs text-white/60 tracking-wider mt-1">Years of</div>
              <div className="font-sans text-xs text-white/60 tracking-wider">Excellence</div>
            </motion.div>

            {/* Gold line accent */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-[#B89B5E]" />
          </motion.div>

          {/* Right: Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
            className="pt-8 lg:pt-0 pb-8 lg:pb-0"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#B89B5E]" />
              <span className="font-sans text-xs tracking-[0.4em] uppercase text-[#B89B5E] font-semibold">
                Our Story
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-5xl text-[#1E1E1E] leading-tight mb-6">
              A Boutique Escape{' '}
              <span className="italic text-[#2F4A45]">Crafted for</span>{' '}
              Comfort & Connection
            </h2>

            <p className="font-sans text-base text-[#5a5a5a] leading-relaxed mb-4">
              Nestled in the vibrant Lakeside area of Pokhara, Urban Boutique Hotel offers
              a refined hospitality experience inspired by Nepal's warmth, nature, and tranquility.
            </p>
            <p className="font-sans text-base text-[#5a5a5a] leading-relaxed mb-8">
              Designed for travelers seeking both adventure and relaxation, the hotel blends
              modern comfort with peaceful lake-view living. Whether enjoying sunrise from your
              balcony, relaxing on the rooftop terrace, or exploring the beauty of Pokhara
              just minutes away, every stay is designed to feel personal, calm, and memorable.
            </p>

            {/* Highlights */}
            <div className="space-y-4 mb-10">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-9 h-9 bg-[#B89B5E]/10 flex items-center justify-center mt-0.5 group-hover:bg-[#B89B5E]/20 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-sans text-sm font-semibold text-[#1E1E1E] mb-0.5">{item.label}</div>
                    <div className="font-sans text-xs text-[#7a7a7a] leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('booking');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-3 px-10 py-4 bg-[#1E1E1E] text-white font-sans font-semibold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#2F4A45] hover:-translate-y-1 hover:shadow-xl"
            >
              Reserve Your Stay
              <span className="w-6 h-px bg-[#B89B5E] group-hover:w-8 transition-all duration-300" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
