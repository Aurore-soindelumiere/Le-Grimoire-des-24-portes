# Le Grimoire des 24 portes

*Un décembre un peu moins ordinaire, un peu plus magique.*

Calendrier de l’Avent interactif 2026 : 24 portes, 24 expériences, 24 trésors, un coffre magique, des pages secrètes, une boutique enchantée et l’espace de lancement du **Grimoire de mon foyer**.

C’est une application web **100 % statique** (HTML, CSS et JavaScript) :

- pas de serveur ni de base de données, pas de compte, pas d’API payante ;
- aucune dépendance à installer, aucune étape de « build » ;
- la progression et les contenus conservés restent dans le navigateur de chaque personne (`localStorage`).

---

## 1. Contenu du dossier

```
index.html          Page unique de l’application
config.js           ⭐ LE fichier à modifier : dates, prix, liens, descriptions, codes promo
favicon.svg         Icône de l’onglet
_headers            Réglages de cache pour Cloudflare Pages
assets/portes/      Les 24 portes illustrées du pack graphique (01-cle.svg … 24-coeur.svg)
assets/objets/      Les 24 objets magiques à collectionner (mêmes numéros que les portes)
assets/ornement.svg Ornement du pack (séparateurs de titres)
assets/galerie.html Galerie de référence du pack (à ouvrir pour tester les portes)
css/animations.css  Animations du pack (float, glow, flip, reveal, dissolve, spin, flicker)
css/style.css       Tout le design : scènes, lumière, profondeur, mise en page
js/core.js          Sauvegarde locale, dates (heure de Paris), effets, fenêtres
js/art.js           Titres des portes, trésors et leurs significations, liens vers le pack
js/cards.js         Création des images PNG partageables
js/views.js         Calendrier, coffre, pages secrètes, boutique, Grimoire de mon foyer, données
js/days-1.js        Portes 1 à 8 (scènes et contenus)
js/days-2.js        Portes 9 à 16
js/days-3.js        Portes 17 à 24
js/app.js           Introduction, navigation, démarrage
```

### La direction artistique illustrée (conte de Noël)

L’habillage actuel suit la planche `assets/illustre/direction-artistique` (pack illustré) :

- `assets/illustre/couverture.webp` : la couverture animée de l’ouverture (lanterne qui vacille, étoiles, reflet doré, zoom dans le livre).
- `assets/illustre/portes/porte-01.webp` … `porte-24.webp` : les portes du calendrier. Chaque porte s’ouvre vraiment : son battant pivote sur ses gonds et dévoile le trésor du jour.
- `assets/illustre/tresors/tresor-01.webp` … `tresor-24.webp` : les trésors (coffre magique, en-tête de chaque porte, animation de collection, grand coffre final).
- `assets/illustre/decors/` : les quatre décors (forêt, potions, cheminée, bureau), utilisés flous en fond des scènes pour leur lumière.
- `assets/illustre/offres/coffret.webp` : le visuel du Coffret de lumière (boutique et offres). Le visuel du Grimoire de mon foyer sera ajouté quand sa page de vente existera.
- `css/theme.css` : tout l’habillage (façade enneigée, guirlandes de houx, lanternes, parchemins, neige). Les ornements sont dessinés dans `js/ornaments.js`.

Ces images sont des découpes d’une planche : elles sont affichées à leur taille d’origine pour rester nettes. Pour les remplacer, garde exactement les mêmes noms de fichiers.

Trésors renommés pour correspondre aux illustrations : 7 « Le présent au ruban doré », 9 « L’étincelle enchantée », 22 « La seconde clé ».

### Le pack graphique gravé (premier pack)

L’identité visuelle repose sur ton pack : chaque porte du calendrier est l’illustration `assets/portes/NN-….svg` et chaque trésor est l’objet `assets/objets/NN-….svg` du même numéro (porte 1 = clé, porte 2 = cristal… porte 24 = cœur). Les objets apparaissent derrière les portes ouvertes, dans le coffre magique, en tête de chaque porte, dans l’animation de collection et sur les cartes PNG.

Les éléments des mini-jeux (serrure et clés, cartes d’oracle, boussole des territoires, bougie, coffret et ruban, enveloppes et cachets, étagère d’ingrédients, fioles, grimoire verrouillé, roue, ciel du solstice, portes de demain, grand coffre) ont été dessinés dans le même style de gravure dorée, directement dans le code.

**Pour remplacer une illustration**, garde exactement le même nom de fichier : par exemple, dépose une nouvelle version de `assets/objets/07-ruban.svg`. Rien d’autre à modifier.

> Note : l’objet 22 du pack étant une porte, le trésor de la porte 22 s’appelle « La porte de demain » (la seconde clé de ton grimoire, qui ouvre 2027). Tu peux changer ce nom dans `js/art.js` → `G.TREASURES`.

---

## 2. Tester sur ton ordinateur

Il faut ouvrir l’application via un petit serveur local (double-cliquer sur `index.html` fonctionne aussi, mais certains navigateurs limitent alors les téléchargements).

**Option simple (Mac ou Linux, Python déjà installé) :** ouvre un terminal dans le dossier puis tape :

```
python3 -m http.server 8000
```

Ensuite, ouvre `http://localhost:8000` dans ton navigateur.

**Sous Windows :** installe l’extension « Live Server » de Visual Studio Code, fais un clic droit sur `index.html` puis choisis « Open with Live Server ». Pense à ajouter `127.0.0.1` dans `allowedHosts` (il y est déjà) et utilise le port indiqué.

### Le mode prévisualisation (pour tester avant le 1er décembre)

Ce mode ne fonctionne **que sur ton ordinateur** (adresses `localhost` et `127.0.0.1`). Sur ton site public, il est totalement ignoré, même si quelqu’un ajoute `?preview=1` à l’adresse.

| Adresse | Effet |
|---|---|
| `http://localhost:8000/?preview=1` | Les 24 portes sont débloquées |
| `http://localhost:8000/?preview=1&date=2026-12-10` | Simule la journée du 10 décembre (portes 1 à 10 ouvertes, 11 à 24 verrouillées) |
| `http://localhost:8000/?preview=1&date=2026-11-30` | Simule la veille du lancement (compte à rebours) |
| `http://localhost:8000/?preview=1&date=2026-12-12T09:00` | Date et heure précises (utile pour le lancement du Grimoire de mon foyer) |

Une barre rouge en haut de l’écran rappelle que tu es en prévisualisation, et permet de changer la date ou de quitter ce mode. En prévisualisation, des encadrés pointillés « À compléter dans config.js » t’indiquent les emplacements encore vides (prix, liens, descriptions). **Ils n’apparaissent jamais sur le site public.**

Pour repartir de zéro pendant tes tests : menu **Mes données → Réinitialiser le grimoire**.

---

## 3. Renseigner tes informations (`config.js`)

Ouvre `config.js` avec un éditeur de texte (Visual Studio Code, Sublime Text, ou même le bloc-notes). Tout est commenté en français.

### Tes liens

Chaque offre possède deux liens :

- `discoverUrl` : bouton **Découvrir** (ta page de présentation) ;
- `bookUrl` : bouton **Réserver** / **Commander** (ton lien de paiement ou de prise de rendez-vous).

```js
ameoscope: {
  name: 'ÂmeOscope',
  price: '125 €',
  discoverUrl: 'https://www.monsite.fr/ameoscope',
  bookUrl: 'https://www.monsite.fr/reserver-ameoscope',
  ...
}
```

**Un lien vide (`''`) = bouton masqué.** L’application n’invente jamais de lien. Si aucun lien n’est rempli mais que `brand.contactUrl` l’est, un bouton « Me contacter » s’affiche à la place.

### Le Coffret de lumière et le Grimoire de mon foyer

Leurs caractéristiques n’ont volontairement pas été inventées. Remplis :

- `short` : une accroche d’une phrase ;
- `description` : ta présentation (sépare les paragraphes par `\n\n`) ;
- `features` : la liste des points forts, par exemple `['Point 1', 'Point 2', 'Point 3']` ;
- `price` (et pour le Grimoire de mon foyer : `launchPrice`, `launchPriceNote`) ;
- `promoCode` et `promoText` si tu proposes un code.

Tant que ces champs sont vides, les blocs correspondants ne s’affichent tout simplement pas.

### Les autres soins et lectures

Une accroche courte et prudente est proposée pour l’ÂmeOscope, la Guidance ciblée, Retour à soi, Alchimie Cellulaire et le Contact défunt. **Relis-les et ajuste-les** à ta façon de présenter ton travail, puis complète `description` et `features` si tu le souhaites.

### Ton identité

```js
brand: {
  name: 'Aurore — Soins de lumière',
  signature: 'Aurore',              // signature du message de Noël (porte 24)
  website: 'https://…',
  instagramHandle: 'mon.compte',    // affiché sur les cartes PNG partagées
  contactUrl: 'https://…'
}
```

### L’offre finale (porte 24)

```js
finalOffer: {
  enabled: true,
  title: 'Un dernier cadeau pour toi',
  text: 'Jusqu’au 31 décembre…',
  buttonLabel: 'J’en profite',
  url: 'https://…',
  promoCode: 'LUMIERE'
}
```

---

## 4. Changer les dates

Dans `config.js` :

```js
calendar: { year: 2026, month: 12, timeZone: 'Europe/Paris' }
```

- La porte n° X s’ouvre le X du mois indiqué, à minuit, **heure de Paris** (quel que soit le pays de la personne).
- Les portes passées restent toujours accessibles, y compris après le 24 : une personne qui arrive en cours de mois peut tout rattraper.
- Pour réutiliser l’application en 2027, change simplement `year: 2027` (pense aussi aux textes qui mentionnent 2026/2027, voir ci-dessous).

**Lancement du Grimoire de mon foyer :**

```js
foyer: { launchDate: '2026-12-12T00:00', ... }
```

Avant cette date, l’espace « Mon foyer » affiche un grimoire fermé, un compte à rebours et les indices (`hints`). Après, la présentation et le bouton d’achat apparaissent automatiquement, partout dans l’application.

---

## 5. Modifier les textes des expériences

Tous les contenus sont rédigés et regroupés au même endroit pour chaque porte :

| Ce que tu veux changer | Fichier |
|---|---|
| Titres des 24 portes | `js/art.js` → `G.DAYS` |
| Noms et significations des 24 trésors | `js/art.js` → `G.TREASURES` |
| Portes 1 à 8 (clés, intuition, cartes, territoires, bougie, mots cachés, coffret, questions) | `js/days-1.js` |
| Portes 9 à 16 (parchemin, cuisine, lettre, grimoire, bulle, roue, potions, sortilèges) | `js/days-2.js` |
| Portes 17 à 24 (cadeau invisible, chapitre 2026, sorcière, langage intuitif, étoiles, portes de demain, lettre au futur, grand coffre) | `js/days-3.js` |
| Message de Noël (porte 24) | `js/days-3.js`, cherche `Joyeux Noël` |

Chaque porte commence par un commentaire `PORTE X —`. Les textes sont entre apostrophes droites `'…'` : à l’intérieur, utilise l’apostrophe typographique `’` (comme partout dans les textes existants) pour ne rien casser.

Après une modification, recharge la page en prévisualisation pour vérifier.

---

## 6. Mettre en ligne

### Avec GitHub + Cloudflare Pages (recommandé, gratuit)

1. Dépose tous les fichiers de ce dossier dans ton dépôt GitHub (ils y sont déjà si tu lis ce fichier sur GitHub).
2. Connecte-toi à Cloudflare → **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git**.
3. Choisis le dépôt `Le-Grimoire-des-24-portes`, puis la branche à publier.
4. Réglages de build :
   - **Framework preset** : `None`
   - **Build command** : *(laisser vide)*
   - **Build output directory** : `/`
5. Clique sur **Save and Deploy**. Ton grimoire est en ligne à une adresse du type `https://le-grimoire-des-24-portes.pages.dev`.
6. (Facultatif) Ajoute ton propre nom de domaine dans l’onglet **Custom domains**.

Chaque modification envoyée sur GitHub (par exemple un lien ajouté dans `config.js`) est publiée automatiquement en une minute environ.

> Astuce : si tu veux utiliser le mode prévisualisation sur une adresse de test Cloudflare, ajoute-la dans `preview.allowedHosts` (ex. `'test.le-grimoire-des-24-portes.pages.dev'`). **N’y ajoute jamais ton adresse publique.**

### Sans GitHub

Dans Cloudflare Pages, choisis **Upload assets** et dépose simplement le dossier. Ça fonctionne aussi chez n’importe quel hébergeur de fichiers statiques (Netlify, OVH, o2switch…).

---

### Adresse publique et mises à jour

Le grimoire est publié sur **https://le-grimoire-des-24-portes.pages.dev** (projet Cloudflare Pages relié à la branche `main` de ce dépôt). Chaque modification enregistrée sur `main`, par exemple un lien ajouté dans `config.js`, est republiée automatiquement en une à deux minutes.

### Une application à installer

Le grimoire s’installe comme une application, sans passer par l’App Store ni Google Play :

- **iPhone** : ouvrir le lien dans Safari → bouton Partager → « Sur l’écran d’accueil ».
- **Android** : ouvrir le lien dans Chrome → bouton « Installer » du grimoire, ou menu → « Installer l’application ».

Il apparaît alors avec sa propre icône (la porte 24 du pack, fichiers dans `icons/`), s’ouvre en plein écran et reste consultable sans connexion. Un encadré « Installer » est proposé sous le calendrier, et dans **Mes données**. Les fichiers concernés sont `manifest.webmanifest` (nom, couleurs, icônes) et `sw.js` (fonctionnement hors ligne).

---

## 7. Données personnelles et confidentialité

- Tout est stocké **uniquement sur l’appareil** de la personne, dans le stockage local du navigateur. Rien n’est envoyé, à toi ni à personne.
- Si la personne efface les données de son navigateur, utilise la navigation privée ou change d’appareil, sa progression peut être perdue. L’application le précise dans **Mes données**.
- **Mes données** permet : d’exporter un fichier de sauvegarde, de l’importer sur un autre appareil, de changer son prénom, de régler les animations, et de tout réinitialiser (avec confirmation).
- Les textes écrits à la **porte 9** (ce qu’on laisse partir) ne sont **jamais** enregistrés.
- Les lettres, intentions et réponses ne sont conservées que si la personne clique sur « Conserver ». Elle peut les modifier ou les supprimer dans **Mes pages secrètes**.
- La seule ressource externe chargée est la police Google Fonts (Cormorant Garamond et Jost). Si elle est indisponible, des polices de remplacement élégantes prennent le relais.

---

## 8. Accessibilité et animations

- Conçu « mobile d’abord », testé sur petits écrans comme sur ordinateur.
- Si l’appareil demande de **réduire les animations**, le grimoire le respecte automatiquement. Chaque personne peut aussi forcer ce réglage dans **Mes données → Animations**.
- Navigation possible au clavier, textes alternatifs sur les éléments interactifs.

---

## 9. Ce que fait chaque espace

| Espace | Contenu |
|---|---|
| **Les 24 portes** | Calendrier, porte du jour, barre de progression, compte à rebours avant le 1er décembre. Chaque porte a trois états : verrouillée, disponible, explorée. |
| **Mon coffre** | Les 24 trésors. Touche un objet pour retrouver sa signification et sa date d’obtention. |
| **Pages secrètes** | Tout ce que la personne a choisi de conserver, modifiable et supprimable. La lettre au futur moi reste scellée jusqu’à sa date (avec possibilité de briser le cachet). |
| **Boutique** | Les fiches de tes offres, avec boutons Découvrir / Réserver selon les liens renseignés. |
| **Mon foyer** | Compte à rebours et indices avant le lancement, puis présentation et achat. |
| **Mes données** | Explications, export, import, prénom, animations, réinitialisation. |

Bonne ouverture de portes, et joyeux décembre !
