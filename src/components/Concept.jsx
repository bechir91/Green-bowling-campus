import { useElementProgress } from '../hooks/useScroll';
import { IMAGES } from '../data';
import SmartImg from './SmartImg';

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
            <SmartImg srcs={IMAGES.veggies} alt="Légumes frais de saison" emoji="🥬" />
          </div>
          <div className="concept__overlay" style={{ opacity: textIn * 0.65 }} />
        </div>

        <h2
          className="concept__kicker"
          style={{ opacity: 1 - grow * 1.5, transform: `translateY(${-grow * 60}px)` }}
        >
          Du marché <span className="accent">à ton bowl</span>
        </h2>

        <div
          className="concept__text"
          style={{ opacity: textIn, transform: `translateY(${(1 - Math.min(1, textIn)) * 50}px)` }}
        >
          <span className="eyebrow eyebrow--light">Notre concept</span>
          <h3>Cuisiné le matin. Mangé à midi. Zéro compromis.</h3>
          <p>
            On travaille avec 14 producteurs à moins de 80 km. Pas de surgelés,
            pas d’additifs, des portions pensées pour tenir jusqu’au soir —
            et des prix calés sur ton budget de bourse.
          </p>
          <ul>
            <li>🌱 Produits de saison</li>
            <li>♻️ Emballages consignés</li>
            <li>💸 Moins de 7 € le repas</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
