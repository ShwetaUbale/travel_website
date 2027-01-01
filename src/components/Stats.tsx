import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

const stats = [
  { value: 48000, suffix: '+', label: 'Happy travellers' },
  { value: 120, suffix: '', label: 'Handpicked stays' },
  { value: 32, suffix: '', label: 'Countries covered' },
  { value: 4.9, suffix: '★', label: 'Average rating', decimals: 1 },
];

function Counter({ to, suffix, decimals = 0 }: { to: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent =
          v.toLocaleString('en-IN', { maximumFractionDigits: decimals, minimumFractionDigits: decimals }) +
          suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <strong>
            <Counter to={s.value} suffix={s.suffix} decimals={s.decimals} />
          </strong>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}
