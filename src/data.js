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

export const CATEGORIES = [
  { id: 'all', label: 'Tout' },
  { id: 'bowl', label: 'Bowls' },
  { id: 'salad', label: 'Salades' },
  { id: 'breakfast', label: 'Petit-déj' },
  { id: 'drink', label: 'Smoothies' },
];

export const DISHES = [
  {
    id: 1,
    name: 'Buddha Bowl Quinoa',
    cat: 'bowl',
    price: 6.9,
    kcal: 540,
    protein: 22,
    tags: ['Vegan', 'Best-seller'],
    desc: 'Quinoa, pois chiches rôtis, avocat, chou rouge, sauce tahini-citron.',
    img: [local('buddha-bowl.jpg'), u('1512621776951-a57141f2eefd', 800)],
    source: 'Unsplash',
  },
  {
    id: 2,
    name: 'Poke Saumon Teriyaki',
    cat: 'bowl',
    price: 8.5,
    kcal: 610,
    protein: 34,
    tags: ['Riche en protéines'],
    desc: 'Riz complet, saumon mariné, edamame, mangue, sésame, sauce teriyaki maison.',
    img: [local('poke-saumon.jpg'), u('1546069901-ba9599a7e63c', 800)],
    source: 'Unsplash',
  },
  {
    id: 3,
    name: 'Salade César Healthy',
    cat: 'salad',
    price: 6.5,
    kcal: 430,
    protein: 29,
    tags: ['Light'],
    desc: 'Poulet grillé, romaine, parmesan, croûtons complets, sauce yaourt.',
    img: [local('salade-cesar.jpg'), u('1540189549336-e6e99c3679fe', 800)],
    source: 'Unsplash',
  },
  {
    id: 4,
    name: 'Green Garden',
    cat: 'salad',
    price: 5.9,
    kcal: 380,
    protein: 14,
    tags: ['Vegan', 'Light'],
    desc: 'Épinards, concombre, brocoli, graines de courge, feta végétale.',
    img: [local('green-garden.jpg'), pb('2016/09/15/19/24/salad-1672505_1280.jpg')],
    source: 'Pixabay',
  },
  {
    id: 5,
    name: 'Porridge Fruits Rouges',
    cat: 'breakfast',
    price: 3.9,
    kcal: 350,
    protein: 11,
    tags: ['Veggie', 'Spécial partiels'],
    desc: 'Flocons d’avoine, lait d’amande, myrtilles, framboises, miel.',
    img: [local('porridge.jpg'), px('1092730', 800)],
    source: 'Pexels',
  },
  {
    id: 6,
    name: 'Avocado Toast',
    cat: 'breakfast',
    price: 4.5,
    kcal: 390,
    protein: 15,
    tags: ['Veggie'],
    desc: 'Pain au levain, avocat écrasé, œuf poché, graines, piment d’Espelette.',
    img: [local('avocado-toast.jpg'), u('1525351484163-7529414344d8', 800)],
    source: 'Unsplash',
  },
  {
    id: 7,
    name: 'Smoothie Green Power',
    cat: 'drink',
    price: 3.5,
    kcal: 210,
    protein: 6,
    tags: ['Vegan', 'Detox'],
    desc: 'Épinard, banane, pomme, gingembre, lait de coco.',
    img: [local('smoothie.jpg'), u('1505252585461-04db1eb84625', 800)],
    source: 'Unsplash',
  },
  {
    id: 8,
    name: 'Bowl Mexicain',
    cat: 'bowl',
    price: 7.2,
    kcal: 580,
    protein: 26,
    tags: ['Veggie', 'Épicé'],
    desc: 'Haricots noirs, maïs grillé, riz, guacamole, salsa, crème citron vert.',
    img: [local('bowl-mexicain.jpg'), px('10696501', 800)],
    source: 'Pexels',
  },
];

export const STEPS = [
  { n: '01', title: 'Choisis ton plat', text: 'Parcours le menu de la semaine depuis ton tel, entre deux cours.', icon: '📱' },
  { n: '02', title: 'On cuisine frais', text: 'Nos chefs préparent tout le matin, avec des produits locaux et de saison.', icon: '👩‍🍳' },
  { n: '03', title: 'Récupère au campus', text: 'Retrait en point relais sur ton campus ou livraison en vélo en 20 min.', icon: '🚲' },
  { n: '04', title: 'Mange & révise', text: 'Un repas équilibré pour garder l’énergie jusqu’au dernier partiel.', icon: '📚' },
];

export const STATS = [
  { value: 12000, suffix: '+', label: 'repas servis ce semestre' },
  { value: 18, suffix: '', label: 'campus partenaires' },
  { value: 92, suffix: '%', label: 'produits locaux' },
  { value: 4.8, suffix: '/5', label: 'note moyenne', decimals: 1 },
];

export const TESTIMONIALS = [
  { name: 'Inès, L3 Droit', text: 'Enfin une alternative aux pâtes du soir ! Le Buddha Bowl m’a sauvé ma période de partiels.', avatar: '🧑🏽‍🎓' },
  { name: 'Yanis, M1 Info', text: 'Le rapport qualité-prix est imbattable avec la carte étudiante. Et c’est vraiment bon.', avatar: '👨🏻‍💻' },
  { name: 'Clara, Prépa', text: 'Je commande le porridge tous les matins. Prêt quand j’arrive, zéro attente.', avatar: '👩🏼‍🔬' },
  { name: 'Moussa, BTS Sport', text: 'Les macros sont indiquées sur chaque plat, parfait pour mon programme.', avatar: '🏃🏿‍♂️' },
  { name: 'Léa, Erasmus', text: 'Super pour découvrir des recettes du monde sans exploser mon budget.', avatar: '👩🏻‍🎨' },
];

export const PLANS = [
  { name: 'Découverte', price: 0, per: 'sans engagement', perks: ['Commande à l’unité', 'Retrait campus gratuit', '-10% sur la 1ʳᵉ commande'], cta: 'Commander' },
  { name: 'Campus Pass', price: 29, per: '/ mois', perks: ['-20% sur tout le menu', 'Livraison vélo offerte', 'Smoothie offert chaque lundi', 'Accès aux plats en avant-première'], cta: 'Je m’abonne', featured: true },
  { name: 'Coloc', price: 79, per: '/ mois', perks: ['Jusqu’à 4 comptes', '-25% sur tout le menu', 'Batch cooking du dimanche'], cta: 'Choisir Coloc' },
];
