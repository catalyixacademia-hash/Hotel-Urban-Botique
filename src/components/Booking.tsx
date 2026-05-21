import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, MessageSquare, ChevronDown, CheckCircle, Shield, Clock, Star } from 'lucide-react';

const roomTypes = [
  'Deluxe King Room',
  'Deluxe Lake View Room',
  'Deluxe Twin Room',
  'Superior Family Room',
];

const guestOptions = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests'];

export default function Booking() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({
    checkin: '',
    checkout: '',
    guests: '',
    roomType: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello! I'd like to book a room at Urban Boutique Hotel Pokhara.\n\nCheck-in: ${formData.checkin || 'TBD'}\nCheck-out: ${formData.checkout || 'TBD'}\nGuests: ${formData.guests || 'TBD'}\nRoom Type: ${formData.roomType || 'TBD'}\nName: ${formData.firstName} ${formData.lastName}`
    );
    window.open(`https://wa.me/97761590211?text=${msg}`, '_blank');
  };

  return (
    <section id="booking" ref={ref} className="section-padding bg-[#F8F7F4] relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-8"
          style={{ opacity: 0.06 }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
              Reservations
            </span>
            <div className="w-8 h-px bg-[#B89B5E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1E1E1E]"
          >
            Reserve Your{' '}
            <span className="italic text-[#2F4A45]">Boutique Escape</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base text-[#7a7a7a] mt-4 max-w-2xl mx-auto"
          >
            Experience elegant comfort and warm Nepalese hospitality in the heart of Pokhara.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 bg-white shadow-xl p-8 md:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 bg-[#2F4A45]/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-[#2F4A45]" />
                </div>
                <h3 className="font-serif text-2xl text-[#1E1E1E] mb-2">Reservation Received!</h3>
                <p className="font-sans text-sm text-[#7a7a7a] max-w-sm">
                  Thank you! Our team will contact you within 2 hours to confirm your booking.
                </p>
                <div className="mt-4 font-sans text-xs text-[#B89B5E]">
                  A confirmation email will be sent to {formData.email}
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="font-sans text-xs tracking-[0.2em] uppercase text-[#B89B5E] font-semibold mb-2">
                  Stay Details
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                      Check-in Date *
                    </label>
                    <div className="relative">
                      <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89B5E]" />
                      <input
                        type="date"
                        name="checkin"
                        required
                        value={formData.checkin}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm text-[#1E1E1E] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                      Check-out Date *
                    </label>
                    <div className="relative">
                      <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89B5E]" />
                      <input
                        type="date"
                        name="checkout"
                        required
                        value={formData.checkout}
                        onChange={handleChange}
                        min={formData.checkin || new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm text-[#1E1E1E] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Guests & Room */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                      Guests *
                    </label>
                    <div className="relative">
                      <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89B5E]" />
                      <select
                        name="guests"
                        required
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-10 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm text-[#1E1E1E] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200 appearance-none"
                      >
                        <option value="">Select guests</option>
                        {guestOptions.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B89B5E] pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                      Room Type *
                    </label>
                    <div className="relative">
                      <select
                        name="roomType"
                        required
                        value={formData.roomType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm text-[#1E1E1E] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200 appearance-none"
                      >
                        <option value="">Select room</option>
                        {roomTypes.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B89B5E] pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E8DDCF] pt-6">
                  <div className="font-sans text-xs tracking-[0.2em] uppercase text-[#B89B5E] font-semibold mb-4">
                    Contact Information
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm placeholder-[#C8B9A6] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        placeholder="Smith"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm placeholder-[#C8B9A6] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm placeholder-[#C8B9A6] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+977 980 000 0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm placeholder-[#C8B9A6] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block font-sans text-xs text-[#7a7a7a] mb-2 uppercase tracking-wider">
                      Special Requests
                    </label>
                    <div className="relative">
                      <MessageSquare size={14} className="absolute left-3 top-3 text-[#B89B5E]" />
                      <textarea
                        name="requests"
                        rows={3}
                        placeholder="Early check-in, airport pickup, room preferences, dietary requirements..."
                        value={formData.requests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-[#E8DDCF] bg-[#F8F7F4] font-sans text-sm placeholder-[#C8B9A6] focus:outline-none focus:border-[#B89B5E] transition-colors duration-200 resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-[#1E1E1E] text-white font-sans font-semibold text-xs tracking-[0.25em] uppercase hover:bg-[#2F4A45] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Request Reservation
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#1ebc59] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span className="text-base">💬</span>
                    WhatsApp
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Sidebar Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Best Rate Badge */}
            <div className="bg-[#1E1E1E] p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Shield size={20} className="text-[#B89B5E]" />
                <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold">
                  Best Rate Guarantee
                </span>
              </div>
              <p className="font-sans text-sm text-white/70 leading-relaxed">
                Book directly with us and receive the lowest available rate — guaranteed.
              </p>
            </div>

            {/* Cancellation */}
            <div className="bg-white p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle size={20} className="text-[#2F4A45]" />
                <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#2F4A45] font-semibold">
                  Free Cancellation
                </span>
              </div>
              <p className="font-sans text-sm text-[#7a7a7a] leading-relaxed">
                Cancel free of charge up to 48 hours before your arrival date.
              </p>
            </div>

            {/* Response time */}
            <div className="bg-white p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={20} className="text-[#B89B5E]" />
                <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#B89B5E] font-semibold">
                  Fast Confirmation
                </span>
              </div>
              <p className="font-sans text-sm text-[#7a7a7a] leading-relaxed">
                Our team confirms all reservations within 2 hours of receipt.
              </p>
            </div>

            {/* Rating */}
            <div className="bg-[#2F4A45] p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Star size={20} fill="#D4B97A" className="text-[#D4B97A]" />
                <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#D4B97A] font-semibold">
                  4.9/5 Guest Rating
                </span>
              </div>
              <p className="font-sans text-sm text-white/70 leading-relaxed">
                Over 2,000 guests have rated us excellent. Join our community of happy travelers.
              </p>
            </div>

            {/* Contact Card */}
            <div className="bg-[#E8DDCF] p-6">
              <div className="font-sans text-xs tracking-[0.2em] uppercase text-[#B89B5E] font-semibold mb-4">
                Need Help?
              </div>
              <div className="space-y-3">
                <a href="tel:+97761590211" className="flex items-center gap-3 font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200">
                  📞 +977 61-590211
                </a>
                <a href="tel:+97761590212" className="flex items-center gap-3 font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200">
                  📞 +977 61-590212
                </a>
                <a href="mailto:info@urbanboutiquepokhara.com" className="flex items-center gap-3 font-sans text-sm text-[#1E1E1E] hover:text-[#B89B5E] transition-colors duration-200 break-all">
                  ✉️ info@urbanboutiquepokhara.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
