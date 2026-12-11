// Catalogue des distributeurs GreenBowl.
// Photos libres de droits : Pexels (pexels.com/license), Unsplash et Pixabay.
// Chaque produit liste d'abord la photo hébergée dans public/images,
// puis son URL d'origine en secours.

const base = import.meta.env.BASE_URL;
const local = (file) => `${base}images/${file}`;
const pexels = (id) => [
  local(`produits/px-${id}.jpg`),
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`,
];
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`;
const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
const pb = (path) => `https://cdn.pixabay.com/photo/${path}`;

export const CATEGORIES = [
  {
    id: 'bowls',
    label: 'Bowls',
    subs: [
      { id: 'buddha', label: 'Buddha bowls' },
      { id: 'poke', label: 'Poke bowls' },
      { id: 'monde', label: 'Bowls du monde' },
    ],
  },
  {
    id: 'salades',
    label: 'Salades',
    subs: [
      { id: 'composees', label: 'Salades composées' },
      { id: 'proteinees', label: 'Salades protéinées' },
    ],
  },
  {
    id: 'petit-dej',
    label: 'Petit-déjeuner',
    subs: [
      { id: 'bols', label: 'Bols & porridges' },
      { id: 'chia', label: 'Overnight oats & chia' },
      { id: 'tartines', label: 'Tartines' },
      { id: 'pancakes', label: 'Pancakes' },
    ],
  },
  {
    id: 'sandwichs',
    label: 'Wraps & sandwichs',
    subs: [
      { id: 'wraps', label: 'Wraps' },
      { id: 'sandwichs', label: 'Sandwichs & bagels' },
    ],
  },
  {
    id: 'chaud',
    label: 'Soupes & plats chauds',
    subs: [
      { id: 'soupes', label: 'Soupes & veloutés' },
      { id: 'plats', label: 'Plats à réchauffer' },
    ],
  },
  {
    id: 'boissons',
    label: 'Boissons',
    subs: [
      { id: 'smoothies', label: 'Smoothies & jus' },
      { id: 'fraiches', label: 'Boissons fraîches' },
      { id: 'matcha', label: 'Matcha' },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks & desserts',
    subs: [
      { id: 'snacks', label: 'Snacks' },
      { id: 'desserts', label: 'Desserts fruités' },
    ],
  },
];

// diet : 'vegan' (implique végétarien), 'veggie', ou vide.
// badges : mentions affichées sur la photo.
const P = (id, name, cat, sub, price, kcal, protein, diet, desc, img, source, badges = []) => ({
  id, name, cat, sub, price, kcal, protein, diet, desc, img, source, badges,
});

export const PRODUCTS = [
  // ——— Bowls ———
  P(1, 'Buddha Bowl Quinoa', 'bowls', 'buddha', 7.5, 540, 22, 'vegan', 'Quinoa, pois chiches rôtis, avocat, chou rouge, sauce tahini-citron.', [local('buddha-bowl.jpg'), u('1512621776951-a57141f2eefd')], 'Unsplash', ['Best-seller']),
  P(9, 'Buddha Bowl Patate douce', 'bowls', 'buddha', 7.5, 560, 18, 'vegan', 'Patate douce rôtie, pois chiches, avocat, épinards, quinoa et citron.', pexels(17597408), 'Pexels'),
  P(10, 'Bowl Falafel & chou kale', 'bowls', 'buddha', 7.9, 610, 21, 'vegan', 'Falafels maison, chou kale, boulgour aux petits pois, oignons pickles, sauce yaourt végétal.', pexels(39008924), 'Pexels', ['Nouveau']),
  P(11, 'Bowl Dahl & riz basmati', 'bowls', 'buddha', 6.9, 590, 20, 'vegan', 'Dahl de lentilles corail au lait de coco, riz basmati, pistaches et coriandre.', pexels(6544373), 'Pexels'),
  P(2, 'Poke Saumon Teriyaki', 'bowls', 'poke', 9.5, 610, 34, '', 'Riz complet, saumon mariné, edamame, mangue, sésame, sauce teriyaki maison.', [local('poke-saumon.jpg'), u('1546069901-ba9599a7e63c')], 'Unsplash', ['Riche en protéines']),
  P(12, 'Poke Crevettes & avocat', 'bowls', 'poke', 9.5, 520, 28, '', 'Crevettes, avocat, carottes, edamame, riz vinaigré et sauce sésame.', pexels(4828092), 'Pexels'),
  P(13, 'Poke Tofu mariné', 'bowls', 'poke', 8.5, 540, 24, 'vegan', 'Tofu mariné au soja, maïs, chou rouge, radis, riz complet.', pexels(4828142), 'Pexels'),
  P(14, 'Poke Thon & algues', 'bowls', 'poke', 9.5, 560, 31, '', 'Thon mi-cuit, salade d’algues wakamé, tomates cerises, riz vinaigré.', pexels(4828139), 'Pexels'),
  P(8, 'Bowl Mexicain', 'bowls', 'monde', 7.9, 580, 26, 'veggie', 'Haricots noirs, maïs grillé, riz, guacamole, salsa, crème citron vert.', [local('bowl-mexicain.jpg'), px('10696501')], 'Pexels', ['Épicé']),
  P(15, 'Bibimbap coréen', 'bowls', 'monde', 8.5, 620, 27, '', 'Riz, bœuf mariné, légumes sautés, kimchi et œuf au plat.', pexels(5773960), 'Pexels'),
  P(16, 'Bowl Libanais', 'bowls', 'monde', 7.9, 590, 19, 'vegan', 'Houmous, falafels, taboulé au persil, tomates et pain pita complet.', pexels(36755605), 'Pexels'),
  P(17, 'Bowl Poulet au curry', 'bowls', 'monde', 8.5, 640, 35, '', 'Poulet mijoté au curry doux, riz basmati et légumes du moment.', pexels(23897674), 'Pexels', ['Riche en protéines']),
  P(18, 'Rice bowl Œuf & légumes', 'bowls', 'monde', 6.9, 480, 17, 'veggie', 'Riz complet, œufs mollets, concombre, tomates, champignons et graines.', pexels(6823330), 'Pexels'),

  // ——— Salades ———
  P(4, 'Green Garden', 'salades', 'composees', 6.5, 380, 14, 'veggie', 'Mesclun, figues, crudités, fromage frais et graines de courge.', [local('green-garden.jpg'), pb('2016/09/15/19/24/salad-1672505_1280.jpg')], 'Pixabay', ['Light']),
  P(19, 'Salade Grecque', 'salades', 'composees', 6.5, 410, 13, 'veggie', 'Tomates, concombre, poivron, olives, oignon rouge et feta.', pexels(19295808), 'Pexels'),
  P(20, 'Salade Betterave & feta', 'salades', 'composees', 6.9, 360, 12, 'veggie', 'Betterave rôtie, jeunes pousses d’épinard, feta et vinaigrette au miel.', pexels(7994668), 'Pexels', ['Light']),
  P(21, 'Salade Chèvre chaud', 'salades', 'composees', 7.5, 470, 18, 'veggie', 'Chèvre gratiné, mesclun, betterave, fruits rouges et graines germées.', pexels(29843069), 'Pexels'),
  P(22, 'Salade d’automne', 'salades', 'composees', 6.9, 430, 11, 'vegan', 'Betterave, noix de pécan, grenade, baies et vinaigrette à l’érable.', pexels(27969859), 'Pexels'),
  P(3, 'Salade César Healthy', 'salades', 'proteinees', 7.5, 430, 29, '', 'Poulet grillé, romaine, parmesan, croûtons complets, sauce yaourt.', [local('salade-cesar.jpg'), u('1540189549336-e6e99c3679fe')], 'Unsplash'),
  P(23, 'Salade Niçoise', 'salades', 'proteinees', 7.9, 450, 30, '', 'Thon, œufs durs, haricots verts, pois chiches et vinaigrette moutarde.', pexels(6544221), 'Pexels', ['Riche en protéines']),
  P(24, 'Salade Maïs & œufs de caille', 'salades', 'proteinees', 6.9, 400, 21, 'veggie', 'Maïs, œufs de caille, poivrons, quinoa et herbes fraîches.', pexels(19051902), 'Pexels'),
  P(25, 'Salade Œuf poché', 'salades', 'proteinees', 6.5, 350, 16, 'veggie', 'Œuf poché, laitue, tomates cerises, radis et croûtons complets.', pexels(3070970), 'Pexels', ['Light']),
  P(26, 'Salade Poulet & crackers', 'salades', 'proteinees', 7.9, 480, 32, '', 'Poulet grillé, haricots blancs, crudités, fromage et crackers complets.', pexels(17942483), 'Pexels'),

  // ——— Petit-déjeuner ———
  P(5, 'Bol Fruits rouges', 'petit-dej', 'bols', 3.9, 350, 11, 'veggie', 'Yaourt, flocons d’avoine, myrtilles, framboises, grenade et miel.', [local('porridge.jpg'), px('1092730')], 'Pexels', ['Spécial examens']),
  P(27, 'Yaourt grec & granola', 'petit-dej', 'bols', 3.9, 330, 16, 'veggie', 'Yaourt grec, granola maison et fruits rouges frais.', pexels(8892364), 'Pexels'),
  P(28, 'Granola Cerises & menthe', 'petit-dej', 'bols', 4.2, 380, 12, 'veggie', 'Granola croustillant, cerises, myrtilles et feuilles de menthe.', pexels(38485734), 'Pexels'),
  P(29, 'Porridge Noix & myrtilles', 'petit-dej', 'bols', 3.9, 390, 13, 'vegan', 'Flocons d’avoine au lait d’amande, noix de pécan, myrtilles et framboises.', pexels(6133456), 'Pexels'),
  P(30, 'Overnight oats Vanille', 'petit-dej', 'chia', 3.5, 320, 12, 'veggie', 'Avoine trempée la veille, lait, graines de chia et vanille.', pexels(2147647), 'Pexels'),
  P(31, 'Chia pudding Mangue', 'petit-dej', 'chia', 3.9, 290, 8, 'vegan', 'Pudding de chia au lait de coco, coulis de mangue et fraise.', pexels(5150202), 'Pexels', ['Nouveau']),
  P(32, 'Chia pudding Fruits rouges', 'petit-dej', 'chia', 3.9, 280, 8, 'vegan', 'Chia au lait d’amande, compotée de fruits rouges et groseilles.', pexels(9022035), 'Pexels'),
  P(6, 'Avocado Toast', 'petit-dej', 'tartines', 5.5, 390, 15, 'veggie', 'Pain au levain, avocat écrasé, œuf au plat, graines et piment d’Espelette.', [local('avocado-toast.jpg'), u('1525351484163-7529414344d8')], 'Unsplash'),
  P(33, 'Tartine Saumon & œuf poché', 'petit-dej', 'tartines', 6.5, 420, 24, '', 'Pain complet, saumon fumé, avocat, œuf poché et aneth.', pexels(6169448), 'Pexels'),
  P(34, 'Tartine Cacahuète & banane', 'petit-dej', 'tartines', 3.9, 410, 13, 'vegan', 'Pain complet, beurre de cacahuète, banane et graines de chia.', pexels(6823299), 'Pexels'),
  P(35, 'Tartine Cacahuète & fruits rouges', 'petit-dej', 'tartines', 3.9, 400, 12, 'vegan', 'Pain au levain, beurre de cacahuète et compotée de fruits rouges.', pexels(6659689), 'Pexels'),
  P(36, 'Pancakes à la banane', 'petit-dej', 'pancakes', 4.5, 430, 14, 'veggie', 'Pancakes à l’avoine et à la banane, sans sucre ajouté.', pexels(4725660), 'Pexels'),
  P(37, 'Mini pancakes & coulis', 'petit-dej', 'pancakes', 3.9, 360, 11, 'veggie', 'Mini pancakes moelleux, rondelles de banane et coulis de framboise.', pexels(4725658), 'Pexels'),

  // ——— Wraps & sandwichs ———
  P(38, 'Wrap Poulet grillé', 'sandwichs', 'wraps', 6.5, 520, 31, '', 'Tortilla complète, poulet grillé, crudités et sauce yaourt-herbes.', pexels(9624298), 'Pexels'),
  P(39, 'Wrap Bœuf épicé', 'sandwichs', 'wraps', 6.9, 560, 29, '', 'Bœuf effiloché aux épices, chou rouge, oignons et salade.', pexels(14774691), 'Pexels', ['Épicé']),
  P(40, 'Club Sandwich complet', 'sandwichs', 'sandwichs', 6.5, 540, 30, '', 'Pain complet toasté, poulet, crudités, tomate et sauce légère.', pexels(28681955), 'Pexels'),
  P(41, 'Bagel Saumon & fromage frais', 'sandwichs', 'sandwichs', 7.5, 480, 24, '', 'Bagel aux graines, saumon fumé, fromage frais, câpres et roquette.', pexels(9691647), 'Pexels'),
  P(42, 'Pain Falafel', 'sandwichs', 'sandwichs', 5.9, 590, 19, 'vegan', 'Pain complet, falafels, poivrons grillés, salade et sauce tahini.', pexels(6546029), 'Pexels'),
  P(43, 'Croque Légumes & cheddar', 'sandwichs', 'sandwichs', 5.5, 470, 19, 'veggie', 'Pain de mie complet, légumes grillés, cheddar et salade.', pexels(5006444), 'Pexels'),
  P(44, 'Club Poulet & avocat', 'sandwichs', 'sandwichs', 6.9, 560, 32, '', 'Triple club au poulet, avocat, tomate et jeunes pousses.', pexels(40441630), 'Pexels'),

  // ——— Soupes & plats chauds ———
  P(45, 'Velouté Butternut', 'chaud', 'soupes', 4.5, 220, 5, 'vegan', 'Courge butternut, lait de coco, graines de courge torréfiées.', pexels(1277483), 'Pexels', ['Light']),
  P(46, 'Soupe Miso', 'chaud', 'soupes', 3.9, 140, 9, 'vegan', 'Bouillon miso, tofu soyeux, algues wakamé et oignons verts.', pexels(31256392), 'Pexels'),
  P(47, 'Velouté Champignons', 'chaud', 'soupes', 4.5, 240, 7, 'veggie', 'Champignons de Paris, crème légère et persil.', pexels(1707270), 'Pexels'),
  P(48, 'Minestrone', 'chaud', 'soupes', 4.5, 260, 10, 'vegan', 'Légumes de saison, haricots blancs et petites pâtes.', pexels(34389369), 'Pexels'),
  P(49, 'Dahl de lentilles corail', 'chaud', 'plats', 6.5, 480, 22, 'vegan', 'Lentilles corail, tomates, épices douces et coriandre.', pexels(33709317), 'Pexels'),
  P(50, 'Chili & chips de maïs', 'chaud', 'plats', 7.5, 590, 30, '', 'Chili de bœuf aux haricots rouges, chips de maïs et coriandre.', pexels(14866629), 'Pexels', ['Épicé']),
  P(51, 'Poulet grillé & légumes rôtis', 'chaud', 'plats', 8.5, 560, 42, '', 'Cuisse de poulet marinée, carottes, courgettes et chou-fleur rôtis.', pexels(19615783), 'Pexels', ['Riche en protéines']),
  P(52, 'Pâtes complètes au pesto', 'chaud', 'plats', 6.9, 580, 18, 'veggie', 'Tagliatelles complètes, pesto de basilic maison et parmesan.', pexels(4162492), 'Pexels'),
  P(53, 'Spaghetti de courgette au pesto', 'chaud', 'plats', 6.5, 320, 9, 'vegan', 'Courgettes taillées en spaghetti, pesto au basilic sans fromage.', pexels(14818835), 'Pexels', ['Light']),
  P(54, 'Poulet & tagliatelles aux épinards', 'chaud', 'plats', 8.5, 610, 38, '', 'Tagliatelles aux épinards, poulet grillé et roquette.', pexels(4730661), 'Pexels'),

  // ——— Boissons ———
  P(7, 'Smoothie Green Power', 'boissons', 'smoothies', 4.5, 210, 6, 'vegan', 'Épinard, banane, pomme, gingembre, lait de coco.', [local('smoothie.jpg'), u('1505252585461-04db1eb84625')], 'Unsplash'),
  P(55, 'Jus Carotte-orange-gingembre', 'boissons', 'smoothies', 3.9, 140, 2, 'vegan', 'Jus pressé à froid : carotte, orange et gingembre frais.', pexels(4443490), 'Pexels'),
  P(56, 'Smoothie Carotte-pomme', 'boissons', 'smoothies', 3.9, 160, 2, 'vegan', 'Carotte, pomme, citron et une pointe de cannelle.', pexels(10791062), 'Pexels'),
  P(57, 'Coffret 4 jus pressés', 'boissons', 'smoothies', 13.9, 560, 8, 'vegan', 'Quatre jus pressés à froid pour la semaine : fruits rouges, agrumes, vert, carotte.', pexels(4443492), 'Pexels'),
  P(58, 'Limonade Citron-menthe', 'boissons', 'fraiches', 2.9, 90, 0, 'vegan', 'Citrons pressés, menthe fraîche, légèrement sucrée au sirop d’agave.', pexels(33107436), 'Pexels'),
  P(59, 'Citronnade pétillante', 'boissons', 'fraiches', 2.9, 80, 0, 'vegan', 'Eau gazeuse, citron vert, menthe et concombre.', pexels(34472822), 'Pexels'),
  P(60, 'Thé glacé Pêche', 'boissons', 'fraiches', 2.9, 70, 0, 'vegan', 'Thé noir infusé à froid, purée de pêche, peu sucré.', pexels(25935078), 'Pexels'),
  P(61, 'Matcha Latte', 'boissons', 'matcha', 4.5, 150, 6, 'vegan', 'Matcha de cérémonie, lait d’avoine moussé.', pexels(5168518), 'Pexels'),
  P(62, 'Iced Matcha Latte', 'boissons', 'matcha', 4.9, 140, 5, 'vegan', 'Matcha glacé, lait d’avoine et glaçons.', pexels(32713604), 'Pexels', ['Nouveau']),

  // ——— Snacks & desserts ———
  P(63, 'Energy balls (x4)', 'snacks', 'snacks', 3.5, 260, 7, 'vegan', 'Dattes, flocons d’avoine, cacao et noix de cajou.', pexels(29851955), 'Pexels', ['Spécial examens']),
  P(64, 'Houmous & pois chiches grillés', 'snacks', 'snacks', 3.5, 230, 9, 'vegan', 'Houmous maison, pois chiches grillés, paprika et huile d’olive.', pexels(9304931), 'Pexels'),
  P(65, 'Banana bread', 'snacks', 'desserts', 2.9, 280, 6, 'veggie', 'Cake à la banane, farine complète, sans sucre raffiné.', pexels(2067621), 'Pexels'),
  P(66, 'Salade de fruits frais', 'snacks', 'desserts', 3.5, 150, 2, 'vegan', 'Fraises, myrtilles, mangue, raisin et ananas.', pexels(1546896), 'Pexels', ['Light']),
  P(67, 'Bol Kiwi-mangue & granola', 'snacks', 'desserts', 4.5, 320, 9, 'veggie', 'Yaourt, kiwi, mangue, banane et granola croustillant.', pexels(25539500), 'Pexels'),
  P(68, 'Fruits rouges & menthe', 'snacks', 'desserts', 3.9, 140, 2, 'vegan', 'Fraises, myrtilles, mûres, mangue et menthe fraîche.', pexels(8131361), 'Pexels'),
];

export const DIETS = [
  { id: 'vegan', label: 'Vegan', test: (p) => p.diet === 'vegan' },
  { id: 'veggie', label: 'Végétarien', test: (p) => p.diet === 'vegan' || p.diet === 'veggie' },
  { id: 'protein', label: 'Riche en protéines (25 g et +)', test: (p) => p.protein >= 25 },
  { id: 'light', label: 'Moins de 400 kcal', test: (p) => p.kcal < 400 },
];

export const SORTS = [
  { id: 'default', label: 'Par catégorie' },
  { id: 'price-asc', label: 'Prix croissant' },
  { id: 'price-desc', label: 'Prix décroissant' },
  { id: 'kcal-asc', label: 'Calories croissantes' },
  { id: 'protein-desc', label: 'Protéines décroissantes' },
];
