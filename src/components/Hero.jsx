import { useEffect, useRef, useState } from 'react';
import { useScrollY } from '../hooks/useScroll';

const base = import.meta.env.BASE_URL;
// Vidéo libre de droits : Pexels (pexels.com/video/3195728), licence Pexels.
const VIDEO = {
  webm: `${base}videos/hero-chef-salade.webm`,
  mp4: `${base}videos/hero-chef-salade.mp4`,
  poster: `${base}images/hero-video-poster.jpg`,
};

const FLOATERS = [
  { e: '🥑', x: 6, y: 24, speed: 0.35, size: 2.8 },
  { e: '🍋', x: 90, y: 18, speed: 0.55, size: 2.4 },
  { e: '🥦', x: 82, y: 80, speed: 0.25, size: 2.8 },
  { e: '🍓', x: 12, y: 84, speed: 0.6, size: 2.2 },
];

// Mots qui défilent dans le titre : « Mange sain, révise / bouge / dors… mieux. »
const VERBS = ['révise', 'bouge', 'dors', 'vis', 'pense'];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % VERBS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator" aria-label={VERBS[0]}>
      {VERBS.map((v, k) => (
        <span
          key={v}
          aria-hidden="true"
          className={`rotator__word ${k === i ? 'is-in' : ''} ${k === (i - 1 + VERBS.length) % VERBS.length ? 'is-out' : ''}`}
        >
          {v}
        </span>
      ))}
      {/* largeur réservée au mot le plus long pour éviter les sauts */}
      <span className="rotator__sizer" aria-hidden="true">révise</span>
    </span>
  );
}

export default function Hero() {
  const { y } = useScrollY();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const p = Math.min(1, y / vh); // 0 → 1 pendant le premier écran

  // Pas d'autoplay si l'utilisateur préfère moins d'animations
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
      setPlaying(false);
      return;
    }
    v.play().catch(() => setPlaying(false));
  }, []);

  // Met la vidéo en pause quand l'accueil n'est plus visible (économie de batterie)
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !playing) return;
    if (p >= 1 && !v.paused) v.pause();
    else if (p < 1 && v.paused) v.play().catch(() => {});
  }, [p, playing]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="top" className="hero">
      {/* Vidéo de fond : zoom et assombrissement au scroll */}
      <div className="hero__media" style={{ transform: `translateY(${y * 0.35}px) scale(${1.05 + p * 0.15})` }}>
        <video
          ref={videoRef}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={VIDEO.poster}
          aria-hidden="true"
        >
          <source src={VIDEO.webm} type="video/webm" />
          <source src={VIDEO.mp4} type="video/mp4" />
        </video>
      </div>
      <div className="hero__shade" style={{ opacity: 0.85 + p * 0.15 }} />
      <div className="hero__grain" />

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
          }}
        >
          {f.e}
        </span>
      ))}

      <div className="hero__inner container">
        <div
          className="hero__text"
          style={{ transform: `translateY(${y * 0.2}px)`, opacity: 1 - p * 1.3 }}
        >
          <span className="pill pill--intro">🎓 -20% avec ta carte étudiante</span>
          <h1 className="hero__title">
            <span className="word"><span style={{ animationDelay: '0.15s' }}>Mange</span></span>
            <span className="word"><span style={{ animationDelay: '0.27s' }}>sain,</span></span>
            <br />
            <span className="word"><span style={{ animationDelay: '0.39s' }}><RotatingWord /></span></span>
            <span className="word"><span style={{ animationDelay: '0.51s' }}>mieux.</span></span>
          </h1>
          <p className="hero__lead fade-in" style={{ animationDelay: '0.7s' }}>
            Des bowls frais, équilibrés et à moins de 7 € — cuisinés chaque matin
            par nos chefs et livrés sur ton campus en 20 minutes.
          </p>
          <div className="hero__ctas fade-in" style={{ animationDelay: '0.85s' }}>
            <a href="#menu" className="btn btn--lime">Voir le menu →</a>
            <a href="#how" className="btn btn--outline-light">Comment ça marche</a>
          </div>
          <div className="hero__proof fade-in" style={{ animationDelay: '1s' }}>
            <div className="avatars">
              <span>🧑🏽‍🎓</span><span>👩🏼‍💻</span><span>👨🏻‍🔬</span><span>👩🏿‍🎨</span>
            </div>
            <p><strong>+3 200 étudiants</strong> mangent GreenBowl chaque semaine</p>
          </div>
        </div>

        <div className="hero__cards" style={{ opacity: 1 - p * 1.4 }}>
          <div className="hero__badge hero__badge--1 fade-in" style={{ animationDelay: '1.1s', transform: `translateY(${-y * 0.3}px)` }}>
            <span className="live-dot" /> En cuisine maintenant
            <strong>Salade du chef</strong>
          </div>
          <div className="hero__badge hero__badge--2 fade-in" style={{ animationDelay: '1.25s', transform: `translateY(${-y * 0.15}px)` }}>
            <strong>540</strong> kcal · équilibré
          </div>
          <div className="hero__badge hero__badge--3 fade-in" style={{ animationDelay: '1.4s', transform: `translateY(${-y * 0.05}px)` }}>
            ⚡ Livré en <strong>20 min</strong>
          </div>
        </div>
      </div>

      <button
        className="video-toggle"
        onClick={toggle}
        aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
        style={{ opacity: 1 - p * 2 }}
      >
        {playing ? '❚❚' : '▶'}
      </button>

      <a href="#menu" className="scroll-cue" style={{ opacity: 1 - p * 3 }} aria-label="Défiler vers le menu">
        <span className="scroll-cue__mouse"><span /></span>
        Scroll
      </a>
    </section>
  );
}
