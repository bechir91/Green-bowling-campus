import { useScrollY } from '../hooks/useScroll';
import { IconArrowUp } from './Icons';

/** Bouton retour en haut avec anneau de progression du scroll. */
export default function BackToTop() {
  const { y, progress } = useScrollY();
  const C = 2 * Math.PI * 22;
  return (
    <button
      className={`to-top ${y > 600 ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Retour en haut"
    >
      <svg viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="22" className="to-top__track" />
        <circle
          cx="25" cy="25" r="22"
          className="to-top__ring"
          style={{ strokeDasharray: C, strokeDashoffset: C * (1 - progress) }}
        />
      </svg>
      <span><IconArrowUp size={20} /></span>
    </button>
  );
}
