import { useMemo } from 'react';
import { motion } from 'framer-motion';

const colors = ['#f4a259', '#e76f51', '#2a9d8f', '#ffb703', '#3a86ff', '#ff006e'];

export default function Confetti({ count = 60 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 700,
        y: -(Math.random() * 380 + 120),
        rotate: Math.random() * 720 - 360,
        color: colors[i % colors.length],
        size: Math.random() * 8 + 6,
        delay: Math.random() * 0.2,
      })),
    [count],
  );

  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          style={{ background: p.color, width: p.size, height: p.size * 0.5 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 520], opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: 2.6, delay: p.delay, ease: 'easeOut', times: [0, 0.35, 1] }}
        />
      ))}
    </div>
  );
}
