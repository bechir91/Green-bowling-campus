// Crédits photos et vidéo, générés à partir du catalogue et des visuels du site.
import { CATEGORIES, PRODUCTS } from '../products';

const LICENSES = {
  Pexels: 'https://www.pexels.com/license/',
  Unsplash: 'https://unsplash.com/license',
  Pixabay: 'https://pixabay.com/service/license-summary/',
};

// Lien vers la page d'origine de la photo, déduit de son URL sur la banque d'images
export function originOf(urls) {
  const remote = urls.find((u) => u.startsWith('http'));
  if (!remote) return null;
  const pexels = remote.match(/images\.pexels\.com\/photos\/(\d+)\//);
  if (pexels) return `https://www.pexels.com/photo/${pexels[1]}/`;
  return remote.split('?')[0];
}

const SITE = [
  { label: 'Vidéo de la page d’accueil (chef qui prépare une salade)', source: 'Pexels', url: 'https://www.pexels.com/video/3195728/' },
  { label: 'Section « Notre concept » (légumes frais)', source: 'Unsplash', url: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db' },
  { label: 'Section « Comment ça marche » (élèves à table)', source: 'Pexels', url: 'https://www.pexels.com/photo/3184183/' },
  { label: 'Section « Un distributeur dans ton établissement » (légumes)', source: 'Pixabay', url: 'https://cdn.pixabay.com/photo/2016/08/11/08/04/vegetables-1584999_1280.jpg' },
];

export function getCredits() {
  const products = CATEGORIES.map((c) => ({
    category: c.label,
    items: PRODUCTS.filter((p) => p.cat === c.id).map((p) => ({
      label: p.name,
      source: p.source,
      url: originOf(p.img),
    })),
  }));
  return { site: SITE, products, licenses: LICENSES };
}
