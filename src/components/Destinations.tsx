import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { destinations, formatINR } from '../data/destinations';
import type { Destination, Region } from '../types';
import Reveal from './Reveal';

type Filter = 'all' | Region;

interface Props {
  onOpen: (d: Destination) => void;
  onBook: (id: string) => void;
}

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'india', label: '🛕 Incredible India' },
  { id: 'abroad', label: '🌐 Abroad' },
];

export default function Destinations({ onOpen, onBook }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const list = destinations.filter(
    (d) =>
      (filter === 'all' || d.region === filter) &&
      (!q || `${d.name} ${d.place} ${d.tagline}`.toLowerCase().includes(q)),
  );

  return (
    <section className="section" id="destinations">
      <Reveal className="section__head">
        <p className="eyebrow eyebrow--dark">Where to next</p>
        <h2 className="section__title">
          Places that <em>stay with you</em>
        </h2>
        <p className="section__lead">
          From the backwaters of Kerala to the canyons of Iceland. Hover over a card to tilt it and
          click to see the full trip.
        </p>
      </Reveal>

      <div className="filters">
        <div className="filters__tabs">
          {filters.map((f) => (
            <button
              key={f.id}
              className={filter === f.id ? 'is-active' : ''}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && (
                <motion.span
                  layoutId="filterPill"
                  className="pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span>{f.label}</span>
            </button>
          ))}
        </div>
        <input
          className="filters__search"
          type="search"
          placeholder="Search beaches, temples, mountains…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <motion.div
              key={d.id}
              layout
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.3) }}
            >
              <TiltCard destination={d} onOpen={() => onOpen(d)} onBook={() => onBook(d.id)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <p className="empty">No places match “{query}” yet. Try another word.</p>
      )}
    </section>
  );
}

function TiltCard({
  destination: d,
  onOpen,
  onBook,
}: {
  destination: Destination;
  onOpen: () => void;
  onBook: () => void;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 });
  const glareX = useTransform(mx, (v) => `${v * 100}%`);
  const glareY = useTransform(my, (v) => `${v * 100}%`);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.35), transparent 55%)`,
  );

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      className="card"
      style={{ rotateX, rotateY, ['--accent' as string]: d.accent }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onOpen}
      whileTap={{ scale: 0.98 }}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <div className="card__img">
        <img src={d.image} alt={`${d.name}, ${d.place}`} loading="lazy" />
      </div>
      <motion.div className="card__glare" style={{ background: glare }} />
      <span className="card__tag">{d.region === 'india' ? 'India' : 'Abroad'}</span>
      <span className="card__rating">★ {d.rating.toFixed(1)}</span>
      <div className="card__body">
        <p className="card__place">{d.place}</p>
        <h3>{d.name}</h3>
        <p className="card__tagline">{d.tagline}</p>
        <div className="card__foot">
          <div>
            <small>{d.nights}N from</small>
            <strong>{formatINR(d.pricePerPerson)}</strong>
          </div>
          <button
            className="btn btn--small"
            onClick={(e) => {
              e.stopPropagation();
              onBook();
            }}
          >
            Book
          </button>
        </div>
      </div>
    </motion.article>
  );
}
