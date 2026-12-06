# Pouki le petit dragon arc-en-ciel

Jeu de plateforme 2D pour enfant (6 ans), en HTML5 Canvas et JavaScript pur.
5 mondes de 3 niveaux (environ 10 minutes par monde), chacun terminé par un mini-boss.
Aucune dépendance, aucun build, aucun fichier son ou image externe : tout est dessiné et synthétisé en code.
Le jeu est une PWA : installable et jouable hors ligne.

**Jouer :** https://babas50.github.io/Pouki-aventure/

## Intégration à Super CP (usage principal)

Super CP gère la durée de jeu. Deux façons de la transmettre, au choix :

```html
<!-- 1. Par l'adresse : 20 min par jour, cadenas parent caché -->
<iframe src="https://babas50.github.io/Pouki-aventure/?temps=20&parent=0"
        allow="gamepad; fullscreen; autoplay" style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

```js
// 2. Par message, une fois le jeu chargé (utile si la durée vient des réglages de Super CP)
const frame = document.querySelector("iframe");
window.addEventListener("message", e => {
  const m = e.data || {};
  if (m.type === "pouki:pret") frame.contentWindow.postMessage({ type: "pouki:config", temps: 20, parent: false }, "*");
  if (m.type === "pouki:temps-ecoule") { /* revenir au menu de Super CP */ }
  if (m.type === "pouki:quitter") { /* l'enfant a appuyé sur « quitter » : fermer le jeu, revenir au menu */ }
  if (m.type === "pouki:monde-termine") { /* récompense : m.monde (1 à 5), m.nom, m.gemmes */ }
  if (m.type === "pouki:jeu-termine") { /* les 5 mondes sont finis */ }
});
```

`temps` est en minutes par jour (`0` = illimité). Le réglage de Super CP passe avant celui du jeu.
Détails plus bas, section « Intégrer à Super CP ».

## Contenu du dossier

```
pouki/
├── index.html            page du jeu (styles + boutons tactiles)
├── manifest.webmanifest  manifeste PWA
├── sw.js                 service worker (hors ligne)
├── js/levels.js          les niveaux, décrits en texte
├── js/audio.js           sons et musique (WebAudio)
├── js/input.js           clavier, manette, tactile
├── js/temps.js           temps de jeu (espace parent, pilotage par Super CP)
├── js/game.js            moteur du jeu
└── icons/                icônes de l'application
```

Tous les chemins sont relatifs : le dossier fonctionne tel quel où qu'on le copie.

## Commandes

| Action | Manette | Clavier | Tactile |
|---|---|---|---|
| Courir | stick gauche ou croix | flèches (ou Q/D) | flèches à gauche |
| Sauter / double saut | A | Espace ou flèche haut | gros bouton vert |
| Dash arc-en-ciel | X (ou B, gâchettes) | Shift (ou X) | bouton violet |

## Installer le jeu (jouer sans internet)

Le jeu est une application web installable (PWA). Dès la première visite, il enregistre tous ses fichiers sur l'appareil
(il n'y en a que 12 : les sons et les images sont créés par le code). Ensuite, il fonctionne entièrement sans internet.

- **Android (Chrome) :** ouvrir https://babas50.github.io/Pouki-aventure/, puis cadenas > calcul > **Installer Pouki sur cet appareil**.
  À défaut : menu ⋮ > **Installer l'application** (ou **Ajouter à l'écran d'accueil**).
- **iPhone / iPad (Safari obligatoire) :** bouton **Partager** > **Sur l'écran d'accueil**. L'espace parent affiche cette aide sur iPhone.
- **Ordinateur (Chrome, Edge) :** icône d'installation dans la barre d'adresse, ou bouton dans l'espace parent.
- Le bouton d'installation est volontairement dans l'espace parent, pour que l'enfant ne tombe pas dessus.
- Mises à jour : quand le jeu est en ligne, il vérifie s'il existe une nouvelle version et la met en cache automatiquement.
  Pour publier une mise à jour, changer `VERSION` dans `sw.js`.

## Temps de jeu (contrôle parental)

- Bouton **cadenas** en haut à droite : l'espace parent s'ouvre après un petit calcul (ex. 6 × 7), que l'enfant ne sait pas faire.
- Choix de la durée **par jour** : illimité, 10, 15, 20, 30, 45 ou 60 min. Le réglage est enregistré dans le navigateur.
  Le compteur repart à zéro chaque jour, et peut être remis à zéro à la main.
- Pendant le jeu, un petit soleil se vide doucement (aucun texte). Une minute avant la fin, il clignote et un son prévient.
- Quand le temps est écoulé, Pouki s'endort sur son nuage et le jeu s'arrête. Il reprend si le parent rallonge le temps.
- Le temps ne compte que pendant qu'on joue (pas sur l'écran titre, ni dans l'espace parent, ni quand l'onglet est caché).

Limite connue : le réglage est stocké localement. Un enfant qui sait vider les données du navigateur peut le contourner.
Pour un contrôle plus solide, c'est le logiciel hôte (Super CP) qui fixe la durée (voir plus bas).

## Tester en local

Le service worker exige un serveur (pas `file://`). Dans le dossier :

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000

## Publier sur GitHub Pages

1. Créer un dépôt (ex. `pouki`) et y déposer le contenu du dossier à la racine.
2. Dans le dépôt : **Settings > Pages > Build and deployment > Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Après une minute, le jeu est en ligne sur `https://<votre-compte>.github.io/pouki/`.
4. Sur tablette ou PC, le navigateur propose « Installer » / « Ajouter à l'écran d'accueil ».

## Intégrer à Super CP

Trois possibilités, de la plus simple à la plus intégrée :

1. **Lien** : un bouton dans Super CP qui ouvre l'URL GitHub Pages du jeu.
2. **Sous-dossier** : copier le dossier `pouki/` dans le dépôt de Super CP (ex. `jeux/pouki/`) et faire un lien vers `jeux/pouki/index.html`.
   Le service worker de Pouki ne s'applique qu'à son propre dossier, il ne gêne pas celui de Super CP.
   Si Super CP a déjà son service worker et qu'on préfère n'en avoir qu'un, supprimer la dernière balise `<script>` de `index.html`
   et ajouter les fichiers de Pouki à la liste de cache de Super CP.
3. **Iframe** : `<iframe src="jeux/pouki/index.html" allow="gamepad; fullscreen; autoplay" style="width:100%;aspect-ratio:16/9;border:0"></iframe>`

### Piloter le temps de jeu depuis Super CP

Le réglage de Super CP est prioritaire sur celui de l'espace parent du jeu (les boutons de durée sont alors grisés).

Par l'adresse :

```
jeux/pouki/index.html?temps=20            20 minutes par jour (0 = illimité)
jeux/pouki/index.html?temps=20&parent=0   idem, et le bouton cadenas est caché
```

Par message (iframe), par exemple pour appliquer le réglage parental de Super CP :

```js
const jeu = document.querySelector("iframe").contentWindow;
jeu.postMessage({ type: "pouki:config", temps: 20, parent: false }, "*");
// temps: null rend la main au réglage local ; remiseAZero: true remet le compteur du jour à zéro
```

Messages envoyés par le jeu à Super CP :

```js
window.addEventListener("message", e => {
  const m = e.data || {};
  if (m.type === "pouki:pret") { /* le jeu est chargé : envoyer pouki:config ici */ }
  if (m.type === "pouki:temps-ecoule") { /* ex. fermer le jeu, revenir au menu */ }
  if (m.type === "pouki:monde-termine") { console.log("Monde fini :", m.monde, m.nom, m.gemmes, "gemmes"); }
  if (m.type === "pouki:jeu-termine") { console.log("Les 5 mondes sont finis !"); }
});
```

Le jeu reste 100 % autonome : sans Super CP, il utilise son propre réglage.

## Version autonome sur son propre dépôt

Le même dossier sert aux deux usages. Conseil : le dépôt `pouki` est la source, et Super CP en contient une copie
(copie du dossier à chaque version, ou sous-module git `git submodule add <url-du-depot-pouki> jeux/pouki`).

## Mondes, progression et sauvegarde

| Monde | Nouveauté | Mini-boss |
|---|---|---|
| 1. Prairie | courir, sauter, double saut, ressort | Nuage Grognon (s'endort au sol) |
| 2. Plage | plateformes mobiles | Crabe Grognon (fonce puis a le tournis) |
| 3. Forêt de bonbons | ressorts, Grisous volants, ascenseur | Guimauve sauteuse (se repose après 3 sauts) |
| 4. Grotte de cristal | tunnels, dash arc-en-ciel | Golem (fonce, fait tomber des cristaux) |
| 5. Château dans le ciel | chemins de nuages | Roi Orage |

- Après le titre, l'enfant arrive sur la **carte des mondes**. Un monde s'ouvre quand le précédent est fini (cadenas sinon).
- La progression est **sauvegardée automatiquement** dans le navigateur (niveau et dernier point de contrôle).
  En revenant sur le monde en cours, on reprend là où on s'était arrêté. Un monde déjà fini se rejoue depuis le début.
- Le bouton **maison** ramène à la carte pendant une partie.
- Le bouton **quitter** (porte rose, en haut à gauche du titre et de la carte) demande deux appuis, pour éviter les sorties par erreur.
  Dans Super CP, il envoie `pouki:quitter`. Seul, le jeu essaie de fermer la fenêtre ; si le navigateur refuse, Pouki s'endort et un bouton permet de revenir.
- Sur téléphone, les boutons tactiles n'apparaissent que pendant le jeu. En portrait, le jeu se place en haut et les boutons dessous ; une icône invite à tourner le téléphone.
- **Espace parent** (cadenas) : en plus du temps de jeu, lancer n'importe quel monde, débloquer tous les mondes, ou effacer la progression.

## Ajouter ou modifier un niveau

Tout est dans `js/levels.js` :

- `POUKI_CHUNKS` : une bibliothèque de morceaux de 12 lignes (légende en tête du fichier : `#` sol, `-` nuage, `o` gemme,
  `e` ennemi, `^` ressort, `m`/`v` plateformes mobiles, `c` point de contrôle, `B` arène du boss, `g` arrivée…).
- `POUKI_WORLDS` : chaque monde liste ses niveaux, et chaque niveau est une simple liste de noms de morceaux.
  Un niveau normal finit par `"arrivee"`, le dernier niveau d'un monde finit par `"boss"`.
- `POUKI_THEMES` : les couleurs et les décors de chaque monde.

Si vous ajoutez des fichiers au jeu, ajoutez-les aussi à la liste `FILES` de `sw.js` et changez `VERSION`.

## Règles du jeu (douces)

- 5 cœurs. Tomber dans un trou ramène au dernier point de contrôle (fleur). À zéro cœur, on repart du point de contrôle avec tous ses cœurs : pas de « game over ».
- Chaque gemme et chaque Grisou libéré (sauter dessus ou le traverser en dash) repeint une zone du monde en couleurs.
- Chaque mini-boss a un moment où il est sans défense (il dort, a le tournis ou se repose) : sauter 3 fois sur sa tête. Feux d'artifice !
- Le nouveau monde s'ouvre sur la carte.
