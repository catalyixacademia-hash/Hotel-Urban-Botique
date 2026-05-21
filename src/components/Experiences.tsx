import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const experiences = [
  {
    emoji: '🌊',
    image: 'https://images.pexels.com/photos/33269874/pexels-photo-33269874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'Phewa Lake',
    tagline: 'Peaceful boating & sunset experiences',
    description: 'Glide across the serene waters of Phewa Lake as the Annapurna range reflects in the mirror-like surface. A quintessential Pokhara experience.',
    distance: '10 min walk',
    highlight: 'Iconic',
  },
  {
    emoji: '⛩️',
    image: 'https://images.pexels.com/photos/32983716/pexels-photo-32983716.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'Tal Barahi Temple',
    tagline: 'Sacred island temple in the lake',
    description: 'Visit the sacred two-story pagoda temple located on a small island in Phewa Lake, accessible by colorful local rowing boats.',
    distance: '15 min walk',
    highlight: 'Cultural',
  },
  {
    emoji: '🕊️',
    image: 'https://images.pexels.com/photos/15280106/pexels-photo-15280106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'World Peace Pagoda',
    tagline: 'Panoramic mountain & lake views',
    description: 'Hike or drive to the iconic white stupa perched atop a forested hill, offering breathtaking 360° views of Pokhara and the Himalayas.',
    distance: '30 min drive',
    highlight: 'Must-Visit',
  },
  {
    emoji: '🌊',
    image: 'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'Davis Falls',
    tagline: "One of Pokhara's iconic natural wonders",
    description: "Experience the dramatic underground waterfall that disappears into a deep gorge. One of Pokhara's most unique and powerful natural attractions.",
    distance: '20 min drive',
    highlight: 'Natural',
  },
  {
    emoji: '🪂',
    image: 'https://images.pexels.com/photos/19899428/pexels-photo-19899428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'Paragliding',
    tagline: 'World-famous Pokhara paragliding',
    description: "Soar above Phewa Lake with the Annapurna range as your backdrop. Pokhara is one of the world's top paragliding destinations with year-round flying.",
    distance: '20 min drive',
    highlight: 'Adventure',
  },
  {
    emoji: '🍜',
    image: 'https://images.pexels.com/photos/15534874/pexels-photo-15534874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    title: 'Lakeside Dining',
    tagline: "Explore Pokhara's vibrant food culture",
    description: 'Discover an incredible array of cafes, restaurants, and rooftop bars along Lakeside. From traditional dal bhat to international cuisine — all within walking distance.',
    distance: '2 min walk',
    highlight: 'Culinary',
  },
];

const highlightColors: Record<string, string> = {
  'Iconic': '#B89B5E',
  'Cultural': '#7a6a4a',
  'Must-Visit': '#2F4A45',
  'Natural': '#3a6a3a',
  'Adventure': '#4a3a6a',
  'Culinary': '#6a3a3a',
};

export default function Experiences() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="experiences" ref={ref} className="section-padding bg-[#1E1E1E] relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/32778510/pexels-photo-32778510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#1E1E1E]/80" />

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
              Local Experiences
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
          >
            Discover the Beauty of{' '}
            <span className="italic text-[#D4B97A]">Pokhara</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-white/50 mt-4 max-w-2xl mx-auto"
          >
            From peaceful lakeside mornings to unforgettable Himalayan adventures,
            experience the best of Nepal just moments from your stay.
          </motion.p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group relative overflow-hidden cursor-default"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />

                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 font-sans text-[10px] tracking-[0.25em] uppercase font-semibold text-white"
                  style={{ backgroundColor: highlightColors[exp.highlight] || '#B89B5E' }}
                >
                  {exp.highlight}
                </div>

                {/* Distance */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1">
                  <span className="text-[10px]">📍</span>
                  <span className="font-sans text-[10px] text-white">{exp.distance}</span>
                </div>

                {/* Title on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl text-white">{exp.title}</h3>
                  <p className="font-sans text-xs text-white/70 mt-1">{exp.tagline}</p>
                </div>
              </div>

              {/* Content */}
              <div className="bg-[#2a2a2a] p-5 group-hover:bg-[#2F4A45]/60 transition-colors duration-500">
                <p className="font-sans text-sm text-white/60 leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex items-center gap-2 mt-4 text-[#B89B5E] group-hover:gap-4 transition-all duration-300">
                  <span className="font-sans text-xs font-semibold tracking-wider uppercase">Learn More</span>
                  <ArrowRight size={14} />
                </div>
              </div>

              {/* Gold accent line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B89B5E] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="font-sans text-sm text-white/40 mb-6">
            Our concierge team can arrange all local experiences and adventures for you.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 px-10 py-4 border border-[#B89B5E] text-[#B89B5E] font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#B89B5E] hover:text-white transition-all duration-300 hover:-translate-y-1"
          >
            Ask Our Concierge
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
