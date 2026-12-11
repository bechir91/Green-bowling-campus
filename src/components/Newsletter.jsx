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
        <SmartImg srcs={IMAGES.kitchen} alt="" />
      </div>
      <div className="container cta__inner" data-reveal="zoom">
        <h2>Un distributeur <span className="accent">dans ton établissement</span></h2>
        <p>Élève : inscris-toi pour recevoir -50 % sur ton premier achat et la carte de la semaine. Établissement : laisse ton adresse, nous te recontactons pour étudier une installation.</p>
        {sent ? (
          <p className="cta__success">Merci, ton inscription est enregistrée. Tu recevras un e-mail de confirmation.</p>
        ) : (
          <form className="cta__form" onSubmit={submit}>
            <input
              type="email"
              required
              placeholder="prenom.nom@email.fr"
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
