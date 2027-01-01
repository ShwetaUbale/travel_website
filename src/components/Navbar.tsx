import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  tripCount: number;
  onOpenTrips: () => void;
}

const links = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#book', label: 'Book' },
  { href: '#stories', label: 'Stories' },
];

export default function Navbar({ tripCount, onOpenTrips }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--solid' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#top" className="logo" aria-label="Wanderloom home">
        <motion.span
          className="logo__globe"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
        >
          🌍
        </motion.span>
        <span>
          Wander<em>loom</em>
        </span>
      </a>

      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <button className="btn btn--ghost trips-btn" onClick={onOpenTrips}>
          🎫 <span className="trips-label">My Trips</span>
          {tripCount > 0 && (
            <motion.span
              key={tripCount}
              className="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              {tripCount}
            </motion.span>
          )}
        </button>
        <button
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}
