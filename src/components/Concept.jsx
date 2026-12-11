import { useElementProgress } from '../hooks/useScroll';
import { IMAGES } from '../data';
import SmartImg from './SmartImg';
import { IconLeaf, IconRecycle, IconWallet } from './Icons';

/**
 * Section "épinglée" : l'image s'agrandit jusqu'à remplir l'écran
 * pendant le scroll, puis le texte apparaît par-dessus.
 */
export default function Concept() {
  const [ref, p] = useElementProgress('sticky');
  const grow = Math.min(1, p / 0.6); // 0 → 1 sur les 60 premiers %
  const textIn = Math.max(0, (p - 0.45) / 0.35);

  const inset = (1 - grow) * 18; // % de marge autour de l'image
  const radius = (1 - grow) * 40;

  return (
    <section id="concept" className="concept" ref={ref}>
      <div className="concept__sticky">
        <div
          className="concept__frame"
          style={{ clipPath: `inset(${inset}% ${inset * 1.4}% round ${radius}px)` }}
        >
          <div className="concept__img" style={{ transform: `scale(${1.25 - grow * 0.25})` }}>
            <SmartImg srcs={IMAGES.veggies} alt="Légumes frais de saison" />
          </div>
          <div className="concept__overlay" style={{ opacity: textIn * 0.65 }} />
        </div>

        <h2
          className="concept__kicker"
          style={{ opacity: 1 - grow * 1.5, transform: `translateY(${-grow * 60}px)` }}
        >
          Du marché <span className="accent">à ton établissement</span>
        </h2>

        <div
          className="concept__text"
          style={{ opacity: textIn, transform: `translateY(${(1 - Math.min(1, textIn)) * 50}px)` }}
        >
          <span className="eyebrow eyebrow--light">Notre concept</span>
          <h3>Des plats frais, dans un distributeur à deux pas de ta salle de cours.</h3>
          <p>
            Nos chefs cuisinent chaque matin avec 14 producteurs situés à moins de 80 km.
            Nos équipes remplissent ensuite les distributeurs réfrigérés installés dans
            les lycées, universités et écoles partenaires. Pas de surgelés, pas d’additifs,
            et des prix pensés pour les budgets des élèves.
          </p>
          <ul>
            <li><IconLeaf size={18} /> Produits de saison</li>
            <li><IconRecycle size={18} /> Bocaux consignés</li>
            <li><IconWallet size={18} /> Moins de 7 € le repas</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
