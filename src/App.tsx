import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Destinations from './components/Destinations';
import DestinationModal from './components/DestinationModal';
import Experiences from './components/Experiences';
import Stats from './components/Stats';
import BookingSection from './components/BookingSection';
import Testimonials from './components/Testimonials';
import MyTrips from './components/MyTrips';
import Footer from './components/Footer';
import { destinations } from './data/destinations';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Booking, Destination } from './types';

export default function App() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [bookingDestId, setBookingDestId] = useState(destinations[0].id);
  const [bookings, setBookings] = useLocalStorage<Booking[]>('wanderloom.bookings', []);
  const [tripsOpen, setTripsOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const startBooking = (id: string) => {
    setBookingDestId(id);
    setSelected(null);
    requestAnimationFrame(() =>
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }),
    );
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Navbar tripCount={bookings.length} onOpenTrips={() => setTripsOpen(true)} />
      <main>
        <Hero onSearch={startBooking} />
        <Marquee />
        <Destinations onOpen={setSelected} onBook={startBooking} />
        <Experiences />
        <Stats />
        <BookingSection
          destinationId={bookingDestId}
          onDestinationChange={setBookingDestId}
          onConfirm={(b) => setBookings((prev) => [b, ...prev])}
          onViewTrips={() => setTripsOpen(true)}
        />
        <Testimonials />
      </main>
      <Footer />

      <AnimatePresence>
        {selected && (
          <DestinationModal
            key={selected.id}
            destination={selected}
            onClose={() => setSelected(null)}
            onBook={() => startBooking(selected.id)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {tripsOpen && (
          <MyTrips
            bookings={bookings}
            onClose={() => setTripsOpen(false)}
            onCancel={(id) => setBookings((prev) => prev.filter((b) => b.id !== id))}
          />
        )}
      </AnimatePresence>
    </>
  );
}
