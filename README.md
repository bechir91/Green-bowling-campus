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
| Titre révélé mot par mot, parallaxe multi-couches (emojis, blobs, assiette qui tourne) | Hero | `Hero.jsx` |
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

Toutes les photos viennent d'[Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) et [Pixabay](https://pixabay.com/service/license-summary/), chargées depuis leurs CDN. Elles sont déclarées dans `src/data.js`.
Chaque image a plusieurs sources : si la première ne charge pas, `SmartImg` passe à la suivante, puis affiche un visuel dégradé.
Pour changer une photo, remplace simplement son identifiant dans `src/data.js`.
