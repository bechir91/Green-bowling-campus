# 🥦 GreenBowl

Site d'un réseau de **distributeurs de plats sains installés dans les établissements scolaires** (lycées, universités, écoles). Les plats sont cuisinés chaque matin et déposés avant 8 h dans les distributeurs réfrigérés. Les élèves achètent sur place (paiement sans contact) ou réservent en ligne. Le site est construit en **React (Vite) + CSS pur**, sans librairie d'animation.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
```

## Animations au scroll

| Effet | Où | Fichier |
|---|---|---|
| Barre de progression de lecture | haut de page | `Navbar.jsx` |
| Navbar qui se cache en descendant / réapparaît en remontant, effet verre | header | `Navbar.jsx` |
| Lien actif selon la section visible | navbar | `useActiveSection` |
| Vidéo de fond qui zoome et s'assombrit au scroll, mot du titre qui change, cartes en verre, bouton pause | Hero | `Hero.jsx` |
| Bandeau défilant dont la vitesse et l'inclinaison suivent la vitesse du scroll | entre sections | `Marquee.jsx` |
| Apparitions (up / left / right / zoom / blur) avec délais en cascade | partout (`data-reveal`) | `useRevealOnScroll` |
| Cartes 3D qui suivent la souris + reflet lumineux | Menu | `Menu.jsx` |
| Section épinglée : l'image s'agrandit jusqu'au plein écran puis le texte apparaît | Concept | `Concept.jsx` |
| Scroll vertical → défilement horizontal des étapes | Comment ça marche | `HowItWorks.jsx` |
| Compteurs animés | Stats | `useCountUp` |
| Fond en parallaxe | Newsletter | `Newsletter.jsx` |
| Bouton « retour en haut » avec anneau de progression | coin bas droit | `BackToTop.jsx` |

`prefers-reduced-motion` est respecté : les animations sont coupées si l'utilisateur le demande.

## Fonctionnalités

- **Carte de 68 produits** (`src/products.js`) répartis en 7 catégories et 18 sous-catégories : bowls, salades, petit-déjeuner, wraps et sandwichs, soupes et plats chauds, boissons, snacks et desserts
- Onglets de catégories avec compteurs, sous-catégories, recherche, filtres (vegan, végétarien, riche en protéines, moins de 400 kcal), tri (prix, calories, protéines), affichage par 12 avec « Afficher plus »
- Réservation en tiroir latéral, quantités, réduction Pass Élève -20 %, sauvegardée dans `localStorage`
- Menu burger : panneau latéral avec liens numérotés, lien vers la carte, infos pratiques
- Logo : mascotte brocoli musclé illustrée avec Canva, détourée en PNG transparent (`public/logo-brocoli.png`, `public/favicon.png`)
- Pages légales (`#/mentions-legales`, `#/confidentialite`, `#/cgu`) : mentions légales avec tous les crédits photos, politique de confidentialité et conditions générales plus protectrices que celles du marché. Les champs surlignés en jaune sont à compléter avec les informations de la société.
- Polices auto-hébergées (`@fontsource`) : le site ne contacte aucun service tiers au chargement
- Fiche détaillée par produit : ingrédients, allergènes, valeurs nutritionnelles, conservation (`src/productDetails.js`)
- Polices : Source Serif 4 (titres) et Source Sans 3 (texte), via Google Fonts
- Carrousel d'avis automatique (pause au survol)
- Formules d'abonnement, formulaire newsletter avec validation
- Menu mobile animé (ouverture circulaire)

## Grille de prix

Les prix (`src/products.js`) sont calés sur le marché de la restauration
saine en libre-service, constaté fin 2026 :

| Référence du marché | Prix constatés | GreenBowl |
| --- | --- | --- |
| Frigos connectés d'entreprise (Popchef, Foodles) | plat 6 à 8,50 €, dessert 1,50 à 3 € | plats 5,50 à 8,50 € |
| Chaînes à emporter (Pret A Manger, Bagelstein) | salade 8,50 à 9,40 €, smoothie 4,90 € | salades 6,50 à 7,90 €, smoothie 4,50 € |
| Poke bowls (Pokawa, indépendants) | 11,50 à 15 € | poke 8,50 à 9,50 € |
| Restaurant universitaire Crous | 1 € la formule (depuis mai 2026) | Pass Élève -20 % |

Positionnement : au niveau des frigos connectés, sous les chaînes à emporter,
avec la réduction Pass Élève pour rester accessible aux élèves.

## Images libres de droits

Les photos viennent d'[Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) et [Pixabay](https://pixabay.com/service/license-summary/). Elles sont redimensionnées et hébergées dans `public/images/` (photos des produits dans `public/images/produits/`, recadrées en 800 × 600) : elles chargent vite et ne dépendent pas des banques d'images.

Dans `src/data.js` et `src/products.js`, chaque image liste d'abord le fichier local, puis son URL d'origine en secours. Si aucune ne charge, `SmartImg` affiche un visuel dégradé.

Pour changer une photo : remplace le fichier dans `public/images/` en gardant le même nom, ou change le nom et l'URL de secours dans `src/data.js`.

### Vidéo de l'accueil

Vidéo d'un chef qui prépare une salade, issue de [Pexels](https://www.pexels.com/video/a-chef-tossing-the-vegetables-salad-in-a-bowl-to-spread-the-dressing-3195728/) (licence Pexels). Elle est ré-encodée en 1280 px sans le son, en WebM (1,2 Mo) et MP4 (1,4 Mo), dans `public/videos/`. L'image `public/images/hero-video-poster.jpg` s'affiche pendant le chargement. La vidéo se met en pause quand l'accueil sort de l'écran, et elle ne démarre pas si l'appareil demande moins d'animations.
