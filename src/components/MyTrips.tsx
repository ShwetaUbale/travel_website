import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { destinations } from '../data/destinations';
import type { Booking } from '../types';
import BoardingPass from './BoardingPass';

interface Props {
  bookings: Booking[];
  onClose: () => void;
  onCancel: (id: string) => void;
}

export default function MyTrips({ bookings, onClose, onCancel }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="drawer-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.aside
        className="drawer"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
        aria-label="My trips"
      >
        <header className="drawer__head">
          <h3>🎫 My Trips</h3>
          <button className="modal__close modal__close--static" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>

        {bookings.length === 0 ? (
          <div className="drawer__empty">
            <motion.div
              className="drawer__empty-icon"
              animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              🧳
            </motion.div>
            <p>No trips yet. Your suitcase is waiting!</p>
            <a href="#book" className="btn btn--primary" onClick={onClose}>
              Book your first trip
            </a>
          </div>
        ) : (
          <ul className="drawer__list">
            <AnimatePresence initial={false}>
              {bookings.map((b, i) => {
                const d = destinations.find((x) => x.id === b.destinationId);
                if (!d) return null;
                return (
                  <motion.li
                    key={b.id}
                    layout
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: i * 0.06 } }}
                    exit={{ opacity: 0, x: 120, height: 0, marginBottom: 0 }}
                  >
                    <BoardingPass
                      compact
                      destination={d}
                      name={b.name}
                      from={b.from}
                      date={b.date}
                      travellers={b.travellers}
                      travelClass={b.travelClass}
                      total={b.total}
                      bookingId={b.id}
                    />
                    <button
                      className="link-btn"
                      onClick={() => {
                        if (confirm(`Cancel booking ${b.id} to ${d.name}?`)) onCancel(b.id);
                      }}
                    >
                      Cancel booking
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
        <p className="drawer__note">Bookings are saved in this browser only.</p>
      </motion.aside>
    </motion.div>
  );
}
