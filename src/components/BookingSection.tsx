import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { classMultiplier, destinations, formatINR } from '../data/destinations';
import type { Booking, TravelClass } from '../types';
import BoardingPass from './BoardingPass';
import Confetti from './Confetti';
import Reveal from './Reveal';

interface Props {
  destinationId: string;
  onDestinationChange: (id: string) => void;
  onConfirm: (b: Booking) => void;
  onViewTrips: () => void;
}

const classes: { id: TravelClass; note: string }[] = [
  { id: 'Explorer', note: '3★ stays' },
  { id: 'Comfort', note: '4★ + transfers' },
  { id: 'Luxe', note: '5★ + private guide' },
];

const GST = 0.05;
const todayISO = () => new Date().toISOString().slice(0, 10);

type Status = 'editing' | 'printing' | 'done';

export default function BookingSection({
  destinationId,
  onDestinationChange,
  onConfirm,
  onViewTrips,
}: Props) {
  const destination = destinations.find((d) => d.id === destinationId) ?? destinations[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [from, setFrom] = useState('');
  const [date, setDate] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [travelClass, setTravelClass] = useState<TravelClass>('Comfort');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('editing');
  const [bookingId, setBookingId] = useState<string>();

  const { base, tax, total } = useMemo(() => {
    const base = Math.round(destination.pricePerPerson * travellers * classMultiplier[travelClass]);
    const tax = Math.round(base * GST);
    return { base, tax, total: base + tax };
  }, [destination, travellers, travelClass]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    if (from.trim().length < 2) e.from = 'Where are you flying from?';
    if (!date) e.date = 'Pick a travel date';
    else if (date < todayISO()) e.date = 'Date can’t be in the past';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const id = `WL-${destination.code}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setBookingId(id);
    setStatus('printing');
    setTimeout(() => {
      onConfirm({
        id,
        destinationId: destination.id,
        name: name.trim(),
        email: email.trim(),
        from: from.trim(),
        date,
        travellers,
        travelClass,
        total,
        createdAt: new Date().toISOString(),
      });
      setStatus('done');
    }, 1800);
  };

  const reset = () => {
    setStatus('editing');
    setBookingId(undefined);
    setDate('');
  };

  return (
    <section className="section booking" id="book">
      <Reveal className="section__head">
        <p className="eyebrow eyebrow--dark">Booking</p>
        <h2 className="section__title">
          Your boarding pass, <em>made live</em>
        </h2>
        <p className="section__lead">
          Fill in the form and watch your ticket update as you type. It takes less than a minute.
        </p>
      </Reveal>

      <div className="booking__wrap">
        <motion.form
          className="booking__form"
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <fieldset disabled={status !== 'editing'}>
            <Field label="Destination">
              <select value={destination.id} onChange={(e) => onDestinationChange(e.target.value)}>
                <optgroup label="India">
                  {destinations
                    .filter((d) => d.region === 'india')
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}, {d.place}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Abroad">
                  {destinations
                    .filter((d) => d.region === 'abroad')
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}, {d.place}
                      </option>
                    ))}
                </optgroup>
              </select>
            </Field>

            <div className="row">
              <Field label="Full name" error={errors.name}>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Sharma" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>
            </div>

            <div className="row">
              <Field label="Flying from" error={errors.from}>
                <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Mumbai" />
              </Field>
              <Field label="Departure date" error={errors.date}>
                <input type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
              </Field>
            </div>

            <div className="row">
              <Field label="Travellers">
                <div className="stepper">
                  <button type="button" onClick={() => setTravellers((t) => Math.max(1, t - 1))} aria-label="Fewer">
                    −
                  </button>
                  <motion.span key={travellers} initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    {travellers}
                  </motion.span>
                  <button type="button" onClick={() => setTravellers((t) => Math.min(12, t + 1))} aria-label="More">
                    +
                  </button>
                </div>
              </Field>
              <Field label="Travel style">
                <div className="segmented">
                  {classes.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      className={travelClass === c.id ? 'is-active' : ''}
                      onClick={() => setTravelClass(c.id)}
                      title={c.note}
                    >
                      {travelClass === c.id && <motion.span layoutId="classPill" className="pill" />}
                      <span>{c.id}</span>
                    </button>
                  ))}
                </div>
              </Field>
            </div>

            <div className="price">
              <div>
                <span>
                  {formatINR(destination.pricePerPerson)} × {travellers} · {travelClass}
                </span>
                <span>{formatINR(base)}</span>
              </div>
              <div>
                <span>GST (5%)</span>
                <span>{formatINR(tax)}</span>
              </div>
              <div className="price__total">
                <span>Total</span>
                <motion.span key={total} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  {formatINR(total)}
                </motion.span>
              </div>
            </div>

            <button className="btn btn--primary btn--block" type="submit">
              {status === 'printing' ? 'Printing your pass…' : 'Confirm booking ✈'}
            </button>
          </fieldset>
        </motion.form>

        <div className="booking__preview">
          <motion.div
            className={`printer ${status === 'printing' ? 'is-printing' : ''}`}
            animate={status === 'printing' ? { y: [0, -6, 0] } : { y: 0 }}
            transition={{ repeat: status === 'printing' ? Infinity : 0, duration: 0.3 }}
          >
            <BoardingPass
              destination={destination}
              name={name}
              from={from}
              date={date}
              travellers={travellers}
              travelClass={travelClass}
              total={total}
              bookingId={bookingId}
              confirmed={status === 'done'}
            />
          </motion.div>

          <AnimatePresence>
            {status === 'done' && (
              <motion.div
                className="booking__done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <h3>Bon voyage, {name.split(' ')[0]}! 🎉</h3>
                <p>
                  Booking <strong>{bookingId}</strong> is saved. We’ll send the itinerary to {email}.
                </p>
                <div className="booking__actions">
                  <button className="btn btn--primary" onClick={onViewTrips}>
                    View my trips
                  </button>
                  <button className="btn btn--ghost-dark" onClick={reset}>
                    Book another
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {status === 'done' && <Confetti />}
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.em initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.em>
        )}
      </AnimatePresence>
    </label>
  );
}
