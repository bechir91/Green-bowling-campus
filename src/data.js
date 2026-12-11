// Photos libres de droits : Unsplash (unsplash.com/license),
// Pexels (pexels.com/license) et Pixabay (pixabay.com/service/license-summary).
// Elles sont hébergées dans public/images (rapide, fonctionne hors ligne) ;
// l'URL d'origine sur la banque d'images sert de secours dans <SmartImg>.

const local = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const u = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const px = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const pb = (path) => `https://cdn.pixabay.com/photo/${path}`;

export const IMAGES = {
  hero: [local('hero-salade.jpg'), pb('2017/09/16/19/21/salad-2756467_1280.jpg')],
  students: [local('etudiants.jpg'), px('3184183', 900)],
  kitchen: [local('cta-legumes.jpg'), pb('2016/08/11/08/04/vegetables-1584999_1280.jpg')],
  veggies: [local('concept-legumes.jpg'), u('1494390248081-4e521a5940db', 1600)],
};

export const STEPS = [
  { n: '01', title: 'Trouve le distributeur', text: 'Il est installé dans un lieu de passage de ton établissement : hall, cafétéria, foyer ou bibliothèque.', icon: 'pin' },
  { n: '02', title: 'Choisis ou réserve', text: 'Sélectionne ton plat sur l’écran tactile, ou réserve-le à l’avance sur le site pour être sûr qu’il t’attende.', icon: 'phone' },
  { n: '03', title: 'Paie sans contact', text: 'Carte bancaire, téléphone ou carte de ton établissement : le paiement prend quelques secondes.', icon: 'wallet' },
  { n: '04', title: 'Savoure, puis rapporte le bocal', text: 'Nos plats sont servis en bocaux consignés. Dépose-le vide dans le distributeur : la consigne t’est rendue.', icon: 'recycle' },
];

export const STATS = [
  { value: 12000, suffix: '+', label: 'repas servis ce semestre' },
  { value: 45, suffix: '', label: 'établissements équipés' },
  { value: 92, suffix: ' %', label: 'de produits locaux' },
  { value: 4.8, suffix: '/5', label: 'note moyenne', decimals: 1 },
];

export const TESTIMONIALS = [
  { name: 'Inès', school: 'Licence 3, Droit', text: 'Une vraie alternative aux pâtes du soir. Je passe au distributeur de la fac en sortant de cours, mon Buddha Bowl m’attend.' },
  { name: 'Yanis', school: 'Terminale', text: 'Le distributeur du lycée a remplacé les chips et les sodas. Avec la réduction élève, le prix reste raisonnable.' },
  { name: 'Clara', school: 'Classe préparatoire', text: 'Je prends mon porridge au distributeur chaque matin avant les cours. Il est frais et il n’y a jamais d’attente.' },
  { name: 'Moussa', school: 'BTS, Métiers du sport', text: 'Les apports nutritionnels sont indiqués pour chaque plat, c’est idéal pour suivre mon programme.' },
  { name: 'Léa', school: 'École d’ingénieurs', text: 'Je réserve sur le site le matin, et je récupère mon plat à midi avec mon code. Simple et rapide.' },
];

export const PLANS = [
  {
    name: 'À l’unité',
    priceLabel: 'Sans engagement',
    per: '',
    perks: ['Achat directement au distributeur', 'Paiement sans contact', '-10 % sur ton premier achat'],
    cta: 'Voir la carte',
    href: '#menu',
  },
  {
    name: 'Pass Élève',
    priceLabel: '29 €',
    per: '/ mois',
    perks: ['-20 % sur toute la carte', 'Réservation garantie de ton plat', 'Un smoothie offert chaque lundi', 'Accès aux nouveaux plats en avant-première'],
    cta: 'Prendre le Pass',
    href: '#newsletter',
    featured: true,
  },
  {
    name: 'Établissements',
    priceLabel: 'Sur devis',
    per: '',
    perks: ['Installation et maintenance du distributeur incluses', 'Réapprovisionnement chaque matin avant 8 h', 'Carte adaptée aux élèves et au personnel', 'Bilan nutritionnel mensuel'],
    cta: 'Demander une installation',
    href: '#newsletter',
  },
];
