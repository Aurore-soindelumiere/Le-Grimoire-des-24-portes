/* =====================================================================
   ART — données des portes, trésors et illustrations SVG
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G;

  /* ---------------------------------------------------------------
     Les 24 portes
     --------------------------------------------------------------- */
  G.DAYS = [
    'La clé de ton mois',
    'Ton intuition a-t-elle quelque chose à te dire ?',
    'Le message que tu avais besoin de lire',
    'Et si ton âme était un territoire à explorer ?',
    'La flamme des intentions',
    'Les mots qui te trouvent',
    'Un cadeau pas comme les autres',
    'La question qui tourne dans ta tête',
    'Ce que tu ne veux plus emporter',
    'La magie se cache dans ta cuisine',
    'Les mots que tu gardes dans ton cœur',
    'Le secret est enfin révélé',
    'Crée ta bulle intérieure',
    'La roue des petits défis',
    'L’atelier des potions',
    'Le sortilège inversé',
    'Le cadeau invisible',
    'Le chapitre 2026',
    'Quelle sorcière du quotidien es-tu ?',
    'Ton langage intuitif',
    'Le retour de la lumière',
    'Les portes de demain',
    'Une lettre à mon futur moi',
    'Le grand coffre de lumière'
  ];

  /* ---------------------------------------------------------------
     Les 24 trésors
     --------------------------------------------------------------- */
  G.TREASURES = [
    { name: 'La clé dorée', meaning: 'Celle qui ouvre ton mois. Elle te rappelle la direction que tu as choisie : oser, ralentir ou te retrouver.' },
    { name: 'Le cristal', meaning: 'Il garde la trace de ton jeu d’intuition. Un cristal ne prédit rien : il renvoie simplement la lumière qu’on lui donne.' },
    { name: 'La carte d’oracle', meaning: 'Le message que tu as tiré. Ressors-la les jours où tu as besoin de te le relire.' },
    { name: 'La boussole', meaning: 'Pour explorer les territoires de ton âme sans jamais perdre ton nord.' },
    { name: 'La bougie', meaning: 'Elle porte ton intention de décembre. Une toute petite flamme suffit à changer l’ambiance d’une pièce.' },
    { name: 'La plume', meaning: 'Pour les mots qui sont venus te trouver, et pour ceux que tu écriras ensuite.' },
    { name: 'Le présent au ruban doré', meaning: 'Le cadeau de ceux qu’on ne peut pas emballer : le temps, le repos, la permission. Son ruban doré se dénoue quand tu en as besoin.' },
    { name: 'L’enveloppe cachetée', meaning: 'Elle protège la question qui tourne dans ta tête, en attendant que tu y voies plus clair.' },
    { name: 'L’étincelle enchantée', meaning: 'L’étincelle de l’allumette qui a fait partir ce que tu ne voulais plus emporter. Rien n’a été gardé, pas même une cendre : seulement un peu de lumière.' },
    { name: 'La branche de romarin', meaning: 'Clarté, mémoire, protection : la magie toute simple qui dort dans ta cuisine.' },
    { name: 'L’étoile', meaning: 'Pour les personnes qui nous manquent et qui continuent de briller, autrement.' },
    { name: 'Le mini-grimoire', meaning: 'Le secret enfin révélé. Un petit livre pour toute une maison.' },
    { name: 'La sphère lumineuse', meaning: 'Ta bulle intérieure, à emporter partout, même dans le métro un lundi matin.' },
    { name: 'La pièce dorée', meaning: 'La pièce de ton petit défi. Pile, tu oses. Face, tu oses aussi.' },
    { name: 'La fiole personnalisée', meaning: 'Ta potion unique au monde. À admirer, surtout pas à boire.' },
    { name: 'Le papillon', meaning: 'Une croyance transformée. Ce qui te retenait au sol peut apprendre à voler.' },
    { name: 'Le petit coffre', meaning: 'Il contient le cadeau invisible dont tu as le plus besoin en ce moment.' },
    { name: 'Le parchemin', meaning: 'Ton chapitre 2026, écrit de ta main. Une année entière tient dans une page, si on la regarde bien.' },
    { name: 'La lune', meaning: 'Ta part de sorcière du quotidien, celle qui fait de la magie avec trois fois rien.' },
    { name: 'L’œil doré', meaning: 'Ton langage intuitif, à explorer avec curiosité et à vérifier avec discernement.' },
    { name: 'Le soleil', meaning: 'Le retour de la lumière, au cœur même de l’hiver. Les jours rallongent, et toi aussi tu peux t’étirer.' },
    { name: 'La seconde clé', meaning: 'Celle qui ouvre 2027. La première clé ouvrait ton mois, celle-ci ouvre ton année.' },
    { name: 'Le sablier', meaning: 'Il veille sur ta lettre à ton futur moi. Le temps fera le reste.' },
    { name: 'Le cœur doré', meaning: 'Le trésor final : tout ce que tu as semé derrière ces 24 portes.' }
  ];

  var FILES = ['01-cle', '02-cristal', '03-oracle', '04-boussole', '05-bougie', '06-plume', '07-ruban', '08-enveloppe', '09-allumette', '10-romarin', '11-etoile', '12-grimoire', '13-sphere', '14-piece', '15-fiole', '16-papillon', '17-coffre', '18-parchemin', '19-lune', '20-oeil', '21-soleil', '22-porte', '23-sablier', '24-coeur'];
  var SHAPES = ['ogive', 'rect', 'arche'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var DOOR_SIZES = [[124, 191], [112, 191], [112, 191], [112, 191], [117, 191], [128, 191], [124, 162], [112, 162], [112, 162], [112, 162], [117, 162], [128, 162], [124, 170], [112, 170], [112, 170], [112, 170], [117, 170], [128, 170], [124, 193], [112, 193], [112, 193], [112, 193], [117, 193], [128, 193]];

  function star4(cx, cy, r, fill) {
    var k = r * 0.22;
    return '<path d="M' + cx + ' ' + (cy - r) + 'L' + (cx + k) + ' ' + (cy - k) + 'L' + (cx + r) + ' ' + cy + 'L' + (cx + k) + ' ' + (cy + k) + 'L' + cx + ' ' + (cy + r) + 'L' + (cx - k) + ' ' + (cy + k) + 'L' + (cx - r) + ' ' + cy + 'L' + (cx - k) + ' ' + (cy - k) + 'Z" fill="' + (fill || '#D9B47E') + '"/>';
  }
  G.star4 = star4;
  /* petite étincelle en croix, comme dans les gravures du pack */
  G.spark = function (x, y, s, op) {
    s = s || 3;
    return '<path class="l" d="M' + (x - s) + ' ' + y + 'h' + (2 * s) + 'M' + x + ' ' + (y - s) + 'v' + (2 * s) + '" opacity="' + (op || 0.65) + '"/>';
  };

  G.art = {
    FILES: FILES,
    objUrl: function (n) { return 'assets/objets/' + FILES[n - 1] + '.svg'; },
    doorUrl: function (n) { return 'assets/portes/' + FILES[n - 1] + '.svg'; },
    doorShape: function (n) { return SHAPES[(n - 1) % 3]; },
    /* Objet magique du pack (gravure dorée, fond transparent) */
    icon: function (n, cls) {
      return '<img class="ico ' + (cls || '') + '" src="' + G.art.objUrl(n) + '" alt="" draggable="false" decoding="async">';
    },
    /* Porte illustrée du pack */
    door: function (n) {
      return '<img class="door__img" src="' + G.art.doorUrl(n) + '" alt="" draggable="false" decoding="async">';
    },
    divider: function () {
      return '<span class="divider" aria-hidden="true"><i></i><span class="divider__orn"><img src="assets/ornement.svg" alt=""></span><i></i></span>';
    },
    /* --- Pack illustré (planche de direction artistique) --- */
    doorPic: function (n) {
      var s = DOOR_SIZES[n - 1];
      return '<img class="door__pic" src="assets/illustre/portes/porte-' + pad(n) + '.webp" width="' + s[0] + '" height="' + s[1] + '" alt="" draggable="false" decoding="async">';
    },
    treasurePic: function (n, cls) {
      return '<img class="tpic ' + (cls || '') + '" src="assets/illustre/tresors/tresor-' + pad(n) + '.webp" width="65" height="69" alt="" draggable="false" decoding="async">';
    },
    decor: function (name) { return new URL('assets/illustre/decors/' + name + '.webp', location.href).href; },
    abs: function (path) { return new URL(path, location.href).href; },
    nav: {
      door: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V9a6 6 0 0 1 12 0v12M4 21h16M14.5 14.5h.01"/></svg>',
      chest: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v9H3zM3 11V8.5A3.5 3.5 0 0 1 6.5 5h11A3.5 3.5 0 0 1 21 8.5V11M10.5 11v3h3v-3"/></svg>',
      pages: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h10l4 4V20.5H5zM15 3.5v4h4M8 12h8M8 15.5h6"/></svg>',
      shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 3h5M10 3v5.5L5.3 17.6A2.3 2.3 0 0 0 7.3 21h9.4a2.3 2.3 0 0 0 2-3.4L14 8.5V3M7.5 14.5h9"/></svg>',
      book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5zM4.5 20.5A2.5 2.5 0 0 1 7 18h12.5v3H7M12 6.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/></svg>',
      lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>'
    }
  };

})();
