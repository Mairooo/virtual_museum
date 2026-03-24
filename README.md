# Musée Virtuel 3D

Musée virtuel immersif en 3D construit avec [A-Frame](https://aframe.io/), explorable directement dans le navigateur web.

## Aperçu

Ce projet propose une expérience de visite de musée en réalité virtuelle accessible depuis n'importe quel navigateur. Le visiteur peut se déplacer librement dans une salle d'exposition contenant des tableaux célèbres et une statue, le tout dans un environnement 3D interactif.

## Fonctionnalités

- **Navigation libre** en vue à la première personne (souris + clavier)
- **7 tableaux** exposés avec cadres sur les murs de la galerie :
  - *Pigeon's Egg Head* — George Catlin (1830)
  - *Flower of the Fields* — Odilon Redon (1898)
  - *The Annunciation* — Léonard de Vinci (1472)
  - *The Cyclops* — Odilon Redon
  - *Reading* — Julius LeBlanc Stewart (1884)
  - *L'Innocence* — Élisabeth Louise Vigée Le Brun (1787)
  - *Anxiety* — Edvard Munch (1894)
- **Statue 3D** (Fontaine Artémis) au format OBJ
- **Affichage des informations** sur les œuvres en appuyant sur la touche `E`
- Piliers texturés, sol en marbre, banc central, plafond et murs réalistes

## Technologies

- [A-Frame](https://aframe.io/) — Framework WebVR/WebXR
- [aframe-environment-component](https://github.com/supermedium/aframe-environment-component)
- [aframe-physics-system](https://github.com/donmccurdy/aframe-physics-system)
- HTML / CSS / JavaScript vanilla

## Installation

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/<utilisateur>/virtual_museum.git
   cd virtual_museum
   ```

2. Lancer un serveur local (les assets nécessitent un serveur HTTP) :
   ```bash
   npx serve .
   ```
   ou
   ```bash
   python -m http.server 8000
   ```

3. Ouvrir `http://localhost:8000` (ou le port indiqué) dans un navigateur.

## Contrôles

| Touche | Action |
|--------|--------|
| `W A S D` / Flèches | Se déplacer |
| Souris | Regarder autour |
| `E` | Afficher les informations des œuvres (disparaît après 5 secondes) |

## Structure du projet

```
virtual_museum/
├── index.html      # Scène A-Frame principale
├── script.js       # Logique d'affichage des informations
├── style.css       # Styles de base
├── assets/         # Textures, tableaux, modèles 3D
└── README.md
```
