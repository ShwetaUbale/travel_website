import { motion } from 'framer-motion';
import type { Destination, TravelClass } from '../types';
import { formatINR } from '../data/destinations';

interface Props {
  destination: Destination;
  name: string;
  from: string;
  date: string;
  travellers: number;
  travelClass: TravelClass;
  total: number;
  bookingId?: string;
  confirmed?: boolean;
  compact?: boolean;
}

const fromCode = (city: string) =>
  (city.replace(/[^a-z]/gi, '').slice(0, 3) || '---').toUpperCase();

const fmtDate = (iso: string) =>
  iso
    ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'DD MMM YYYY';

/** A boarding-pass style ticket that updates live as the user fills the form. */
export default function BoardingPass({
  destination: d,
  name,
  from,
  date,
  travellers,
  travelClass,
  total,
  bookingId,
  confirmed,
  compact,
}: Props) {
  return (
    <div
      className={`pass ${compact ? 'pass--compact' : ''}`}
      style={{ ['--accent' as string]: d.accent }}
    >
      <div className="pass__main">
        <div className="pass__top">
          <span className="pass__brand">🌍 WANDERLOOM</span>
          <span className="pass__type">BOARDING PASS · {travelClass.toUpperCase()}</span>
        </div>

        <div className="pass__route">
          <div>
            <small>From</small>
            <motion.strong key={fromCode(from)} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {fromCode(from)}
            </motion.strong>
            <span>{from || 'Your city'}</span>
          </div>
          <div className="pass__plane">
            <i />
            <motion.span
              animate={{ x: ['-40%', '40%', '-40%'] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            >
              ✈
            </motion.span>
            <i />
          </div>
          <div className="pass__to">
            <small>To</small>
            <motion.strong key={d.code} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {d.code}
            </motion.strong>
            <span>{d.name}</span>
          </div>
        </div>

        <div className="pass__grid">
          <div>
            <small>Passenger</small>
            <strong>{name || 'Your name'}</strong>
          </div>
          <div>
            <small>Date</small>
            <strong>{fmtDate(date)}</strong>
          </div>
          <div>
            <small>Guests</small>
            <strong>{travellers}</strong>
          </div>
          <div>
            <small>Stay</small>
            <strong>{d.nights} nights</strong>
          </div>
        </div>
      </div>

      <div className="pass__stub">
        <small>Total</small>
        <strong className="pass__total">{formatINR(total)}</strong>
        <div className="barcode" aria-hidden>
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} style={{ width: ((i * 7 + d.code.charCodeAt(i % 3)) % 3) + 1 }} />
          ))}
        </div>
        <span className="pass__id">{bookingId ?? 'WL-PENDING'}</span>
      </div>

      {confirmed && (
        <motion.div
          className="stamp"
          initial={{ scale: 3, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: -14 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.3 }}
        >
          Confirmed
        </motion.div>
      )}
    </div>
  );
}
