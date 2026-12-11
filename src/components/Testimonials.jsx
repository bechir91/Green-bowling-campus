import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 4500);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section id="avis" className="section testimonials">
      <div className="container">
        <header className="section__head section__head--center">
          <span className="eyebrow" data-reveal="up">Ils en parlent</span>
          <h2 className="section__title" data-reveal="up" data-delay="100">
            Ce qu’en disent les élèves.
          </h2>
        </header>

        <div
          className="carousel"
          data-reveal="blur"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {TESTIMONIALS.map((t, k) => {
            let offset = k - i;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;
            const abs = Math.abs(offset);
            return (
              <blockquote
                key={t.name}
                className={`quote ${offset === 0 ? 'is-current' : ''}`}
                style={{
                  transform: `translateX(${offset * 62}%) scale(${1 - abs * 0.14}) rotate(${offset * 3}deg)`,
                  opacity: abs > 1 ? 0 : 1 - abs * 0.5,
                  zIndex: 10 - abs,
                }}
                onClick={() => setI(k)}
                aria-hidden={offset !== 0}
              >
                <span className="quote__avatar" aria-hidden="true">{t.name[0]}</span>
                <p>“{t.text}”</p>
                <cite>{t.name}<span>{t.school}</span></cite>
                <span className="quote__stars">★★★★★</span>
              </blockquote>
            );
          })}
        </div>

        <div className="dots">
          {TESTIMONIALS.map((t, k) => (
            <button
              key={t.name}
              className={k === i ? 'is-active' : ''}
              onClick={() => setI(k)}
              aria-label={`Avis ${k + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
