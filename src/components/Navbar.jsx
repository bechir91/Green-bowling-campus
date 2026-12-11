import { useEffect, useState } from 'react';
import { useActiveSection, useScrollY } from '../hooks/useScroll';
import { IconBag, IconClock, IconClose, IconPin } from './Icons';
import LogoBroccoli from './Logo';

const LINKS = [
  { id: 'menu', label: 'La carte', hint: '68 plats et boissons' },
  { id: 'concept', label: 'Notre concept', hint: 'Des distributeurs de plats frais' },
  { id: 'how', label: 'Comment ça marche', hint: 'Choisir, payer, rapporter le bocal' },
  { id: 'plans', label: 'Formules', hint: 'Pass Élève et offre établissements' },
  { id: 'avis', label: 'Avis', hint: 'Ce qu’en disent les élèves' },
];
const IDS = ['top', ...LINKS.map((l) => l.id)];

export default function Navbar({ cartCount, onCartClick, solid = false }) {
  const { y, progress, direction } = useScrollY();
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  const hidden = direction === 'down' && y > 400 && !open;

  // Bloque le scroll de la page et ferme avec Échap quand le panneau est ouvert
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <header className={`nav ${y > 30 || solid ? 'nav--scrolled' : ''} ${hidden ? 'nav--hidden' : ''}`}>
        <a href="#top" className="logo" onClick={close}>
          <span className="logo__icon"><LogoBroccoli size={48} title="" aria-hidden="true" /></span> GreenBowl
        </a>

        <nav className="nav__links" aria-label="Navigation principale">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="cart-btn" onClick={onCartClick} aria-label={`Ouvrir la réservation (${cartCount} article${cartCount > 1 ? 's' : ''})`}>
            <IconBag size={20} />
            <span className="cart-btn__label">Réservation</span>
            {cartCount > 0 && <span key={cartCount} className="cart-btn__badge">{cartCount}</span>}
          </button>
          <button
            className="burger"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="burger__lines" aria-hidden="true"><span /><span /></span>
            <span className="burger__label">Menu</span>
          </button>
        </div>
      </header>

      {/* Panneau du menu burger */}
      <div className={`mnav-backdrop ${open ? 'is-open' : ''}`} onClick={close} />
      <aside
        id="mobile-menu"
        className={`mnav ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        aria-label="Menu"
      >
        <div className="mnav__head">
          <span className="logo logo--light">
            <span className="logo__icon"><LogoBroccoli size={48} title="" aria-hidden="true" /></span> GreenBowl
          </span>
          <button className="mnav__close" onClick={close} aria-label="Fermer le menu" tabIndex={open ? 0 : -1}>
            <IconClose size={20} />
          </button>
        </div>

        <nav className="mnav__links">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className={active === l.id ? 'is-active' : ''}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
            >
              <span className="mnav__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="mnav__text">
                <strong>{l.label}</strong>
                <small>{l.hint}</small>
              </span>
            </a>
          ))}
        </nav>

        <div className="mnav__foot">
          <a href="#menu" className="btn btn--lime btn--block" onClick={close} tabIndex={open ? 0 : -1}>
            Voir la carte
          </a>
          <p><IconClock size={18} /> Accessible aux horaires de ton établissement</p>
          <p><IconPin size={18} /> 45 établissements équipés</p>
        </div>
      </aside>
    </>
  );
}
