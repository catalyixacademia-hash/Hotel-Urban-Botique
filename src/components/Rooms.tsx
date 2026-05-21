import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Wifi, Coffee, Monitor, Wind, Bath, ChevronRight, Star } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: 'Deluxe King Room',
    tagline: 'Ideal for couples and luxury travelers',
    description: 'Immerse yourself in refined comfort with our Deluxe King Room, featuring a plush king bed, modern amenities, and an elegant private balcony with sweeping views.',
    image: 'https://images.pexels.com/photos/7746092/pexels-photo-7746092.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    price: 'NPR 8,500',
    priceNote: 'per night',
    occupancy: '2 Guests',
    size: '35 m²',
    badge: 'Most Popular',
    badgeColor: '#B89B5E',
    amenities: ['King Bed', 'Balcony Views', 'Air Conditioning', 'Free WiFi', 'Smart TV', 'Tea & Coffee', 'Luxury Bath'],
  },
  {
    id: 2,
    name: 'Deluxe Lake View Room',
    tagline: 'Premium room with breathtaking Phewa Lake views',
    description: 'Our premier room category offers an unobstructed balcony panorama of Phewa Lake and the Annapurna range. A truly cinematic Pokhara experience.',
    image: 'https://images.pexels.com/photos/8134775/pexels-photo-8134775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    price: 'NPR 11,000',
    priceNote: 'per night',
    occupancy: '2 Guests',
    size: '40 m²',
    badge: 'Lake View',
    badgeColor: '#2F4A45',
    amenities: ['King/Twin Bed', 'Lake View Balcony', 'Air Conditioning', 'Free WiFi', 'Smart TV', 'Minibar', 'Luxury Bath'],
  },
  {
    id: 3,
    name: 'Deluxe Twin Room',
    tagline: 'Perfect for friends and business travelers',
    description: 'Thoughtfully designed for companionship and productivity, our Deluxe Twin Room offers two premium single beds, workspace, and all modern comforts.',
    image: 'https://images.pexels.com/photos/6466236/pexels-photo-6466236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    price: 'NPR 7,500',
    priceNote: 'per night',
    occupancy: '2 Guests',
    size: '32 m²',
    badge: 'Best Value',
    badgeColor: '#7a6a4a',
    amenities: ['Twin Beds', 'City Views', 'Air Conditioning', 'Free WiFi', 'Work Desk', 'Tea & Coffee', 'Luxury Bath'],
  },
  {
    id: 4,
    name: 'Superior Family Room',
    tagline: 'Spacious modern suite for the whole family',
    description: 'Our largest offering, the Superior Family Room provides generous space, flexible bed configurations, and premium amenities for a complete family retreat in Pokhara.',
    image: 'https://images.pexels.com/photos/14750392/pexels-photo-14750392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    price: 'NPR 14,000',
    priceNote: 'per night',
    occupancy: '4 Guests',
    size: '55 m²',
    badge: 'Family Suite',
    badgeColor: '#4a2f2f',
    amenities: ['King + Twin Beds', 'Mountain Views', 'Air Conditioning', 'Free WiFi', 'Smart TV', 'Lounge Area', 'Luxury Bath'],
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  'King Bed': <span>🛏️</span>,
  'Twin Beds': <span>🛏️</span>,
  'King + Twin Beds': <span>🛏️</span>,
  'King/Twin Bed': <span>🛏️</span>,
  'Balcony Views': <span>🌄</span>,
  'Lake View Balcony': <span>🌊</span>,
  'City Views': <span>🏙️</span>,
  'Mountain Views': <span>🏔️</span>,
  'Air Conditioning': <Wind size={13} className="text-[#B89B5E]" />,
  'Free WiFi': <Wifi size={13} className="text-[#B89B5E]" />,
  'Smart TV': <Monitor size={13} className="text-[#B89B5E]" />,
  'Tea & Coffee': <Coffee size={13} className="text-[#B89B5E]" />,
  'Minibar': <span>🍾</span>,
  'Work Desk': <span>💼</span>,
  'Lounge Area': <span>🛋️</span>,
  'Luxury Bath': <Bath size={13} className="text-[#B89B5E]" />,
};

export default function Rooms() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });


  const handleBookRoom = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rooms" ref={ref} className="section-padding bg-[#F8F7F4]">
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
              Rooms & Suites
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1E1E1E]"
          >
            Find Your{' '}
            <span className="italic text-[#2F4A45]">Perfect Stay</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base text-[#7a7a7a] mt-4 max-w-2xl mx-auto"
          >
            Choose from beautifully designed rooms crafted for comfort, relaxation,
            and unforgettable Pokhara experiences.
          </motion.p>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}

              className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64 md:h-72">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1.5 text-white font-sans text-[10px] tracking-[0.25em] uppercase font-semibold"
                  style={{ backgroundColor: room.badgeColor }}
                >
                  {room.badge}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1">
                  <Star size={11} fill="white" className="text-white" />
                  <span className="font-sans text-xs text-white font-semibold">4.9</span>
                </div>

                {/* Quick stats overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-4">
                  <div className="flex items-center gap-1.5 text-white">
                    <Users size={12} />
                    <span className="font-sans text-xs">{room.occupancy}</span>
                  </div>
                  <div className="text-white">
                    <span className="font-sans text-xs">{room.size}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="font-sans text-xs tracking-[0.3em] uppercase text-[#B89B5E] font-semibold mb-2">
                  {room.tagline}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-[#1E1E1E] mb-3">
                  {room.name}
                </h3>
                <p className="font-sans text-sm text-[#7a7a7a] leading-relaxed mb-5">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-1.5 bg-[#F8F7F4] px-3 py-1.5 text-[#5a5a5a]"
                    >
                      {amenityIcons[amenity] || null}
                      <span className="font-sans text-[11px]">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E8DDCF]">
                  <div>
                    <div className="font-sans text-xs text-[#9a9a9a] mb-0.5">Starting from</div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-2xl text-[#1E1E1E] font-semibold">{room.price}</span>
                      <span className="font-sans text-xs text-[#9a9a9a]">/{room.priceNote}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleBookRoom}
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-[#1E1E1E] text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#B89B5E] hover:-translate-y-0.5"
                  >
                    Book Now
                    <ChevronRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="font-sans text-sm text-[#7a7a7a] mb-4">
            Need help choosing? Contact our team for personalized recommendations.
          </p>
          <a
            href="https://wa.me/97761590211"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-sm text-[#2F4A45] hover:text-[#B89B5E] transition-colors duration-300 font-semibold"
          >
            <span>💬</span>
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
