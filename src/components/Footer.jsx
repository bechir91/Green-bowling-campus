export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a href="#top" className="logo logo--light">
            <span className="logo__icon">🥗</span> GreenBowl<span className="logo__dot">.</span>
          </a>
          <p>Des plats healthy, frais et abordables pour les étudiants. Cuisinés avec amour, livrés à vélo.</p>
        </div>
        <div>
          <h4>Infos</h4>
          <a href="#menu">Menu</a>
          <a href="#plans">Formules</a>
          <a href="#how">Livraison</a>
        </div>
        <div>
          <h4>Horaires</h4>
          <p>Lun – Ven : 7h30 – 20h<br />Sam : 10h – 15h</p>
        </div>
        <div>
          <h4>Crédits photos</h4>
          <p className="footer__credits">
            Images libres de droits via{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>,{' '}
            <a href="https://www.pexels.com" target="_blank" rel="noreferrer">Pexels</a> et{' '}
            <a href="https://pixabay.com" target="_blank" rel="noreferrer">Pixabay</a>.
            Vidéo : <a href="https://www.pexels.com/video/3195728/" target="_blank" rel="noreferrer">Pexels</a>.
          </p>
        </div>
      </div>
      <p className="footer__bottom">© {new Date().getFullYear()} GreenBowl Campus — Fait avec 💚 pour les étudiants.</p>
    </footer>
  );
}
