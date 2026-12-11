import { useEffect, useRef } from 'react';
import SmartImg from './SmartImg';
import { getDetails } from '../productDetails';
import { IconClock, IconClose } from './Icons';

const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
const DIET_LABEL = { vegan: 'Vegan', veggie: 'Végétarien' };

export default function ProductModal({ p, category, subcategory, onClose, onAdd }) {
  const d = getDetails(p);
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="pmodal" role="presentation" onClick={onClose}>
      <article
        className="pmodal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pmodal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="pmodal__close" onClick={onClose} aria-label="Fermer la fiche">
          <IconClose size={18} />
        </button>

        <div className="pmodal__media">
          <SmartImg srcs={p.img} alt={p.name} />
          <span className="dish__source">Photo : {p.source}</span>
        </div>

        <div className="pmodal__body">
          <p className="pmodal__path">
            {category} <span aria-hidden="true">›</span> {subcategory}
          </p>
          <h3 id="pmodal-title">{p.name}</h3>
          <div className="pmodal__tags">
            {p.diet && <span className={`diet diet--${p.diet}`}>{DIET_LABEL[p.diet]}</span>}
            {p.badges.map((b) => <span key={b} className="tag">{b}</span>)}
          </div>
          <p className="pmodal__desc">{p.desc}</p>

          <h4>Ingrédients</h4>
          <ul className="pmodal__ing">
            {d.ingredients.map((i) => <li key={i}>{i}</li>)}
          </ul>

          <h4>Allergènes</h4>
          {d.allergens.length > 0 ? (
            <ul className="pmodal__allergens">
              {d.allergens.map((a) => <li key={a}>{a}</li>)}
            </ul>
          ) : (
            <p className="pmodal__none">Aucun des 14 allergènes majeurs.</p>
          )}

          <h4>Valeurs nutritionnelles <small>par portion · {d.portion}</small></h4>
          <dl className="pmodal__nutri">
            {d.nutrition.map((n) => (
              <div key={n.label}><dt>{n.label}</dt><dd>{n.value}</dd></div>
            ))}
          </dl>
          <p className="pmodal__note">Valeurs indicatives. Fabriqué dans un atelier qui manipule les 14 allergènes majeurs.</p>

          <p className="pmodal__storage">
            <IconClock size={18} />
            <span>{d.storage}</span>
          </p>

          <div className="pmodal__foot">
            <span className="pmodal__price">{fmt(p.price)}</span>
            <button className="btn btn--primary" onClick={() => onAdd(p)}>Réserver ce produit</button>
          </div>
        </div>
      </article>
    </div>
  );
}
