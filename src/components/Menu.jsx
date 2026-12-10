import { useMemo, useState } from 'react';
import { CATEGORIES, DISHES } from '../data';
import SmartImg from './SmartImg';

function TiltCard({ children }) {
  // Effet 3D qui suit la souris
  const onMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--rx', `${-py * 8}deg`);
    card.style.setProperty('--ry', `${px * 10}deg`);
    card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };
  return (
    <div className="dish-tilt" onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

export default function Menu({ onAdd }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState(null);

  const list = useMemo(
    () =>
      DISHES.filter(
        (d) =>
          (cat === 'all' || d.cat === cat) &&
          (d.name + d.desc + d.tags.join(' ')).toLowerCase().includes(query.toLowerCase())
      ),
    [cat, query]
  );

  const handleAdd = (dish) => {
    onAdd(dish);
    setAdded(dish.id);
    setTimeout(() => setAdded(null), 900);
  };

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <header className="section__head">
          <span className="eyebrow" data-reveal="up">Le menu de la semaine</span>
          <h2 className="section__title" data-reveal="up" data-delay="100">
            Des plats qui <em>font du bien</em>,<br />à prix étudiant.
          </h2>
        </header>

        <div className="menu__toolbar" data-reveal="up" data-delay="200">
          <div className="filters" role="tablist">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                className={`filter ${cat === c.id ? 'is-active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <label className="search">
            🔎
            <input
              type="search"
              placeholder="Vegan, saumon, light…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        <div className="menu__grid">
          {list.map((d, i) => (
            <article key={`${cat}-${d.id}`} className="dish" data-reveal="up" data-delay={(i % 4) * 90}>
              <TiltCard>
                <div className="dish__media">
                  <SmartImg srcs={d.img} alt={d.name} emoji="🥗" />
                  <span className="dish__source">📷 {d.source}</span>
                  <div className="dish__tags">
                    {d.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="dish__body">
                  <div className="dish__top">
                    <h3>{d.name}</h3>
                    <span className="dish__price">{d.price.toFixed(2).replace('.', ',')} €</span>
                  </div>
                  <p>{d.desc}</p>
                  <div className="dish__macros">
                    <span>🔥 {d.kcal} kcal</span>
                    <span>💪 {d.protein} g prot.</span>
                  </div>
                  <button
                    className={`btn btn--add ${added === d.id ? 'is-added' : ''}`}
                    onClick={() => handleAdd(d)}
                  >
                    {added === d.id ? '✓ Ajouté !' : '+ Ajouter'}
                  </button>
                </div>
              </TiltCard>
            </article>
          ))}
          {list.length === 0 && (
            <p className="menu__empty">Aucun plat ne correspond… essaie « vegan » ou « bowl » 🌱</p>
          )}
        </div>
      </div>
    </section>
  );
}
