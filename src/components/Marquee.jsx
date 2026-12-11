import { useEffect, useRef } from 'react';

const WORDS = ['Produits frais', 'Réassort chaque matin', 'Paiement sans contact', 'Bocaux consignés', 'Prix élèves', 'Fait maison'];

/**
 * Bandeau défilant infini dont la vitesse et le sens suivent le scroll :
 * plus tu scrolles vite, plus il accélère et s'incline.
 */
export default function Marquee({ reverse = false }) {
  const trackRef = useRef(null);

  useEffect(() => {
    let x = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let raf;
    const base = reverse ? 0.6 : -0.6;

    const loop = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      velocity += (delta - velocity) * 0.1; // lissage
      const dir = reverse ? 1 : -1;
      x += base + dir * Math.abs(velocity) * 0.4 * (delta >= 0 ? 1 : -1);
      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        const skew = Math.max(-4, Math.min(4, velocity * 0.1));
        track.style.transform = `translate3d(${x}px,0,0) skewX(${-skew}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      raf = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(raf);
  }, [reverse]);

  const items = [...WORDS, ...WORDS];
  return (
    <div className={`marquee ${reverse ? 'marquee--alt' : ''}`} aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {items.map((w, i) => (
          <span key={i} className="marquee__item">{w}<span className="marquee__sep" /></span>
        ))}
      </div>
    </div>
  );
}
