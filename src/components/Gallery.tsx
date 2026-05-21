import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Exterior',
    caption: 'Aerial view of Phewa Lake & Himalayas, Pokhara',
    size: 'large',
  },
  {
    src: 'https://images.pexels.com/photos/7746092/pexels-photo-7746092.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/7746092/pexels-photo-7746092.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Rooms',
    caption: 'Deluxe King Room – modern boutique interior',
    size: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/31665649/pexels-photo-31665649.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/31665649/pexels-photo-31665649.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Rooftop',
    caption: 'Rooftop terrace with mountain views',
    size: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/34765416/pexels-photo-34765416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/34765416/pexels-photo-34765416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Views',
    caption: 'Machapuchare peak framed in flowers – Pokhara',
    size: 'large',
  },
  {
    src: 'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Lakeside',
    caption: 'Colorful boats on Phewa Lake',
    size: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/8134775/pexels-photo-8134775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/8134775/pexels-photo-8134775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Rooms',
    caption: 'Deluxe Lake View Room – premium interiors',
    size: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/15534874/pexels-photo-15534874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/15534874/pexels-photo-15534874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Lakeside',
    caption: 'Wooden boats on Phewa Lake at dawn',
    size: 'large',
  },
  {
    src: 'https://images.pexels.com/photos/28277464/pexels-photo-28277464.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/28277464/pexels-photo-28277464.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Views',
    caption: 'Snow-capped Himalayan peak at sunset',
    size: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/19899428/pexels-photo-19899428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200',
    thumb: 'https://images.pexels.com/photos/19899428/pexels-photo-19899428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    category: 'Sunrise',
    caption: 'Sunrise over Machapuchare Mountain',
    size: 'small',
  },
];

const categories = ['All', 'Exterior', 'Rooms', 'Rooftop', 'Views', 'Lakeside', 'Sunrise'];

export default function Gallery() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.classList.add('overflow-hidden');
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.classList.remove('overflow-hidden');
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
    }
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  };

  return (
    <section id="gallery" ref={ref} className="section-padding bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-[#B89B5E]" />
            <span className="font-sans text-xs tracking-[0.4em] uppercase text-[#B89B5E] font-semibold">
              Visual Journey
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1E1E1E]"
          >
            Experience Through{' '}
            <span className="italic text-[#2F4A45]">Every Frame</span>
          </motion.h2>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-xs tracking-[0.2em] uppercase px-5 py-2.5 transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#1E1E1E] text-white'
                  : 'bg-transparent border border-[#C8B9A6] text-[#5a5a5a] hover:border-[#1E1E1E] hover:text-[#1E1E1E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence>
            {filtered.map((image, i) => (
              <motion.div
                key={image.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => openLightbox(i)}
                className="gallery-item relative overflow-hidden cursor-pointer break-inside-avoid mb-4 group"
              >
                <img
                  src={image.thumb}
                  alt={image.caption}
                  className="w-full object-cover"
                  style={{ minHeight: image.size === 'large' ? '280px' : '200px' }}
                />
                {/* Overlay */}
                <div className="gallery-overlay absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-400 flex flex-col justify-end p-5">
                  <div className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B89B5E] mb-1">
                    {image.category}
                  </div>
                  <div className="font-sans text-sm text-white">{image.caption}</div>
                </div>
                {/* Zoom icon */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={14} className="text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-60 w-10 h-10 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
            >
              <X size={20} className="text-white" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
            >
              <ChevronLeft size={24} className="text-white" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[85vh] mx-16 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].caption}
                className="max-w-full max-h-[75vh] object-contain"
              />
              <div className="mt-4 text-center">
                <div className="font-sans text-xs tracking-[0.3em] uppercase text-[#B89B5E] mb-1">
                  {filtered[lightboxIndex].category}
                </div>
                <div className="font-sans text-sm text-white/70">
                  {filtered[lightboxIndex].caption}
                </div>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
            >
              <ChevronRight size={24} className="text-white" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-xs text-white/40">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
