import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Révèle les éléments [data-reveal] quand ils entrent dans le viewport.
 * Un seul IntersectionObserver pour toute la page.
 * data-reveal="up|left|right|zoom|blur", data-delay="150" (ms)
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.transitionDelay = `${el.dataset.delay || 0}ms`;
            el.classList.add('is-visible');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-visible):not([data-observed])').forEach((el) => {
        if (reduced) {
          el.classList.add('is-visible');
        } else {
          el.setAttribute('data-observed', '');
          io.observe(el);
        }
      });
    };
    scan();
    // Les éléments ajoutés plus tard (ex. filtres du menu) sont aussi animés
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      document.querySelectorAll('[data-observed]').forEach((el) => el.removeAttribute('data-observed'));
    };
  }, []);
}

/** Position de scroll + progression (0 → 1), throttlée par requestAnimationFrame. */
export function useScrollY() {
  const [state, setState] = useState({ y: 0, progress: 0, direction: 'down' });
  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({
        y,
        progress: max > 0 ? y / max : 0,
        direction: y > lastY ? 'down' : 'up',
      });
      lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return state;
}

/**
 * Progression du scroll à l'intérieur d'un élément (0 quand son haut touche le
 * bas de l'écran pour "enter", ou 0 → 1 pendant qu'il est "collé" pour "sticky").
 */
export function useElementProgress(mode = 'sticky') {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p;
      if (mode === 'sticky') {
        const total = rect.height - vh;
        p = total > 0 ? -rect.top / total : 0;
      } else {
        p = (vh - rect.top) / (vh + rect.height);
      }
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode]);
  return [ref, progress];
}

/** Compteur animé qui démarre quand l'élément devient visible. */
export function useCountUp(target, { duration = 1800, decimals = 0 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
          setValue(target * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  const formatted = value.toLocaleString('fr-FR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return [ref, formatted];
}

/** Suivi de la section active pour surligner le lien dans la navbar. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}
