import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { destinations, heroSlides } from '../data/destinations';
import type { Region } from '../types';

interface Props {
  onSearch: (destinationId: string) => void;
}

const titleWords = ['Go', 'wander', 'the', "world's"];

export default function Hero({ onSearch }: Props) {
  const [index, setIndex] = useState(0);
  const [region, setRegion] = useState<Region>('india');
  const [destId, setDestId] = useState(destinations.find((d) => d.region === 'india')!.id);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 240]);
  const contentY = useTransform(scrollY, [0, 600], [0, -120]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const options = destinations.filter((d) => d.region === region);

  const switchRegion = (r: Region) => {
    setRegion(r);
    setDestId(destinations.find((d) => d.region === r)!.id);
  };

  return (
    <section className="hero" id="top">
      <motion.div className="hero__bg" style={{ y: bgY }}>
        <AnimatePresence mode="sync">
          <motion.div
            key={index}
            className="hero__slide"
            style={{ backgroundImage: `url(${heroSlides[index].image})` }}
            initial={{ opacity: 0, scale: 1.18 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: 6.5, ease: 'linear' } }}
          />
        </AnimatePresence>
        <div className="hero__shade" />
      </motion.div>

      {/* Animated flight path */}
      <svg className="hero__flight" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <motion.path
          d="M -20 420 C 250 120, 520 520, 760 220 S 1100 60, 1240 140"
          fill="none"
          stroke="rgba(255,255,255,.55)"
          strokeWidth="2"
          strokeDasharray="6 10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.6 }}
        />
        <g>
          <path
            d="M16 0 L-12 -3 L-12 3 Z M6 0 L-4 -14 L0 -14 L10 0 L0 14 L-4 14 Z M-8 0 L-14 -7 L-11 -7 L-5 0 L-11 7 L-14 7 Z"
            fill="#fff"
          />
          <animateMotion
            dur="14s"
            repeatCount="indefinite"
            rotate="auto"
            path="M -20 420 C 250 120, 520 520, 760 220 S 1100 60, 1240 140"
          />
        </g>
      </svg>

      <motion.div className="hero__content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          India · Abroad · Everywhere in between
        </motion.p>

        <h1 className="hero__title">
          {titleWords.map((w, i) => (
            <span className="word-mask" key={w}>
              <motion.span
                className="word"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
          <span className="word-mask rotator">
            <AnimatePresence mode="wait">
              <motion.span
                key={heroSlides[index].word}
                className="word accent"
                initial={{ y: '100%', rotateX: -80, opacity: 0 }}
                animate={{ y: 0, rotateX: 0, opacity: 1 }}
                exit={{ y: '-100%', rotateX: 80, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {heroSlides[index].word}.
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Handpicked journeys, from Ladakh’s mountain passes to Santorini’s sunsets. Pick a place,
          choose your dates and your boarding pass is ready in seconds.
        </motion.p>

        <motion.form
          className="search"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(destId);
          }}
        >
          <div className="search__toggle" role="tablist">
            {(['india', 'abroad'] as Region[]).map((r) => (
              <button
                type="button"
                key={r}
                role="tab"
                aria-selected={region === r}
                className={region === r ? 'is-active' : ''}
                onClick={() => switchRegion(r)}
              >
                {region === r && <motion.span layoutId="regionPill" className="pill" />}
                <span>{r === 'india' ? '🛕 India' : '✈️ Abroad'}</span>
              </button>
            ))}
          </div>
          <label className="search__field">
            <span>Where to?</span>
            <select value={destId} onChange={(e) => setDestId(e.target.value)}>
              {options.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.place}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn--primary" type="submit">
            Plan my trip →
          </button>
        </motion.form>
      </motion.div>

      <div className="hero__dots">
        {heroSlides.map((s, i) => (
          <button
            key={s.word}
            aria-label={`Show ${s.word}`}
            className={i === index ? 'is-active' : ''}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <motion.a
        href="#destinations"
        className="scroll-cue"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <span>Scroll</span>
        <i />
      </motion.a>
    </section>
  );
}
