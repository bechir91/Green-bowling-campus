import { STATS } from '../data';
import { useCountUp } from '../hooks/useScroll';

function Stat({ value, suffix, label, decimals = 0, delay }) {
  const [ref, display] = useCountUp(value, { decimals });
  return (
    <div className="stat" ref={ref} data-reveal="zoom" data-delay={delay}>
      <span className="stat__value">{display}{suffix}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {STATS.map((s, i) => (
          <Stat key={s.label} {...s} delay={i * 120} />
        ))}
      </div>
    </section>
  );
}
