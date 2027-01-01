import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatINR } from '../data/destinations';
import { tripDetails } from '../data/tripDetails';
import type { Destination, TripDetails } from '../types';

interface Props {
  destination: Destination;
  onClose: () => void;
  onBook: () => void;
}

type Tab = 'overview' | 'sights' | 'food' | 'films' | 'plan';

const tabs: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'sights', label: '📍 Must-see' },
  { id: 'food', label: '🍽️ Food' },
  { id: 'films', label: '🎬 On screen' },
  { id: 'plan', label: '🗓️ Day plan' },
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function DestinationModal({ destination: d, onClose, onBook }: Props) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState<Tab>('overview');
  const details = tripDetails[d.id];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={d.name}
        style={{ ['--accent' as string]: d.accent }}
        initial={{ y: 80, opacity: 0, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal__media">
          <AnimatePresence mode="sync">
            <motion.img
              key={active}
              src={d.gallery[active]}
              alt={d.name}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
          <div className="modal__media-caption">
            <span>{d.code}</span>
            {d.place}
          </div>
          {d.gallery.length > 1 && (
            <div className="modal__thumbs">
              {d.gallery.map((g, i) => (
                <button
                  key={g}
                  className={i === active ? 'is-active' : ''}
                  onClick={() => setActive(i)}
                  aria-label={`Photo ${i + 1}`}
                >
                  <img src={g} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__body">
          <header className="modal__head">
            <p className="eyebrow eyebrow--dark">{d.place}</p>
            <h2>{d.name}</h2>
            <p className="modal__tagline">{d.tagline}</p>
          </header>

          {details && (
            <nav className="modal__tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  className={tab === t.id ? 'is-active' : ''}
                  onClick={(e) => {
                    setTab(t.id);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                  }}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="modalTab"
                      className="pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span>
                    {t.label}
                    {t.id === 'films' && details.films.length > 0 && (
                      <em className="tab-count">{details.films.length}</em>
                    )}
                  </span>
                </button>
              ))}
            </nav>
          )}

          <div className="modal__content">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                {tab === 'overview' && <Overview d={d} details={details} />}
                {tab === 'sights' && details && <SpotList spots={details.sights} variant="sight" />}
                {tab === 'food' && details && <SpotList spots={details.food} variant="food" />}
                {tab === 'films' && details && <Films details={details} name={d.name} />}
                {tab === 'plan' && details && <DayPlan details={details} />}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="modal__cta">
            <div>
              <small>{d.nights} nights · per person from</small>
              <strong>{formatINR(d.pricePerPerson)}</strong>
            </div>
            <button className="btn btn--primary" onClick={onBook}>
              Book this trip →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Overview({ d, details }: { d: Destination; details?: TripDetails }) {
  return (
    <motion.div variants={list} initial="hidden" animate="show">
      <motion.p variants={item} className="modal__desc">
        {d.description}
      </motion.p>
      <motion.div variants={item} className="modal__facts">
        <div>
          <small>Duration</small>
          <strong>
            {d.nights}N / {d.nights + 1}D
          </strong>
        </div>
        <div>
          <small>Best time</small>
          <strong>{d.bestTime}</strong>
        </div>
        <div>
          <small>Rating</small>
          <strong>★ {d.rating.toFixed(1)}</strong>
        </div>
      </motion.div>
      <motion.h4 variants={item}>Trip highlights</motion.h4>
      <motion.ul variants={item} className="modal__highlights">
        {d.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </motion.ul>
      {details && (
        <>
          <motion.div variants={item} className="info-box">
            <span>✈️</span>
            <div>
              <strong>Getting there</strong>
              <p>{details.gettingThere}</p>
            </div>
          </motion.div>
          <motion.div variants={item} className="info-box info-box--tip">
            <span>💡</span>
            <div>
              <strong>Local tip</strong>
              <p>{details.tip}</p>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

function SpotList({ spots, variant }: { spots: TripDetails['sights']; variant: 'sight' | 'food' }) {
  return (
    <motion.ul className={`spots spots--${variant}`} variants={list} initial="hidden" animate="show">
      {spots.map((s) => (
        <motion.li key={s.name} variants={item} whileHover={{ y: -3 }}>
          <span className="spots__icon">{s.icon}</span>
          <div>
            <strong>{s.name}</strong>
            <p>{s.note}</p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function Films({ details, name }: { details: TripDetails; name: string }) {
  if (details.films.length === 0) {
    return (
      <div className="films-empty">
        <span>🎞️</span>
        <p>
          No big films have been shot in {name} yet. It’s still a secret the cameras haven’t
          found, so you’ll be the one telling its story.
        </p>
      </div>
    );
  }
  return (
    <motion.ul className="films" variants={list} initial="hidden" animate="show">
      {details.films.map((f) => (
        <motion.li key={f.title} variants={item}>
          <div className="films__clap" aria-hidden>
            <i />
            🎬
          </div>
          <div>
            <strong>
              {f.title} <em>({f.year})</em>
            </strong>
            <p>{f.note}</p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function DayPlan({ details }: { details: TripDetails }) {
  return (
    <motion.ol className="timeline" variants={list} initial="hidden" animate="show">
      {details.itinerary.map((day, i) => (
        <motion.li key={day.title} variants={item}>
          <span className="timeline__dot">D{i + 1}</span>
          <div>
            <strong>{day.title}</strong>
            <p>{day.detail}</p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
