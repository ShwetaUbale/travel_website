import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';

const stories = [
  {
    quote:
      'The Kerala houseboat night was pure magic. Everything was planned down to the chai stops. I didn’t have to think once.',
    name: 'Priya & Karan',
    trip: 'Kerala Backwaters',
    emoji: '🛶',
  },
  {
    quote:
      'Booked Santorini for our anniversary in five minutes. The live boarding pass got my partner excited before we even packed!',
    name: 'Rohan M.',
    trip: 'Santorini, Greece',
    emoji: '🌅',
  },
  {
    quote:
      'Ladakh by road with friends. The team handled permits, acclimatisation days and the best momos in Leh.',
    name: 'The Bengaluru Bikers',
    trip: 'Ladakh',
    emoji: '🏍️',
  },
  {
    quote: 'Kyoto in autumn was unreal. The tea ceremony recommendation alone was worth it.',
    name: 'Ananya S.',
    trip: 'Kyoto, Japan',
    emoji: '🍁',
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % stories.length), 5500);
    return () => clearInterval(t);
  }, []);

  const s = stories[i];

  return (
    <section className="section stories" id="stories">
      <Reveal className="section__head">
        <p className="eyebrow eyebrow--dark">Traveller stories</p>
        <h2 className="section__title">
          Postcards from <em>our people</em>
        </h2>
      </Reveal>

      <div className="stories__stage">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            className="postcard"
            initial={{ opacity: 0, rotate: -6, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, rotate: i % 2 ? 1.5 : -1.5, y: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 8, y: -40, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          >
            <span className="postcard__stamp">{s.emoji}</span>
            <p>“{s.quote}”</p>
            <footer>
              <strong>{s.name}</strong>
              <span>{s.trip}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="stories__dots">
          {stories.map((st, n) => (
            <button
              key={st.name}
              className={n === i ? 'is-active' : ''}
              onClick={() => setI(n)}
              aria-label={`Story ${n + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
