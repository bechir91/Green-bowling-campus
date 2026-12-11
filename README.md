# 🥗 GreenBowl Campus

Site vitrine + commande de plats healthy pour étudiants, en **React (Vite) + CSS pur**, sans librairie d'animation.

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

- Menu filtrable par catégorie + recherche, macros (kcal / protéines) par plat
- Panier en tiroir latéral, quantités, réduction étudiante -20 %, sauvegardé dans `localStorage`
- Carrousel d'avis automatique (pause au survol)
- Formules d'abonnement, formulaire newsletter avec validation
- Menu mobile animé (ouverture circulaire)

## Images libres de droits

Les 12 photos viennent d'[Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) et [Pixabay](https://pixabay.com/service/license-summary/). Elles sont redimensionnées et hébergées dans `public/images/` : elles chargent vite et ne dépendent pas des banques d'images.

Dans `src/data.js`, chaque image liste d'abord le fichier local, puis son URL d'origine en secours. Si aucune ne charge, `SmartImg` affiche un visuel dégradé.

Pour changer une photo : remplace le fichier dans `public/images/` en gardant le même nom, ou change le nom et l'URL de secours dans `src/data.js`.

### Vidéo de l'accueil

Vidéo d'un chef qui prépare une salade, issue de [Pexels](https://www.pexels.com/video/a-chef-tossing-the-vegetables-salad-in-a-bowl-to-spread-the-dressing-3195728/) (licence Pexels). Elle est ré-encodée en 1280 px sans le son, en WebM (1,2 Mo) et MP4 (1,4 Mo), dans `public/videos/`. L'image `public/images/hero-video-poster.jpg` s'affiche pendant le chargement. La vidéo se met en pause quand l'accueil sort de l'écran, et elle ne démarre pas si l'appareil demande moins d'animations.
