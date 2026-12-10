import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Menu from './components/Menu';
import Concept from './components/Concept';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Plans from './components/Plans';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BackToTop from './components/BackToTop';
import { useRevealOnScroll } from './hooks/useScroll';

const STORAGE_KEY = 'greenbowl-cart';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useRevealOnScroll();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* stockage indisponible : le panier reste en mémoire */
    }
  }, [cart]);

  const add = useCallback((dish) => {
    setCart((c) => {
      const found = c.find((it) => it.id === dish.id);
      if (found) return c.map((it) => (it.id === dish.id ? { ...it, qty: it.qty + 1 } : it));
      const { id, name, price, img } = dish;
      return [...c, { id, name, price, img, qty: 1 }];
    });
  }, []);
  const inc = useCallback((id) => setCart((c) => c.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it))), []);
  const dec = useCallback(
    (id) => setCart((c) => c.flatMap((it) => (it.id !== id ? [it] : it.qty > 1 ? [{ ...it, qty: it.qty - 1 }] : []))),
    []
  );
  const close = useCallback(() => setCartOpen(false), []);

  const count = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <>
      <Navbar cartCount={count} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <Menu onAdd={add} />
        <Concept />
        <HowItWorks />
        <Stats />
        <Marquee reverse />
        <Testimonials />
        <Plans />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={close} items={cart} onInc={inc} onDec={dec} onClear={() => setCart([])} />
      <BackToTop />
    </>
  );
}
