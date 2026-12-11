import { useEffect, useState } from 'react';
import SmartImg from './SmartImg';
import { IconBag, IconCheck, IconClose } from './Icons';

const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';

export default function CartDrawer({ open, onClose, items, onInc, onDec, onClear }) {
  const [ordered, setOrdered] = useState(false);
  const count = items.reduce((s, it) => s + it.qty, 0);
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const discount = total * 0.2;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) setOrdered(false);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const order = () => {
    setOrdered(true);
    onClear();
  };

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="Réservation">
        <header className="drawer__head">
          <h3>Ta réservation {count > 0 && <span className="drawer__count">{count} article{count > 1 ? 's' : ''}</span>}</h3>
          <button onClick={onClose} aria-label="Fermer la réservation"><IconClose size={18} /></button>
        </header>

        {ordered ? (
          <div className="drawer__empty">
            <span className="drawer__icon drawer__icon--ok"><IconCheck size={32} /></span>
            <p><strong>Réservation confirmée.</strong><br />Tes produits sont mis de côté dans le distributeur de ton établissement. Retire-les avec le code reçu par e-mail.</p>
            <small>Démonstration : aucune réservation n’est réellement envoyée.</small>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer__empty">
            <span className="drawer__icon"><IconBag size={30} /></span>
            <p>Ta réservation est vide.<br />Parcours la carte pour mettre un plat de côté.</p>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {items.map((it) => (
                <li key={it.id} className="drawer__item">
                  <SmartImg srcs={it.img} alt={it.name} />
                  <div>
                    <strong>{it.name}</strong>
                    <span>{fmt(it.price)}</span>
                  </div>
                  <div className="qty">
                    <button onClick={() => onDec(it.id)} aria-label={`Retirer un ${it.name}`}>−</button>
                    <span>{it.qty}</span>
                    <button onClick={() => onInc(it.id)} aria-label={`Ajouter un ${it.name}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__summary">
              <p><span>Sous-total</span><span>{fmt(total)}</span></p>
              <p className="drawer__discount"><span>Réduction Pass Élève (-20 %)</span><span>-{fmt(discount)}</span></p>
              <p className="drawer__total"><span>Total</span><span>{fmt(total - discount)}</span></p>
              <button className="btn btn--primary btn--block" onClick={order}>
                Confirmer la réservation
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
