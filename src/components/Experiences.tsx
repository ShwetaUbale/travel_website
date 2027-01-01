import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { experiences } from '../data/destinations';

/** A sticky section that scrolls a row of cards sideways as you scroll down. */
export default function Experiences() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-62%']);

  return (
    <section className="experiences" id="experiences" ref={ref}>
      <div className="experiences__sticky">
        <div className="experiences__intro">
          <p className="eyebrow">Travel your way</p>
          <h2 className="section__title section__title--light">
            Pick a <em>mood</em>,<br /> we’ll plan the rest.
          </h2>
        </div>
        <motion.div className="experiences__row" style={{ x }}>
          {experiences.map((e, i) => (
            <motion.figure
              key={e.title}
              className="exp-card"
              whileHover={{ y: -12, rotate: i % 2 ? 1.5 : -1.5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <img src={e.image} alt={e.title} loading="lazy" />
              <figcaption>
                <span>{e.icon}</span>
                {e.title}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
