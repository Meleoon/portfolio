# Portfolio montage vidéo — instructions pour Claude Code

## Le projet
Site portfolio statique (HTML / CSS / JS, sans framework, sans build) pour un monteur vidéo.
Hébergé sur GitHub et publié par **GitHub Pages** : https://meleoon.github.io/portfolio/ (branche `main`, racine, pas de build).
Le site est servi sous `/portfolio/` : tous les chemins doivent rester relatifs (jamais de `/` au début).
L'ancien projet Netlify (meleon.netlify.app) est figé : crédits gratuits épuisés le 11/12/2026.

## Structure (site actuel, à la racine → meleoon.github.io/portfolio)
- `index.html` — squelette des sections (ne contient pas de contenu perso)
- `js/data.js` — **TOUT le contenu** : pseudo, bio, photo, logiciels, stats, contacts, montages, playlists, avis
- `js/app.js` — génère le site à partir de `data.js` + effets vidéo
- `js/tabs.js` — onglets Accueil / À propos (fiche joueur, chiffres, contact ; `#contact` ouvre À propos) :
  chaque vue est un `[data-view]`, chaque onglet un `[data-tab]`, l'ancre de l'URL choisit la vue
- Montages : TOUS ceux de la playlist dans data.js, groupés par créateur ; les 3 plus vus visibles, le reste
  dans un carrousel à flèches (`.reel`). Responsive testé à 375 / 768 / 1024 / 1366 / 1920 px.
- `css/style.css` — toute la DA
- `assets/avatar.webp` — photo de profil ; `assets/refs/` — images de référence de la DA (non publiées)

Mise en page « bureau » (gros nom, fenêtres déplaçables, cartes avec gros chiffres, rangée de stats, cartes
« Ta vidéo ? » en fin de liste) + effets vidéo : écran de démarrage façon cartouche (repris de l'ancienne version), viseur caméra, timecode REC,
timelines V2/V1/A1, coupes franches RVB sur les titres, grain très léger. Texte courant en IBM Plex Mono (lisibilité).
**Pas de filtre VHS sur les miniatures YouTube** (demande explicite), effets globaux discrets (ça fatiguait les yeux).

## Ancienne version (archive, `v2/` → meleoon.github.io/portfolio/v2/)
La toute première version du site (DA « jeu pixel », écran PRESS START, console rose) est gardée en mémoire dans
`v2/` (le dossier s'appelle v2 parce que c'est l'adresse demandée). Elle lit le **même** `js/data.js` et `js/tabs.js`
(chemins en `../`). Ne plus la faire évoluer sauf demande ; toutes les nouveautés vont sur le site à la racine.

## Direction artistique (à respecter)
Mélange de deux références :
1. **Zine vert/noir** (`ref-zine-vert.jpg`) : vert lime + noir, bordures noires épaisses, ombres dures décalées,
   étiquettes style `>> TITRE !!`, blocs légèrement penchés, étoiles, stickers, grille en fond.
2. **Jeu rétro pixel néon** (`ref-pixel-neon.jpg`) : fond noir étoilé, HUD en haut (XP / PLAYER 01 / barre de vie),
   gros titre pixel rose avec ombre verte, bouton START qui clignote, bandeaux défilants lavande,
   sections "Level 01, 02…", fenêtres rétro rose pâle, console portable rose, sol en pixels.

Règles :
- Palette dans `:root` de `style.css` (noir, lime, rose néon, vert menthe, lavande, jaune étoile). Ne pas en ajouter sans raison.
- Polices : Jersey 10 (gros titres pixel), Sedgwick Ave Display (tags graffiti : pseudo, nom), Silkscreen (étiquettes),
  Pixelify Sans (texte), Sedgwick Ave (annotations au marqueur). Ne pas revenir à Press Start 2P / VT323 / Inter / Space Mono : trop génériques.
- Animations "saccadées" (`steps()`), jamais de dégradés doux ou d'ombres floues façon template moderne.
- Pas de personnages sous copyright (Transformers, Nintendo, etc.) : uniquement des éléments pixel originaux.
- Toujours responsive mobile + respecter `prefers-reduced-motion`.

## Couche VFX de l'ancienne version (v2/css/fx.css + v2/js/fx.js)
Effets de l'archive (scintillement retiré, filtre VHS des miniatures retiré) :
- écran de boot façon cartouche (1 fois par visite, clic pour passer)
- scanlines CRT, vignette, grain animé, flicker
- HUD : ● REC + timecode 60 fps lié au scroll + barre d'XP = progression de la page
- timelines de montage (pistes V2 / V1 / A1) avec tête de lecture qui suit le scroll
- glitch RGB sur les titres, bandeau « LEVEL 0X — START ! » à chaque section
- survol des vidéos en mode VHS (PLAY SP, lignes de tracking)
- particules pixel au clic + traînée au curseur, curseur pixel
- touches « fait main » : scotch, annotations au marqueur, gribouillis, tampon DISPO, sticker NEW!
- parallax du hero, lettres qui sautent, ciel pixel + soleil rayé
- cheat code : ↑↑↓↓←→←→BA (ou 5 taps sur la photo de profil)
Tout est coupé si `prefers-reduced-motion`. Le style doit rester « fait main / monteur », jamais lisse ou générique.

## Structure marketing de l'Accueil (conseil d'un expert, construit « comme un short »)
1. Hook : les plus grosses data dans le hero (`#hook` : vues générées, créateurs, record)
2. Medley des créateurs : montages groupés par chaîne avec leurs stats (`#creators`, champ `chaine` de data.js)
3. Preuve sociale : témoignages vidéo (`avis` avec `lien`, section cachée tant que `afficherAvis: false`)
4. Process (`process` dans data.js, brouillon à valider)
5. Offres avec prix (`offres` dans data.js) puis CTA final vers le contact.
Ne jamais inventer de prix, de stats ni de témoignages : tout vient du créateur.

## Avis clients
N'afficher que de **vrais** avis, avec l'accord des personnes. Ne jamais inventer d'avis.
Un avis avec `aRemplacer: true` s'affiche comme un emplacement vide.

## À faire au premier démarrage
1. Me demander : pseudo, bio, liens YouTube des montages (titre + description + tags), liens des playlists,
   lien de la chaîne YouTube, pseudo Discord (+ lien serveur), e-mail éventuel, vrais avis clients.
2. Remplir `js/data.js`.
3. Remplacer l'avatar par ma photo (je la mettrai dans `assets/`), et mettre à jour `SITE.avatar`.
4. Lancer un serveur local (`python3 -m http.server 8000`) pour que je voie le résultat.
5. Une fois validé : `git init`, commit, créer le dépôt GitHub `portfolio` (via `gh` si connecté) et push.

## Workflow habituel
- Modifier → je vérifie en local → commit avec un message clair → push sur `main` → GitHub Pages republie seul (~1 min).
- Pour ajouter une vidéo : ajouter une entrée dans `SITE.montages` de `data.js`, rien d'autre.
