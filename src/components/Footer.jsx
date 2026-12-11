import LogoBroccoli from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a href="#top" className="logo logo--light">
            <span className="logo__icon"><LogoBroccoli size={40} title="" aria-hidden="true" /></span> GreenBowl
          </a>
          <p>Des distributeurs de plats sains, frais et abordables, installés dans les lycées, universités et écoles.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <a href="#menu">Menu</a>
          <a href="#plans">Formules</a>
          <a href="#how">Comment ça marche</a>
          <a href="#newsletter">Équiper mon établissement</a>
        </div>
        <div>
          <h4>Distributeurs</h4>
          <p>Accessibles aux horaires de ton établissement.<br />Réassort chaque matin avant 8 h.</p>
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
      <p className="footer__bottom">© {new Date().getFullYear()} GreenBowl. Tous droits réservés.</p>
    </footer>
  );
}
