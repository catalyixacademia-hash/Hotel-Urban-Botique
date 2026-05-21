import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Props {
  image: string;
  quote: string;
  author: string;
  overlay?: string;
}

export default function CinematicDivider({ image, quote, author, overlay = 'bg-black/55' }: Props) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div
      ref={ref}
      className="relative h-64 md:h-80 overflow-hidden"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className={`absolute inset-0 ${overlay}`} />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="w-12 h-px bg-[#B89B5E] mx-auto mb-6" />
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-white italic leading-relaxed max-w-3xl">
            "{quote}"
          </blockquote>
          <div className="w-8 h-px bg-[#B89B5E] mx-auto mt-6 mb-4" />
          <cite className="font-sans text-xs text-[#B89B5E] tracking-[0.3em] uppercase not-italic font-semibold">
            {author}
          </cite>
        </motion.div>
      </div>
    </div>
  );
}
