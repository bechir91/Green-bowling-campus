import { useMemo, useState } from 'react';
import { CATEGORIES, DIETS, PRODUCTS, SORTS } from '../products';
import SmartImg from './SmartImg';
import ProductModal from './ProductModal';
import { IconClose, IconSearch } from './Icons';

const PAGE = 12;
const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
const DIET_LABEL = { vegan: 'Vegan', veggie: 'Végétarien' };
const subLabel = (catId, subId) =>
  CATEGORIES.find((c) => c.id === catId)?.subs.find((s) => s.id === subId)?.label ?? '';
const catOrder = (p) => {
  const ci = CATEGORIES.findIndex((c) => c.id === p.cat);
  const si = CATEGORIES[ci].subs.findIndex((s) => s.id === p.sub);
  return ci * 100 + si;
};

function ProductCard({ p, onAdd, added, onOpen }) {
  return (
    <article className="dish">
      <button type="button" className="dish__media" onClick={() => onOpen(p)} aria-label={`Voir le détail : ${p.name}`}>
        <SmartImg srcs={p.img} alt={p.name} />
        {p.badges.length > 0 && (
          <div className="dish__tags">
            {p.badges.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}
        <span className="dish__source">Photo : {p.source}</span>
      </button>
      <div className="dish__body">
        <p className="dish__kicker">
          {subLabel(p.cat, p.sub)}
          {p.diet && <span className={`diet diet--${p.diet}`}>{DIET_LABEL[p.diet]}</span>}
        </p>
        <div className="dish__top">
          <h3><button type="button" className="dish__name" onClick={() => onOpen(p)}>{p.name}</button></h3>
          <span className="dish__price">{fmt(p.price)}</span>
        </div>
        <p className="dish__desc">{p.desc}</p>
        <dl className="dish__macros">
          <div><dt>Énergie</dt><dd>{p.kcal} kcal</dd></div>
          <div><dt>Protéines</dt><dd>{p.protein} g</dd></div>
        </dl>
        <div className="dish__actions">
          <button type="button" className="btn btn--ghost btn--detail" onClick={() => onOpen(p)}>
            Détails
          </button>
          <button className={`btn btn--add ${added ? 'is-added' : ''}`} onClick={() => onAdd(p)}>
            {added ? 'Ajouté' : 'Réserver'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Menu({ onAdd }) {
  const [cat, setCat] = useState('all');
  const [sub, setSub] = useState('all');
  const [query, setQuery] = useState('');
  const [diets, setDiets] = useState([]);
  const [sort, setSort] = useState('default');
  const [limit, setLimit] = useState(PAGE);
  const [added, setAdded] = useState(null);
  const [open, setOpen] = useState(null);

  const counts = useMemo(() => {
    const c = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      c[p.cat] = (c[p.cat] || 0) + 1;
      c[`${p.cat}/${p.sub}`] = (c[`${p.cat}/${p.sub}`] || 0) + 1;
    });
    return c;
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tests = DIETS.filter((d) => diets.includes(d.id));
    const out = PRODUCTS.filter(
      (p) =>
        (cat === 'all' || p.cat === cat) &&
        (sub === 'all' || p.sub === sub) &&
        tests.every((d) => d.test(p)) &&
        (!q || `${p.name} ${p.desc} ${p.badges.join(' ')} ${DIET_LABEL[p.diet] || ''} ${subLabel(p.cat, p.sub)}`.toLowerCase().includes(q))
    );
    const by = {
      default: (a, b) => catOrder(a) - catOrder(b),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      'kcal-asc': (a, b) => a.kcal - b.kcal,
      'protein-desc': (a, b) => b.protein - a.protein,
    }[sort];
    return [...out].sort(by);
  }, [cat, sub, query, diets, sort]);

  const pickCat = (id) => {
    setCat(id);
    setSub('all');
    setLimit(PAGE);
  };
  const toggleDiet = (id) => {
    setDiets((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
    setLimit(PAGE);
  };
  const reset = () => {
    setCat('all'); setSub('all'); setQuery(''); setDiets([]); setSort('default'); setLimit(PAGE);
  };
  const handleAdd = (p) => {
    onAdd(p);
    setAdded(p.id);
    setTimeout(() => setAdded((x) => (x === p.id ? null : x)), 1200);
  };

  const filtered = cat !== 'all' || sub !== 'all' || query || diets.length > 0 || sort !== 'default';
  // Tri par défaut : la carte est rangée par catégorie puis par sous-catégorie
  const grouped = sub === 'all' && sort === 'default';
  const current = CATEGORIES.find((c) => c.id === cat);
  const visible = grouped ? list : list.slice(0, limit);
  const card = (p) => (
    <ProductCard key={p.id} p={p} onAdd={handleAdd} added={added === p.id} onOpen={setOpen} />
  );
  const subGroups = (c, items) =>
    c.subs
      .filter((s) => items.some((p) => p.sub === s.id))
      .map((s) => {
        const inSub = items.filter((p) => p.sub === s.id);
        return (
          <div key={s.id} className="menu__group">
            <h4 className="menu__group-title">
              {s.label} <span>{inSub.length}</span>
            </h4>
            <div className="menu__grid">{inSub.map(card)}</div>
          </div>
        );
      });

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <header className="section__head menu__head">
          <div>
            <span className="eyebrow" data-reveal="up">La carte des distributeurs</span>
            <h2 className="section__title" data-reveal="up" data-delay="100">
              {PRODUCTS.length} plats et boissons,<br />renouvelés chaque matin.
            </h2>
          </div>
          <p className="menu__intro" data-reveal="up" data-delay="200">
            Tous nos produits sont préparés le jour même et déposés avant 8 h dans les
            distributeurs réfrigérés de ton établissement. Réserve en ligne pour être sûr
            de trouver ton plat.
          </p>
        </header>

        {/* Catégories */}
        <div className="cats" role="tablist" aria-label="Catégories">
          {[{ id: 'all', label: 'Tout' }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={`cat ${cat === c.id ? 'is-active' : ''}`}
              onClick={() => pickCat(c.id)}
            >
              {c.label}
              <span className="cat__count">{counts[c.id]}</span>
            </button>
          ))}
        </div>

        {/* Sous-catégories */}
        {current && (
          <div className="subs" aria-label={`Sous-catégories ${current.label}`}>
            {[{ id: 'all', label: `Tous les ${current.label.toLowerCase()}` }, ...current.subs].map((s) => (
              <button
                key={s.id}
                className={`sub ${sub === s.id ? 'is-active' : ''}`}
                aria-pressed={sub === s.id}
                onClick={() => { setSub(s.id); setLimit(PAGE); }}
              >
                {s.label}
                {s.id !== 'all' && <span>{counts[`${cat}/${s.id}`]}</span>}
              </button>
            ))}
          </div>
        )}

        {/* Recherche, régimes, tri */}
        <div className="menu__toolbar">
          <label className="search">
            <IconSearch size={18} />
            <input
              type="search"
              placeholder="Rechercher un plat, un ingrédient…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }}
              aria-label="Rechercher dans la carte"
            />
          </label>
          <div className="diets" role="group" aria-label="Filtres nutritionnels">
            {DIETS.map((d) => (
              <button
                key={d.id}
                className={`diet-chip ${diets.includes(d.id) ? 'is-active' : ''}`}
                aria-pressed={diets.includes(d.id)}
                onClick={() => toggleDiet(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>
          <label className="sort">
            <span>Trier</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="menu__status" aria-live="polite">
          <p><strong>{list.length}</strong> produit{list.length > 1 ? 's' : ''}</p>
          {filtered && (
            <button className="link-btn" onClick={reset}>
              <IconClose size={14} /> Effacer les filtres
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="menu__empty">
            <p>Aucun produit ne correspond à ces critères.</p>
            <button className="btn btn--ghost" onClick={reset}>Voir toute la carte</button>
          </div>
        ) : grouped ? (
          current ? (
            subGroups(current, list)
          ) : (
            CATEGORIES.filter((c) => list.some((p) => p.cat === c.id)).map((c) => {
              const inCat = list.filter((p) => p.cat === c.id);
              return (
                <section key={c.id} className="menu__cat" aria-labelledby={`cat-${c.id}`}>
                  <header className="menu__cat-head">
                    <h3 id={`cat-${c.id}`}>{c.label}</h3>
                    <span>{inCat.length} produit{inCat.length > 1 ? 's' : ''}</span>
                    <button type="button" className="link-btn" onClick={() => { pickCat(c.id); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      Voir seulement cette catégorie
                    </button>
                  </header>
                  {subGroups(c, inCat)}
                </section>
              );
            })
          )
        ) : (
          <>
            <div className="menu__grid">
              {visible.map(card)}
            </div>
            {list.length > limit && (
              <div className="menu__more">
                <p>{visible.length} sur {list.length} produits affichés</p>
                <div className="menu__more-bar"><span style={{ width: `${(visible.length / list.length) * 100}%` }} /></div>
                <button className="btn btn--ghost" onClick={() => setLimit((l) => l + PAGE)}>
                  Afficher {Math.min(PAGE, list.length - limit)} produits de plus
                </button>
              </div>
            )}
          </>
        )}
      </div>
      {open && (
        <ProductModal
          p={open}
          category={CATEGORIES.find((c) => c.id === open.cat)?.label}
          subcategory={subLabel(open.cat, open.sub)}
          onClose={() => setOpen(null)}
          onAdd={(p) => { handleAdd(p); setOpen(null); }}
        />
      )}
    </section>
  );
}
