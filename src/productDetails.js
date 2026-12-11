// Fiches détaillées des produits : ingrédients, allergènes, conservation.
// Les valeurs nutritionnelles complètes sont calculées à partir des calories
// et des protéines du catalogue (valeurs indicatives).

// Allergènes à déclaration obligatoire (règlement UE 1169/2011)
export const ALLERGENS = {
  gluten: 'Gluten',
  crustaces: 'Crustacés',
  oeufs: 'Œufs',
  poisson: 'Poisson',
  arachides: 'Arachides',
  soja: 'Soja',
  lait: 'Lait',
  fruitsCoque: 'Fruits à coque',
  celeri: 'Céleri',
  moutarde: 'Moutarde',
  sesame: 'Sésame',
  sulfites: 'Sulfites',
  mollusques: 'Mollusques',
};

// t : type de produit, sert à la répartition glucides / lipides et à la conservation
// 'plat' (froid), 'chaud' (à réchauffer), 'petitdej', 'boisson', 'dessert'
const D = (t, ing, al = [], extra = {}) => ({ t, ing, al, ...extra });

export const DETAILS = {
  // ——— Bowls ———
  1: D('plat', ['Quinoa', 'Pois chiches rôtis au paprika', 'Avocat', 'Chou rouge', 'Carotte râpée', 'Graines de courge', 'Sauce tahini-citron'], ['sesame']),
  9: D('plat', ['Patate douce rôtie', 'Pois chiches', 'Avocat', 'Pousses d’épinard', 'Quinoa', 'Citron', 'Huile d’olive'], []),
  10: D('plat', ['Falafels maison', 'Chou kale massé', 'Boulgour aux petits pois', 'Oignons rouges pickles', 'Sauce yaourt de soja aux herbes'], ['gluten', 'soja', 'sesame']),
  11: D('plat', ['Lentilles corail', 'Lait de coco', 'Riz basmati', 'Tomates', 'Pistaches', 'Coriandre', 'Curcuma, cumin'], ['fruitsCoque']),
  2: D('plat', ['Riz complet', 'Saumon mariné', 'Edamame', 'Mangue', 'Concombre', 'Graines de sésame', 'Sauce teriyaki maison'], ['poisson', 'soja', 'sesame', 'gluten']),
  12: D('plat', ['Crevettes cuites', 'Avocat', 'Carottes', 'Edamame', 'Riz vinaigré', 'Sauce sésame'], ['crustaces', 'soja', 'sesame']),
  13: D('plat', ['Tofu mariné au soja', 'Maïs', 'Chou rouge', 'Radis', 'Riz complet', 'Oignon vert', 'Sauce soja'], ['soja', 'gluten']),
  14: D('plat', ['Thon mi-cuit', 'Salade d’algues wakamé', 'Tomates cerises', 'Riz vinaigré', 'Sésame', 'Sauce ponzu'], ['poisson', 'soja', 'sesame']),
  8: D('plat', ['Haricots noirs', 'Maïs grillé', 'Riz', 'Guacamole', 'Salsa tomate', 'Crème au citron vert', 'Coriandre'], ['lait']),
  15: D('chaud', ['Riz', 'Bœuf mariné', 'Carottes, courgettes et épinards sautés', 'Kimchi', 'Œuf au plat', 'Sauce gochujang'], ['oeufs', 'soja', 'sesame', 'gluten']),
  16: D('plat', ['Houmous', 'Falafels', 'Taboulé au persil', 'Tomates', 'Concombre', 'Pain pita complet'], ['gluten', 'sesame']),
  17: D('chaud', ['Poulet mijoté', 'Sauce curry doux au lait de coco', 'Riz basmati', 'Légumes du moment', 'Coriandre'], ['celeri']),
  18: D('plat', ['Riz complet', 'Œufs mollets', 'Concombre', 'Tomates', 'Champignons sautés', 'Mélange de graines', 'Sauce soja'], ['oeufs', 'soja', 'gluten']),

  // ——— Salades ———
  4: D('plat', ['Mesclun', 'Figues fraîches', 'Radis et concombre', 'Fromage frais', 'Graines de courge', 'Vinaigrette balsamique'], ['lait', 'sulfites']),
  19: D('plat', ['Tomates', 'Concombre', 'Poivron', 'Olives de Kalamata', 'Oignon rouge', 'Feta AOP', 'Origan, huile d’olive'], ['lait']),
  20: D('plat', ['Betterave rôtie', 'Jeunes pousses d’épinard', 'Feta', 'Noix', 'Vinaigrette au miel'], ['lait', 'fruitsCoque', 'moutarde']),
  21: D('plat', ['Chèvre gratiné sur pain complet', 'Mesclun', 'Betterave', 'Fruits rouges', 'Graines germées', 'Vinaigrette au miel'], ['lait', 'gluten', 'moutarde']),
  22: D('plat', ['Betterave', 'Noix de pécan', 'Grenade', 'Baies', 'Roquette', 'Vinaigrette à l’érable'], ['fruitsCoque', 'moutarde']),
  3: D('plat', ['Poulet grillé', 'Romaine', 'Parmesan', 'Croûtons de pain complet', 'Sauce yaourt-citron'], ['gluten', 'lait', 'oeufs']),
  23: D('plat', ['Thon', 'Œufs durs', 'Haricots verts', 'Pois chiches', 'Tomates', 'Olives', 'Vinaigrette moutarde'], ['poisson', 'oeufs', 'moutarde']),
  24: D('plat', ['Maïs', 'Œufs de caille', 'Poivrons', 'Quinoa', 'Herbes fraîches', 'Vinaigrette citron'], ['oeufs']),
  25: D('plat', ['Œuf poché', 'Laitue', 'Tomates cerises', 'Radis', 'Croûtons complets', 'Vinaigrette moutarde'], ['oeufs', 'gluten', 'moutarde']),
  26: D('plat', ['Poulet grillé', 'Haricots blancs', 'Crudités', 'Fromage', 'Crackers complets'], ['gluten', 'lait']),

  // ——— Petit-déjeuner ———
  5: D('petitdej', ['Yaourt nature', 'Flocons d’avoine', 'Myrtilles', 'Framboises', 'Grenade', 'Miel'], ['lait', 'gluten']),
  27: D('petitdej', ['Yaourt grec', 'Granola maison (avoine, amandes, miel)', 'Fruits rouges frais'], ['lait', 'gluten', 'fruitsCoque']),
  28: D('petitdej', ['Granola croustillant', 'Yaourt', 'Cerises', 'Myrtilles', 'Menthe fraîche'], ['lait', 'gluten', 'fruitsCoque']),
  29: D('petitdej', ['Flocons d’avoine', 'Lait d’amande', 'Noix de pécan', 'Myrtilles', 'Framboises', 'Sirop d’érable'], ['gluten', 'fruitsCoque']),
  30: D('petitdej', ['Flocons d’avoine', 'Lait', 'Graines de chia', 'Vanille', 'Miel'], ['gluten', 'lait']),
  31: D('petitdej', ['Graines de chia', 'Lait de coco', 'Coulis de mangue', 'Fraise'], []),
  32: D('petitdej', ['Graines de chia', 'Lait d’amande', 'Compotée de fruits rouges', 'Groseilles'], ['fruitsCoque']),
  6: D('petitdej', ['Pain au levain', 'Avocat écrasé', 'Œuf au plat', 'Graines de sésame', 'Piment d’Espelette'], ['gluten', 'oeufs', 'sesame']),
  33: D('petitdej', ['Pain complet', 'Saumon fumé', 'Avocat', 'Œuf poché', 'Aneth'], ['gluten', 'poisson', 'oeufs']),
  34: D('petitdej', ['Pain complet', 'Beurre de cacahuète', 'Banane', 'Graines de chia'], ['gluten', 'arachides']),
  35: D('petitdej', ['Pain au levain', 'Beurre de cacahuète', 'Compotée de fruits rouges'], ['gluten', 'arachides']),
  36: D('petitdej', ['Flocons d’avoine', 'Banane', 'Œufs', 'Lait', 'Cannelle'], ['gluten', 'oeufs', 'lait']),
  37: D('petitdej', ['Farine complète', 'Œufs', 'Lait', 'Banane', 'Coulis de framboise'], ['gluten', 'oeufs', 'lait']),

  // ——— Wraps & sandwichs ———
  38: D('plat', ['Tortilla de blé complet', 'Poulet grillé', 'Salade', 'Tomates', 'Carottes', 'Sauce yaourt-herbes'], ['gluten', 'lait']),
  39: D('plat', ['Tortilla de blé', 'Bœuf effiloché aux épices', 'Chou rouge', 'Oignons', 'Salade', 'Sauce chipotle'], ['gluten', 'oeufs', 'moutarde']),
  40: D('plat', ['Pain complet toasté', 'Poulet', 'Laitue', 'Tomate', 'Concombre', 'Sauce légère au fromage blanc'], ['gluten', 'lait', 'oeufs']),
  41: D('plat', ['Bagel aux graines', 'Saumon fumé', 'Fromage frais', 'Câpres', 'Roquette'], ['gluten', 'poisson', 'lait', 'sesame']),
  42: D('plat', ['Pain complet', 'Falafels', 'Poivrons grillés', 'Salade', 'Sauce tahini'], ['gluten', 'sesame']),
  43: D('chaud', ['Pain de mie complet', 'Courgettes et poivrons grillés', 'Cheddar', 'Salade'], ['gluten', 'lait']),
  44: D('plat', ['Pain de mie complet', 'Poulet', 'Avocat', 'Tomate', 'Jeunes pousses', 'Mayonnaise légère'], ['gluten', 'oeufs', 'moutarde']),

  // ——— Soupes & plats chauds ———
  45: D('chaud', ['Courge butternut', 'Lait de coco', 'Oignon', 'Gingembre', 'Graines de courge torréfiées'], []),
  46: D('chaud', ['Bouillon miso', 'Tofu soyeux', 'Algues wakamé', 'Oignons verts'], ['soja']),
  47: D('chaud', ['Champignons de Paris', 'Oignon', 'Crème légère', 'Bouillon de légumes', 'Persil'], ['lait', 'celeri']),
  48: D('chaud', ['Carottes, courgettes, céleri, tomates', 'Haricots blancs', 'Petites pâtes', 'Basilic'], ['gluten', 'celeri']),
  49: D('chaud', ['Lentilles corail', 'Tomates', 'Lait de coco', 'Épices douces', 'Riz basmati', 'Coriandre'], []),
  50: D('chaud', ['Bœuf haché', 'Haricots rouges', 'Tomates', 'Poivrons', 'Chips de maïs', 'Coriandre'], ['celeri']),
  51: D('chaud', ['Cuisse de poulet marinée', 'Carottes rôties', 'Courgettes rôties', 'Chou-fleur rôti', 'Herbes de Provence'], []),
  52: D('chaud', ['Tagliatelles complètes', 'Pesto de basilic maison', 'Parmesan', 'Pignons de pin'], ['gluten', 'lait', 'fruitsCoque']),
  53: D('plat', ['Spaghetti de courgette', 'Pesto au basilic sans fromage', 'Tomates cerises', 'Pignons de pin'], ['fruitsCoque']),
  54: D('chaud', ['Tagliatelles aux épinards', 'Poulet grillé', 'Roquette', 'Crème légère', 'Parmesan'], ['gluten', 'oeufs', 'lait']),

  // ——— Boissons ———
  7: D('boisson', ['Épinard', 'Banane', 'Pomme', 'Gingembre', 'Lait de coco'], [], { vol: '33 cl' }),
  55: D('boisson', ['Carotte', 'Orange', 'Gingembre frais'], [], { vol: '25 cl' }),
  56: D('boisson', ['Carotte', 'Pomme', 'Citron', 'Cannelle'], [], { vol: '25 cl' }),
  57: D('boisson', ['Jus fruits rouges', 'Jus agrumes', 'Jus vert (pomme, céleri, épinard)', 'Jus carotte-gingembre'], ['celeri'], { vol: '4 × 25 cl' }),
  58: D('boisson', ['Eau', 'Citrons pressés', 'Menthe fraîche', 'Sirop d’agave'], [], { vol: '33 cl' }),
  59: D('boisson', ['Eau gazeuse', 'Citron vert', 'Menthe', 'Concombre'], [], { vol: '33 cl' }),
  60: D('boisson', ['Thé noir infusé à froid', 'Purée de pêche', 'Sucre de canne'], [], { vol: '33 cl' }),
  61: D('boisson', ['Matcha de cérémonie', 'Lait d’avoine'], ['gluten'], { vol: '25 cl', note: 'Servi froid, à réchauffer 40 s au micro-ondes si tu le préfères chaud.' }),
  62: D('boisson', ['Matcha', 'Lait d’avoine', 'Glaçons'], ['gluten'], { vol: '33 cl' }),

  // ——— Snacks & desserts ———
  63: D('dessert', ['Dattes', 'Flocons d’avoine', 'Cacao', 'Noix de cajou', 'Noix de coco râpée'], ['gluten', 'fruitsCoque'], { vol: '4 pièces' }),
  64: D('dessert', ['Houmous maison', 'Pois chiches grillés', 'Paprika', 'Huile d’olive', 'Bâtonnets de carotte'], ['sesame']),
  65: D('dessert', ['Banane', 'Farine complète', 'Œufs', 'Beurre', 'Sucre de coco', 'Noix'], ['gluten', 'oeufs', 'lait', 'fruitsCoque']),
  66: D('dessert', ['Fraises', 'Myrtilles', 'Mangue', 'Raisin', 'Ananas'], []),
  67: D('dessert', ['Yaourt', 'Kiwi', 'Mangue', 'Banane', 'Granola'], ['lait', 'gluten', 'fruitsCoque']),
  68: D('dessert', ['Fraises', 'Myrtilles', 'Mûres', 'Mangue', 'Menthe fraîche'], []),
};

// Part des lipides dans les calories hors protéines, selon le type de produit
const FAT_SHARE = { plat: 0.42, chaud: 0.38, petitdej: 0.33, boisson: 0.1, dessert: 0.3 };
const FIBRE = { plat: 0.014, chaud: 0.012, petitdej: 0.013, boisson: 0.008, dessert: 0.012 };

const STORAGE = {
  plat: 'À consommer froid, le jour même. Conservé entre 0 et 4 °C dans le distributeur.',
  chaud: 'À réchauffer 2 min au micro-ondes (couvercle entrouvert). Conservé entre 0 et 4 °C.',
  petitdej: 'À consommer frais, de préférence avant midi. Conservé entre 0 et 4 °C.',
  boisson: 'Bien agiter avant de boire. À consommer dans les 48 h, conservé entre 0 et 4 °C.',
  dessert: 'À consommer dans les 48 h. Conservé entre 0 et 4 °C.',
};

const WEIGHT = { plat: 380, chaud: 400, petitdej: 250, boisson: 330, dessert: 150 };

export function getDetails(p) {
  const d = DETAILS[p.id] ?? D('plat', [], []);
  const rest = Math.max(p.kcal - p.protein * 4, 0);
  const fat = Math.round((rest * FAT_SHARE[d.t]) / 9);
  const carbs = Math.round((rest * (1 - FAT_SHARE[d.t])) / 4);
  return {
    ingredients: d.ing,
    allergens: d.al.map((k) => ALLERGENS[k]),
    portion: d.vol ?? `${WEIGHT[d.t]} g environ`,
    storage: d.note ?? STORAGE[d.t],
    hot: d.t === 'chaud',
    nutrition: [
      { label: 'Énergie', value: `${p.kcal} kcal` },
      { label: 'Protéines', value: `${p.protein} g` },
      { label: 'Glucides', value: `${carbs} g` },
      { label: 'Lipides', value: `${fat} g` },
      { label: 'Fibres', value: `${Math.max(1, Math.round(p.kcal * FIBRE[d.t]))} g` },
    ],
  };
}
