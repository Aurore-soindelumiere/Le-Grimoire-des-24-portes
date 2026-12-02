/* =====================================================================
   LE GRIMOIRE DES 24 PORTES — FICHIER DE CONFIGURATION
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour :
   - changer les dates,
   - renseigner tes prix, tes liens de découverte et de réservation,
   - compléter les descriptions de tes offres,
   - ajouter un code promo ou une offre finale.

   Règles simples :
   - Garde les guillemets autour des textes : 'mon texte'.
   - Si ton texte contient une apostrophe, écris-la ’ (apostrophe typographique)
     ou précède-la d'une barre oblique : 'l\'offre'.
   - Un lien vide ('') = le bouton correspondant est automatiquement masqué.
   - Les liens doivent commencer par https:// (ou mailto: / tel:).
   ===================================================================== */

window.GRIMOIRE_CONFIG = {

  /* ---------------------------------------------------------------
     CALENDRIER
     Les portes s'ouvrent à minuit (heure de Paris), du 1er au 24
     du mois indiqué. Les portes passées restent toujours accessibles.
     --------------------------------------------------------------- */
  calendar: {
    year: 2026,
    month: 12,                 // 12 = décembre
    timeZone: 'Europe/Paris'
  },

  /* ---------------------------------------------------------------
     BOUTIQUE ENCHANTÉE
     Avant cette date (heure de Paris), la boutique affiche
     « ouverture prochaine » avec un compte à rebours.
     --------------------------------------------------------------- */
  shop: {
    openDate: '2026-12-01T00:00'
  },

  /* ---------------------------------------------------------------
     TON IDENTITÉ (tout est facultatif : un champ vide est masqué)
     --------------------------------------------------------------- */
  brand: {
    name: '',                  // ex. : 'Aurore — Soins de lumière'
    signature: '',             // signature des messages, ex. : 'Aurore'
    website: 'https://accueil.lessoinsdelumieredaurore.com/',
    instagramHandle: '',       // sans le @, ex. : 'mon.compte'
    contactUrl: 'https://accueil.lessoinsdelumieredaurore.com/'   // bouton « Visiter mon site », affiché quand une offre n'a pas de lien
  },

  /* Partage sur Instagram */
  share: {
    hashtag: '#LeGrimoireDes24Portes'
  },

  /* ---------------------------------------------------------------
     MODE PRÉVISUALISATION
     Permet de tester toutes les portes avant le 1er décembre.
     Il ne fonctionne QUE sur les adresses listées dans allowedHosts
     (ton ordinateur). Sur ton site public, il est ignoré.
     Utilisation : ouvre  http://localhost:8000/?preview=1
     ou            http://localhost:8000/?preview=1&date=2026-12-10
     --------------------------------------------------------------- */
  preview: {
    enabled: true,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      // adresse de test Cloudflare (branche de travail), jamais l'adresse publique
      'claude-grimoire-24-portes-ap.le-grimoire-des-24-portes.pages.dev'
    ]
  },

  /* ---------------------------------------------------------------
     TES OFFRES
     - price : texte libre affiché tel quel ('125 €', 'à partir de 49 €'…)
     - short : accroche d'une phrase
     - description : présentation (paragraphes séparés par \n\n)
     - features : liste de points forts, ex. : ['Point 1', 'Point 2']
     - discoverUrl : bouton « Découvrir »
     - bookUrl : bouton « Réserver » (ou « Commander »)
     - promoCode / promoText : facultatifs
     Les accroches proposées ci-dessous restent volontairement
     générales : relis-les et ajuste-les à ta façon de travailler.
     --------------------------------------------------------------- */
  offers: {

    coffret: {
      name: 'Le Coffret de lumière',
      badge: 'Offre spéciale de Noël',
      price: '',
      short: '',
      description: '',
      features: [],
      discoverUrl: 'https://accueil.lessoinsdelumieredaurore.com/coffret-de-lumiere.html',
      bookUrl: '',
      bookLabel: 'Réserver mon coffret',
      promoCode: '',
      promoText: ''
    },

    ameoscope: {
      name: 'ÂmeOscope',
      badge: 'Lecture approfondie',
      price: '125 €',
      short: 'Une lecture personnalisée pour explorer ton propre paysage intérieur.',
      description: '',
      features: [],
      discoverUrl: 'https://accueil.lessoinsdelumieredaurore.com/coffret-de-lumiere.html',
      bookUrl: '',
      bookLabel: 'Réserver mon ÂmeOscope',
      promoCode: '',
      promoText: ''
    },

    guidance: {
      name: 'Guidance ciblée',
      badge: 'Une question, une réponse',
      price: '15 €',
      short: 'Un éclairage sur une question précise qui te tient à cœur.',
      description: '',
      features: [],
      discoverUrl: 'https://accueil.lessoinsdelumieredaurore.com/guidance',
      bookUrl: '',
      bookLabel: 'Poser ma question',
      promoCode: '',
      promoText: ''
    },

    retour: {
      name: 'Retour à soi',
      badge: 'Soin énergétique',
      price: '115 €',
      short: 'Un soin pour revenir à toi et retrouver ton propre espace.',
      description: '',
      features: [],
      discoverUrl: 'https://retour-a-soi.lessoinsdelumieredaurore.com/',
      bookUrl: '',
      bookLabel: 'Réserver mon soin',
      promoCode: '',
      promoText: ''
    },

    alchimie: {
      name: 'Alchimie Cellulaire',
      badge: 'Soin énergétique',
      price: '180 €',
      short: 'Un soin pour accompagner en profondeur ce qui demande à se transformer.',
      description: '',
      features: [],
      discoverUrl: 'https://alchimie-cellulaire.lessoinsdelumieredaurore.com/',
      bookUrl: '',
      bookLabel: 'Réserver mon soin',
      promoCode: '',
      promoText: ''
    },

    defunt: {
      name: 'Contact défunt',
      badge: 'Séance médiumnique',
      price: '99 €',
      short: 'Une séance délicate, pour celles et ceux qui ressentent le besoin d’aller plus loin.',
      description: '',
      features: [],
      discoverUrl: 'https://contact-defunt.lessoinsdelumieredaurore.com/',
      bookUrl: '',
      bookLabel: 'Réserver une séance',
      promoCode: '',
      promoText: ''
    },

    foyer: {
      name: 'Le petit Grimoire du Foyer',
      badge: 'Nouvelle application',
      price: '19,99 €',                  // tarif normal
      launchPrice: '14,99 €',            // tarif de lancement
      launchPriceNote: 'offre de lancement jusqu’au 31 décembre',
      short: 'Ton grimoire du foyer, toujours dans ta poche.',
      description: 'Plantes, sel, eau, lune… tout ce que je pratique pour purifier, protéger et faire vivre l’énergie d’une maison, réuni dans un grimoire à emporter partout, avec des rituels qui te guident pas à pas.\n\nPas des recettes compliquées ni des accessoires introuvables : des gestes simples, avec ce que ta maison et la nature t’offrent déjà.',
      features: [
        'Le grimoire complet, l’essentiel et le texte intégral',
        '10 rituels guidés et 9 ambiances sonores',
        '11 alliés du foyer et la recherche par besoin',
        'La carte oracle, le petit geste du jour et la lune',
        'Ton journal de bord, privé, sur tous tes appareils',
        'Accès à vie, améliorations incluses'
      ],
      discoverUrl: '',
      bookUrl: 'https://petit-grimoire-du-foyer.pages.dev/decouvrir/',   // page de vente
      bookLabel: 'Ouvrir mon grimoire',
      promoCode: '',
      promoText: '',
      // Date et heure de lancement (heure de Paris), format AAAA-MM-JJTHH:MM.
      // L'espace ne s'ouvre qu'une fois cette date passée ET le lien d'achat
      // (bookUrl) renseigné. Sans lien, il reste en mode « bientôt ».
      launchDate: '2026-12-12T00:00',
      // Indices affichés avant le lancement (modifiables à volonté)
      hints: [
        'Il ne se lit pas d’une traite : il se feuillette au fil des jours.',
        'Son nom te donne déjà un indice sur la pièce où il aime vivre.',
        'Il a été pensé pour les foyers qui ont envie d’un peu plus de magie au quotidien.',
        'Il tiendra dans ta poche… enfin, dans ton téléphone.'
      ]
    }
  },

  /* ---------------------------------------------------------------
     OFFRE FINALE (porte 24) — facultative
     Passe enabled à true pour l'afficher.
     --------------------------------------------------------------- */
  finalOffer: {
    enabled: true,
    title: 'Offrir une carte cadeau',
    text: 'Envie de faire plaisir à quelqu’un qui compte pour toi ? Mes cartes cadeaux se glissent au pied du sapin comme une petite porte vers un moment pour soi.',
    buttonLabel: 'Découvrir la carte cadeau',
    url: 'https://accueil.lessoinsdelumieredaurore.com/#carte-cadeau',
    promoCode: ''
  }
};
