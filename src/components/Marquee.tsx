import { destinations } from '../data/destinations';

export default function Marquee() {
  const items = destinations.map((d) => `${d.name} ✦ ${d.code}`);
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
