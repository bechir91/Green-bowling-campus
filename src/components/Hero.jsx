import { useScrollY } from '../hooks/useScroll';
import SmartImg from './SmartImg';
import { IMAGES } from '../data';

const FLOATERS = [
  { e: '🥑', x: 8, y: 22, speed: 0.35, size: 3.2 },
  { e: '🍋', x: 88, y: 16, speed: 0.55, size: 2.6 },
  { e: '🥦', x: 78, y: 78, speed: 0.25, size: 3 },
  { e: '🍓', x: 14, y: 80, speed: 0.6, size: 2.2 },
  { e: '🌿', x: 50, y: 8, speed: 0.45, size: 2.4 },
  { e: '🥕', x: 94, y: 52, speed: 0.3, size: 2.4 },
];

const TITLE = ['Mange', 'sain,', 'révise', 'mieux.'];

export default function Hero() {
  const { y } = useScrollY();
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const p = Math.min(1, y / vh); // 0 → 1 pendant le premier écran

  return (
    <section id="top" className="hero">
      <div className="hero__blob hero__blob--1" style={{ transform: `translateY(${y * 0.2}px)` }} />
      <div className="hero__blob hero__blob--2" style={{ transform: `translateY(${y * -0.15}px)` }} />

      {FLOATERS.map((f, i) => (
        <span
          key={i}
          className="floater"
          aria-hidden="true"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            fontSize: `${f.size}rem`,
            transform: `translateY(${-y * f.speed}px) rotate(${y * f.speed * 0.3}deg)`,
            animationDelay: `${i * 0.6}s`,
          }}
        >
          {f.e}
        </span>
      ))}

      <div className="hero__inner container">
        <div
          className="hero__text"
          style={{ transform: `translateY(${y * 0.25}px)`, opacity: 1 - p * 1.2 }}
        >
          <span className="pill pill--intro">🎓 -20% avec ta carte étudiante</span>
          <h1 className="hero__title">
            {TITLE.map((w, i) => (
              <span className="word" key={i}>
                <span style={{ animationDelay: `${0.15 + i * 0.12}s` }} className={i === 2 ? 'accent' : ''}>
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero__lead fade-in" style={{ animationDelay: '0.7s' }}>
            Des bowls frais, équilibrés et à moins de 7 € — cuisinés chaque matin
            et livrés sur ton campus en 20 minutes.
          </p>
          <div className="hero__ctas fade-in" style={{ animationDelay: '0.85s' }}>
            <a href="#menu" className="btn btn--primary">Voir le menu →</a>
            <a href="#how" className="btn btn--ghost">Comment ça marche</a>
          </div>
          <div className="hero__proof fade-in" style={{ animationDelay: '1s' }}>
            <div className="avatars">
              <span>🧑🏽‍🎓</span><span>👩🏼‍💻</span><span>👨🏻‍🔬</span><span>👩🏿‍🎨</span>
            </div>
            <p><strong>+3 200 étudiants</strong> mangent GreenBowl chaque semaine</p>
          </div>
        </div>

        <div className="hero__visual">
          <div
            className="hero__plate"
            style={{ transform: `rotate(${y * 0.08}deg) scale(${1 - p * 0.15})` }}
          >
            <SmartImg srcs={IMAGES.hero} alt="Bowl healthy coloré" emoji="🥗" />
          </div>
          <div className="hero__badge hero__badge--1" style={{ transform: `translateY(${-y * 0.3}px)` }}>
            <strong>540</strong> kcal<br /><small>équilibré</small>
          </div>
          <div className="hero__badge hero__badge--2" style={{ transform: `translateY(${-y * 0.12}px)` }}>
            ⚡ Livré en <strong>20 min</strong>
          </div>
        </div>
      </div>

      <a href="#menu" className="scroll-cue" style={{ opacity: 1 - p * 3 }} aria-label="Défiler vers le menu">
        <span className="scroll-cue__mouse"><span /></span>
        Scroll
      </a>
    </section>
  );
}
