import { PLANS } from '../data';
import { IconCheck } from './Icons';

export default function Plans() {
  return (
    <section id="plans" className="section plans">
      <div className="container">
        <header className="section__head section__head--center">
          <span className="eyebrow" data-reveal="up">Formules</span>
          <h2 className="section__title" data-reveal="up" data-delay="100">
            Pour les élèves<br />comme pour les établissements.
          </h2>
        </header>
        <div className="plans__grid">
          {PLANS.map((p, i) => (
            <div
              key={p.name}
              className={`plan ${p.featured ? 'plan--featured' : ''}`}
              data-reveal={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}
              data-delay={i * 120}
            >
              {p.featured && <span className="plan__ribbon">Recommandé</span>}
              <h3>{p.name}</h3>
              <div className="plan__price">
                <strong>{p.priceLabel}</strong>
                {p.per && <span>{p.per}</span>}
              </div>
              <ul>
                {p.perks.map((k) => (
                  <li key={k}><IconCheck size={18} /> {k}</li>
                ))}
              </ul>
              <a href={p.href} className={`btn ${p.featured ? 'btn--light' : 'btn--primary'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
