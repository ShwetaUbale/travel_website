import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <footer className="footer">
      <div className="footer__wave" aria-hidden>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" />
        </svg>
      </div>

      <div className="footer__inner">
        <div className="footer__cta">
          <h2>
            Get trip ideas <em>in your inbox</em>
          </h2>
          <AnimatePresence mode="wait">
            {joined ? (
              <motion.p key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                ✅ You’re on the list. Expect sunsets every Friday.
              </motion.p>
            ) : (
              <motion.form
                key="form"
                className="newsletter"
                exit={{ opacity: 0, y: -10 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setJoined(true);
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn btn--primary">Subscribe</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="footer__cols">
          <div>
            <a href="#top" className="logo logo--light">
              <span>🌍</span>
              <span>
                Wander<em>loom</em>
              </span>
            </a>
            <p>Journeys across India and the world, planned with care.</p>
          </div>
          <div>
            <h4>India</h4>
            <a href="#destinations">Agra</a>
            <a href="#destinations">Jaipur</a>
            <a href="#destinations">Kerala</a>
            <a href="#destinations">Ladakh</a>
            <a href="#destinations">Manali</a>
            <a href="#destinations">Spiti Valley</a>
          </div>
          <div>
            <h4>Abroad</h4>
            <a href="#destinations">Santorini</a>
            <a href="#destinations">Bali</a>
            <a href="#destinations">Kyoto</a>
            <a href="#destinations">Maldives</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#stories">Stories</a>
            <a href="#book">Book a trip</a>
            <a href="#experiences">Experiences</a>
          </div>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Wanderloom. Made with ☀️ and wanderlust.</p>
      </div>
    </footer>
  );
}
