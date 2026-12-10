import { useState } from 'react';
import { IMAGES } from '../data';
import { useElementProgress } from '../hooks/useScroll';
import SmartImg from './SmartImg';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [ref, p] = useElementProgress('enter');

  const submit = (e) => {
    e.preventDefault();
    if (/^\S+@\S+\.\S+$/.test(email)) setSent(true);
  };

  return (
    <section id="newsletter" className="cta" ref={ref}>
      <div className="cta__bg" style={{ transform: `translateY(${(p - 0.5) * -120}px) scale(1.2)` }}>
        <SmartImg srcs={IMAGES.kitchen} alt="" emoji="🥕" />
      </div>
      <div className="container cta__inner" data-reveal="zoom">
        <h2>Ton 1ᵉʳ bowl à <span className="accent">-50 %</span> 🎉</h2>
        <p>Inscris-toi avec ton mail étudiant et reçois ton code promo + le menu chaque dimanche.</p>
        {sent ? (
          <p className="cta__success">✅ C’est noté ! Vérifie ta boîte mail : ton code arrive.</p>
        ) : (
          <form className="cta__form" onSubmit={submit}>
            <input
              type="email"
              required
              placeholder="prenom.nom@univ.fr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Adresse email"
            />
            <button className="btn btn--primary" type="submit">Je veux mon code</button>
          </form>
        )}
      </div>
    </section>
  );
}
