import { useState } from 'react';
import { useActiveSection, useScrollY } from '../hooks/useScroll';

const LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'concept', label: 'Concept' },
  { id: 'how', label: 'Comment ça marche' },
  { id: 'plans', label: 'Formules' },
  { id: 'avis', label: 'Avis' },
];
const IDS = ['top', ...LINKS.map((l) => l.id)];

export default function Navbar({ cartCount, onCartClick }) {
  const { y, progress, direction } = useScrollY();
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  const hidden = direction === 'down' && y > 400 && !open;

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <header className={`nav ${y > 30 ? "nav--scrolled" : ""} ${hidden ? "nav--hidden" : ""} ${open ? "nav--open" : ""}`}>
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo__icon">🥗</span> GreenBowl<span className="logo__dot">.</span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="cart-btn" onClick={onCartClick} aria-label="Ouvrir le panier">
            🛒
            {cartCount > 0 && (
              <span key={cartCount} className="cart-btn__badge">{cartCount}</span>
            )}
          </button>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
