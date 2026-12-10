import { useEffect, useRef, useState } from 'react';
import { useElementProgress } from '../hooks/useScroll';
import { STEPS, IMAGES } from '../data';
import SmartImg from './SmartImg';

/** Scroll vertical → défilement horizontal des étapes (section épinglée). */
export default function HowItWorks() {
  const [ref, p] = useElementProgress('sticky');
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <section id="how" className="how" ref={ref}>
      <div className="how__sticky">
        <header className="how__head container">
          <span className="eyebrow">Comment ça marche</span>
          <h2 className="section__title">4 étapes, 0 prise de tête.</h2>
          <div className="how__bar"><span style={{ transform: `scaleX(${p})` }} /></div>
        </header>

        <div className="how__track" ref={trackRef} style={{ transform: `translate3d(${-p * distance}px,0,0)` }}>
          {STEPS.map((s, i) => {
            const local = p * STEPS.length - i; // activation progressive
            const on = local > -0.3;
            return (
              <article key={s.n} className={`step ${on ? 'is-on' : ''}`}>
                <span className="step__n">{s.n}</span>
                <span className="step__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            );
          })}
          <article className="step step--photo">
            <SmartImg srcs={IMAGES.students} alt="Étudiants qui partagent un repas" emoji="🎓" />
            <p>Rejoins la communauté GreenBowl 💚</p>
          </article>
        </div>
      </div>
    </section>
  );
}
