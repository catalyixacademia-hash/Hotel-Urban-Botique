import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Experiences from './components/Experiences';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import CinematicDivider from './components/CinematicDivider';

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Manrope', sans-serif" }}>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <About />

        <CinematicDivider
          image="https://images.pexels.com/photos/15280106/pexels-photo-15280106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1920"
          quote="Where the mountains touch the sky and the lake mirrors eternity"
          author="Urban Boutique Hotel — Pokhara"
          overlay="bg-black/50"
        />

        <Rooms />
        <Amenities />

        <CinematicDivider
          image="https://images.pexels.com/photos/19899428/pexels-photo-19899428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1920"
          quote="Every sunrise over Phewa Lake is a masterpiece. Wake up to yours."
          author="Urban Boutique — Lakeside Pokhara"
          overlay="bg-[#1E1E1E]/60"
        />

        <Gallery />
        <Experiences />
        <Testimonials />
        <Booking />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
