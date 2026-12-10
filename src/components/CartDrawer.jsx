import { useEffect } from 'react';
import SmartImg from './SmartImg';

const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';

export default function CartDrawer({ open, onClose, items, onInc, onDec, onClear }) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const discount = total * 0.2;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="Panier">
        <header className="drawer__head">
          <h3>Ton panier</h3>
          <button onClick={onClose} aria-label="Fermer">✕</button>
        </header>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <span>🥡</span>
            <p>Ton panier est vide.<br />Ajoute un bowl pour bien finir la journée !</p>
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
                    <button onClick={() => onDec(it.id)} aria-label="Retirer">−</button>
                    <span>{it.qty}</span>
                    <button onClick={() => onInc(it.id)} aria-label="Ajouter">+</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__summary">
              <p><span>Sous-total</span><span>{fmt(total)}</span></p>
              <p className="drawer__discount"><span>Réduc étudiante (-20 %)</span><span>-{fmt(discount)}</span></p>
              <p className="drawer__total"><span>Total</span><span>{fmt(total - discount)}</span></p>
              <button className="btn btn--primary btn--block" onClick={() => { alert('Merci ! Commande simulée ✅'); onClear(); onClose(); }}>
                Commander
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
