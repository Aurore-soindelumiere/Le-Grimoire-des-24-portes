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
    { name: 'Le ruban doré', meaning: 'Le ruban des cadeaux qu’on ne peut pas emballer : le temps, le repos, la permission.' },
    { name: 'L’enveloppe cachetée', meaning: 'Elle protège la question qui tourne dans ta tête, en attendant que tu y voies plus clair.' },
    { name: 'L’allumette enchantée', meaning: 'Elle a servi à faire partir ce que tu ne voulais plus emporter. Rien n’a été gardé, pas même une cendre.' },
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
    { name: 'La seconde clé', meaning: 'Celle qui ouvre 2027. La première ouvrait ton mois, celle-ci ouvre ton année.' },
    { name: 'Le sablier', meaning: 'Il veille sur ta lettre à ton futur moi. Le temps fera le reste.' },
    { name: 'Le cœur doré', meaning: 'Le trésor final : tout ce que tu as semé derrière ces 24 portes.' }
  ];

  var K = '#7a4f2c'; // trait sombre
  function rosemary() {
    var s = '<path d="M14 58C24 42 34 26 50 6" stroke="' + K + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i < 11; i++) {
      var t = 0.08 + i * 0.085;
      var x = 14 + (50 - 14) * t, y = 58 - 52 * t;
      var ang = -52;
      s += '<ellipse cx="' + (x - 5).toFixed(1) + '" cy="' + (y - 1).toFixed(1) + '" rx="6" ry="1.7" fill="#8c9470" stroke="#5e6648" stroke-width=".5" transform="rotate(' + (ang - 35) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
      s += '<ellipse cx="' + (x + 5).toFixed(1) + '" cy="' + (y - 1).toFixed(1) + '" rx="6" ry="1.7" fill="#9aa47c" stroke="#5e6648" stroke-width=".5" transform="rotate(' + (ang + 20) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    return s;
  }
  function sun() {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30) * Math.PI / 180, a1 = a - 0.16, a2 = a + 0.16;
      var r1 = 17, r2 = i % 2 ? 26 : 30;
      s += '<path d="M' + (32 + Math.cos(a1) * r1).toFixed(1) + ' ' + (32 + Math.sin(a1) * r1).toFixed(1) +
        'L' + (32 + Math.cos(a) * r2).toFixed(1) + ' ' + (32 + Math.sin(a) * r2).toFixed(1) +
        'L' + (32 + Math.cos(a2) * r1).toFixed(1) + ' ' + (32 + Math.sin(a2) * r1).toFixed(1) + 'Z" fill="url(#gg)"/>';
    }
    return s + '<circle cx="32" cy="32" r="14" fill="url(#gg)" stroke="' + K + '" stroke-width="1.2"/><circle cx="32" cy="32" r="9" fill="none" stroke="#FBF6EE" stroke-opacity=".6"/>';
  }
  function star4(cx, cy, r, fill) {
    var k = r * 0.22;
    return '<path d="M' + cx + ' ' + (cy - r) + 'L' + (cx + k) + ' ' + (cy - k) + 'L' + (cx + r) + ' ' + cy + 'L' + (cx + k) + ' ' + (cy + k) + 'L' + cx + ' ' + (cy + r) + 'L' + (cx - k) + ' ' + (cy + k) + 'L' + (cx - r) + ' ' + cy + 'L' + (cx - k) + ' ' + (cy - k) + 'Z" fill="' + (fill || 'url(#gg)') + '"/>';
  }
  G.star4 = star4;

  var ICONS = [
    /* 1 clé dorée */
    '<g fill="url(#gg)" stroke="' + K + '" stroke-width="1.1"><path fill-rule="evenodd" d="M6 32a11 11 0 1 0 22 0a11 11 0 1 0-22 0Zm6 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z"/><path d="M27 29h31v6h-3v10h-5V35h-3v6h-5v-6H27Z"/></g>' + star4(17, 32, 3, '#FBF6EE'),
    /* 2 cristal */
    '<path d="M32 3 48 19 41 60H23L16 19Z" fill="url(#gc)" stroke="#a87443" stroke-width="1.3"/><path d="M16 19h32M32 3l-7 16 7 41 7-41-7-16" fill="none" stroke="#a87443" stroke-width=".9"/><path d="M21 23l3.5 28" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>' + star4(48, 8, 4, '#E6C79A'),
    /* 3 carte d'oracle */
    '<g transform="rotate(-8 32 32)"><rect x="15" y="7" width="34" height="50" rx="3" fill="#4A3022" stroke="url(#gg)" stroke-width="2.6"/><rect x="19.5" y="11.5" width="25" height="41" rx="1.5" fill="none" stroke="#D9B47E" stroke-width=".8"/>' + star4(32, 32, 11) + '<circle cx="32" cy="17" r="1.4" fill="#D9B47E"/><circle cx="32" cy="47" r="1.4" fill="#D9B47E"/></g>',
    /* 4 boussole */
    '<rect x="28" y="2" width="8" height="7" rx="2.5" fill="url(#gg)" stroke="' + K + '"/><circle cx="32" cy="34" r="25" fill="#4A3022" stroke="url(#gg)" stroke-width="4"/><circle cx="32" cy="34" r="18.5" fill="none" stroke="#D9B47E" stroke-width=".9" stroke-dasharray="1.5 3"/><path d="M32 14l5 20-5 20-5-20Z" fill="url(#gg)"/><path d="M32 14l5 20H27Z" fill="#FBF6EE"/><circle cx="32" cy="34" r="2.6" fill="#22160F"/>',
    /* 5 bougie */
    '<path d="M32 4c6 7 7 12 0 18c-7-6-6-11 0-18Z" fill="url(#gg)"/><path d="M32 11c2.4 4 2.4 6.4 0 9c-2.4-2.6-2.4-5 0-9Z" fill="#FFFDF7"/><line x1="32" y1="22" x2="32" y2="26" stroke="#22160F" stroke-width="1.4"/><path d="M21 26h22v28H21Z" fill="url(#gc)" stroke="#a87443" stroke-width="1.2"/><path d="M21 26h22v4c-2 0-2 6-4 6s-2-4-4-4-2 8-4 8-2-9-4-9-2 3-4 3-2-3-2-3Z" fill="#FFFDF7"/><path d="M12 54h40l-5 7H17Z" fill="url(#gg)" stroke="' + K + '"/>',
    /* 6 plume */
    '<path d="M54 5C34 8 19 22 17 45c6-2 10-4 14-8-4 0-6-1-8-2 6 0 10-2 14-6-4 0-6-1-7-2 7-1 12-6 16-12-4 0-6 0-8-1 6-2 10-5 13-9Z" fill="url(#gg)" stroke="' + K + '" stroke-width="1.1" stroke-linejoin="round"/><path d="M46 14C34 26 22 40 9 60" stroke="' + K + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
    /* 7 ruban doré */
    '<g fill="url(#gg)" stroke="' + K + '" stroke-width="1.1" stroke-linejoin="round"><path d="M30 33 19 58l6-2 4 5 5-27Z"/><path d="M34 33l11 25-6-2-4 5-5-27Z"/><path d="M32 30C23 16 7 15 7 26c0 9 15 9 25 4Z"/><path d="M32 30C41 16 57 15 57 26c0 9-15 9-25 4Z"/></g><path d="M12 25c4-3 10-1 15 4M52 25c-4-3-10-1-15 4" stroke="#FBF6EE" stroke-opacity=".6" fill="none"/><circle cx="32" cy="30.5" r="5" fill="#A87443" stroke="' + K + '"/>',
    /* 8 enveloppe cachetée */
    '<rect x="7" y="15" width="50" height="35" rx="2" fill="url(#gc)" stroke="#a87443" stroke-width="1.3"/><path d="M7 16l25 20 25-20" fill="none" stroke="#a87443" stroke-width="1.3"/><path d="M7 50l18-15M57 50L39 35" stroke="#a87443" stroke-width=".8" fill="none"/><circle cx="32" cy="36" r="8" fill="url(#gw)"/><circle cx="32" cy="36" r="5.5" fill="none" stroke="#e8b9a0" stroke-opacity=".5" stroke-width=".8"/>' + star4(32, 36, 4, '#f0c6ad'),
    /* 9 allumette enchantée */
    '<g transform="rotate(16 32 36)"><rect x="29.5" y="26" width="5" height="34" rx="1.5" fill="url(#gc)" stroke="#a87443"/><ellipse cx="32" cy="25" rx="4.6" ry="6" fill="url(#gw)"/><path d="M32 3c7 6 8 12 0 17c-8-5-7-11 0-17Z" fill="url(#gg)"/><path d="M32 9c2.4 3 2.4 6 0 8.5c-2.4-2.5-2.4-5.5 0-8.5Z" fill="#FFFDF7"/></g>' + star4(13, 14, 3, '#E6C79A') + star4(52, 50, 2.5, '#E6C79A'),
    /* 10 romarin */
    rosemary(),
    /* 11 étoile */
    '<path d="M32 3l4.5 21.5L58 32l-21.5 4.5L32 61l-4.5-24.5L6 32l21.5-7.5Z" fill="url(#gg)" stroke="' + K + '" stroke-width=".9"/><path d="M32 18l2.5 11.5L46 32l-11.5 2.5L32 46l-2.5-11.5L18 32l11.5-2.5Z" fill="#FBF6EE" fill-opacity=".55" transform="rotate(45 32 32)"/>',
    /* 12 mini-grimoire */
    '<path d="M11 10h35a6 6 0 0 1 6 6v38H17a6 6 0 0 1-6-6Z" fill="#4A3022" stroke="url(#gg)" stroke-width="2.6"/><path d="M52 44H17a5 5 0 0 0 0 10h35" fill="#F5EDE1" stroke="#D9B47E" stroke-width="1.2"/><rect x="18" y="16" width="27" height="22" rx="2" fill="none" stroke="#D9B47E" stroke-width=".8"/>' + star4(31.5, 27, 7) + '<rect x="48" y="23" width="9" height="9" rx="2" fill="url(#gg)" stroke="' + K + '"/>',
    /* 13 sphère lumineuse */
    '<circle cx="32" cy="32" r="28" fill="none" stroke="#E6C79A" stroke-opacity=".55" stroke-dasharray="1 4"/><circle cx="32" cy="32" r="22" fill="url(#gs)"/><ellipse cx="25" cy="23" rx="7" ry="4" fill="#fff" fill-opacity=".65" transform="rotate(-32 25 23)"/>' + star4(46, 14, 3.5, '#FBF6EE'),
    /* 14 pièce dorée */
    '<circle cx="32" cy="32" r="25" fill="url(#gg)" stroke="' + K + '" stroke-width="1.5"/><circle cx="32" cy="32" r="19" fill="none" stroke="' + K + '" stroke-width="1" stroke-dasharray="2 2.4"/>' + star4(32, 32, 11, '#8a5a32') + '<path d="M18 22a17 17 0 0 1 10-8" stroke="#FFFDF7" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>',
    /* 15 fiole */
    '<path d="M27 7h10v4h-1v11c9 3 15 11 15 20a19 19 0 0 1-38 0c0-9 6-17 15-20V11h-1Z" fill="url(#gc)" fill-opacity=".85" stroke="#a87443" stroke-width="1.4"/><path d="M14.6 41a17.4 17.4 0 0 0 34.8 1c-6-3-12 3-18 0s-11-3-16.8-1Z" fill="#A87443" fill-opacity=".9"/><rect x="25.5" y="2" width="13" height="7" rx="2" fill="#4A3022" stroke="url(#gg)"/><path d="M20 38c0-5 3-9 7-11" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>' + star4(38, 48, 3, '#FBF6EE'),
    /* 16 papillon */
    '<g fill="url(#gg)" stroke="' + K + '" stroke-width="1.1" stroke-linejoin="round"><path d="M31 30C24 13 6 9 6 22c0 9 11 12 25 10Z"/><path d="M33 30C40 13 58 9 58 22c0 9-11 12-25 10Z"/><path d="M31 34C19 35 11 43 15 51c4 6 13-2 16-17Z"/><path d="M33 34c12 1 20 9 16 17-4 6-13-2-16-17Z"/></g><circle cx="17" cy="21" r="3" fill="#FBF6EE" fill-opacity=".6"/><circle cx="47" cy="21" r="3" fill="#FBF6EE" fill-opacity=".6"/><path d="M32 22v26" stroke="#4A3022" stroke-width="2.6" stroke-linecap="round"/><path d="M32 22c-1-5-4-9-7-10M32 22c1-5 4-9 7-10" stroke="#4A3022" stroke-width="1.1" fill="none"/>',
    /* 17 petit coffre */
    '<path d="M9 30h46v25H9Z" fill="#4A3022" stroke="url(#gg)" stroke-width="2.6"/><path d="M9 30v-6a11 11 0 0 1 11-11h24a11 11 0 0 1 11 11v6Z" fill="#6b4429" stroke="url(#gg)" stroke-width="2.6"/><path d="M20 13v42M44 13v42" stroke="#D9B47E" stroke-width="1.4"/><rect x="26.5" y="27" width="11" height="13" rx="2" fill="url(#gg)" stroke="' + K + '"/><circle cx="32" cy="32" r="1.8" fill="#22160F"/><path d="M32 33v3.5" stroke="#22160F" stroke-width="1.4"/>',
    /* 18 parchemin */
    '<rect x="14" y="13" width="36" height="38" fill="url(#gc)" stroke="#a87443" stroke-width="1.2"/><rect x="9" y="7" width="46" height="9" rx="4.5" fill="url(#gg)" stroke="' + K + '"/><rect x="9" y="48" width="46" height="9" rx="4.5" fill="url(#gg)" stroke="' + K + '"/><path d="M20 24h24M20 30h24M20 36h17" stroke="#a87443" stroke-width="1.3" stroke-linecap="round"/><circle cx="40" cy="41" r="4" fill="url(#gw)"/>',
    /* 19 lune */
    '<path d="M42 7A26 26 0 1 0 57 43 20 20 0 0 1 42 7Z" fill="url(#gg)" stroke="' + K + '" stroke-width="1.2"/><circle cx="22" cy="40" r="2.6" fill="' + K + '" fill-opacity=".25"/><circle cx="29" cy="50" r="1.8" fill="' + K + '" fill-opacity=".25"/>' + star4(50, 14, 4, '#E6C79A') + star4(56, 27, 2.4, '#E6C79A'),
    /* 20 œil doré */
    '<path d="M32 6v5M17 9l3 5M47 9l-3 5M7 17l4 3M57 17l-4 3" stroke="#D9B47E" stroke-width="1.8" stroke-linecap="round"/><path d="M4 36C14 22 24 17 32 17s18 5 28 19C50 50 40 55 32 55S14 50 4 36Z" fill="#FBF6EE" stroke="url(#gg)" stroke-width="2.6"/><circle cx="32" cy="36" r="11.5" fill="url(#gg)"/><circle cx="32" cy="36" r="5" fill="#22160F"/><circle cx="35.5" cy="32.5" r="2.2" fill="#fff"/>',
    /* 21 soleil */
    sun(),
    /* 22 seconde clé */
    '<g fill="url(#gg)" stroke="' + K + '" stroke-width="1.1"><circle cx="32" cy="10" r="7"/><circle cx="24.5" cy="19.5" r="7"/><circle cx="39.5" cy="19.5" r="7"/><rect x="25" y="25" width="14" height="4" rx="1"/><rect x="29.5" y="28" width="5" height="32" rx="1"/><rect x="34" y="47" width="11" height="4.5"/><rect x="34" y="54" width="8" height="4.5"/></g><circle cx="32" cy="16.5" r="3.4" fill="#4A3022"/>',
    /* 23 sablier */
    '<path d="M18 11h28c0 12-10 15-10 21s10 9 10 21H18c0-12 10-15 10-21s-10-9-10-21Z" fill="url(#gc)" fill-opacity=".75" stroke="#a87443" stroke-width="1.3"/><path d="M23 20h18c-2 5-6 7-9 10-3-3-7-5-9-10Z" fill="url(#gg)"/><path d="M21 53c1-6 6-9 11-10 5 1 10 4 11 10Z" fill="url(#gg)"/><path d="M32 31v12" stroke="#D9B47E" stroke-width="1.2" stroke-dasharray="1 2"/><path d="M14 10v44M50 10v44" stroke="url(#gg)" stroke-width="2.4"/><rect x="10" y="5" width="44" height="6" rx="2" fill="url(#gg)" stroke="' + K + '"/><rect x="10" y="53" width="44" height="6" rx="2" fill="url(#gg)" stroke="' + K + '"/>',
    /* 24 cœur doré */
    '<path d="M32 57C14 43 5 33 5 22.5A13.5 13.5 0 0 1 32 17a13.5 13.5 0 0 1 27 5.5C59 33 50 43 32 57Z" fill="url(#gg)" stroke="' + K + '" stroke-width="1.3"/><path d="M14 21a8 8 0 0 1 9-7" stroke="#FFFDF7" stroke-opacity=".75" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + star4(32, 34, 6, '#FBF6EE')
  ];

  var DEFS = '<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3BC"/><stop offset=".45" stop-color="#D9B47E"/><stop offset="1" stop-color="#A87443"/></linearGradient>' +
    '<linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF6EE"/><stop offset="1" stop-color="#E6C79A"/></linearGradient>' +
    '<linearGradient id="gw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a3b2c"/><stop offset="1" stop-color="#5e1f17"/></linearGradient>' +
    '<radialGradient id="gs" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#FFFDF7"/><stop offset=".45" stop-color="#E6C79A"/><stop offset="1" stop-color="#A87443"/></radialGradient></defs>';

  G.art = {
    DEFS: DEFS,
    iconInner: function (n) { return ICONS[n - 1] || ''; },
    icon: function (n, cls) {
      return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + ICONS[n - 1] + '</svg>';
    },
    /* SVG autonome (pour Canvas) */
    iconStandalone: function (n, size) {
      size = size || 256;
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64">' + DEFS + ICONS[n - 1] + '</svg>';
    },
    divider: function () {
      return '<svg class="divider" viewBox="0 0 240 20" aria-hidden="true"><path d="M8 10H100M140 10H232" stroke="#A87443" stroke-width=".8"/><path d="M100 10c6-6 10-6 14 0-4 6-8 6-14 0ZM140 10c-6-6-10-6-14 0 4 6 8 6 14 0Z" fill="none" stroke="#A87443" stroke-width=".8"/>' + star4(120, 10, 7, '#D9B47E') + '<circle cx="8" cy="10" r="1.6" fill="#A87443"/><circle cx="232" cy="10" r="1.6" fill="#A87443"/></svg>';
    },
    nav: {
      door: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V9a6 6 0 0 1 12 0v12M4 21h16M14.5 14.5h.01"/></svg>',
      chest: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v9H3zM3 11V8.5A3.5 3.5 0 0 1 6.5 5h11A3.5 3.5 0 0 1 21 8.5V11M10.5 11v3h3v-3"/></svg>',
      pages: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h10l4 4V20.5H5zM15 3.5v4h4M8 12h8M8 15.5h6"/></svg>',
      shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 3h5M10 3v5.5L5.3 17.6A2.3 2.3 0 0 0 7.3 21h9.4a2.3 2.3 0 0 0 2-3.4L14 8.5V3M7.5 14.5h9"/></svg>',
      book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5zM4.5 20.5A2.5 2.5 0 0 1 7 18h12.5v3H7M12 6.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/></svg>',
      lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>'
    }
  };

  /* ---------------------------------------------------------------
     Portes du calendrier : 6 silhouettes × 6 décors × 4 bois,
     + le symbole unique de chaque jour.
     --------------------------------------------------------------- */
  var SHAPES = [
    'M2 150V50A48 48 0 0 1 98 50V150Z',                              // arche ronde
    'M2 150V62Q2 22 50 2Q98 22 98 62V150Z',                          // ogive
    'M2 150V10Q2 2 10 2H90Q98 2 98 10V150Z',                         // rectangulaire
    'M2 150V46C2 26 32 26 50 2C68 26 98 26 98 46V150Z',              // accolade
    'M2 150V32L22 6H78L98 32V150Z',                                  // épaulée
    'M2 150V62A48 60 0 0 1 98 62V150Z'                               // arche haute
  ];
  var WOODS = ['#4A3022', '#5b3a25', '#3a2519', '#6b4429'];

  function decor(i, n) {
    var g = '';
    switch (i) {
      case 0: // panneaux
        g = '<rect x="15" y="104" width="30" height="34" rx="2" fill="none" stroke="#D9B47E" stroke-opacity=".55"/><rect x="55" y="104" width="30" height="34" rx="2" fill="none" stroke="#D9B47E" stroke-opacity=".55"/><rect x="18" y="107" width="24" height="28" rx="1" fill="#000" fill-opacity=".12"/><rect x="58" y="107" width="24" height="28" rx="1" fill="#000" fill-opacity=".12"/>';
        break;
      case 1: // lames de bois
        for (var x = 17; x < 98; x += 16) g += '<path d="M' + x + ' 0V150" stroke="#000" stroke-opacity=".28" stroke-width="1.2"/>';
        g += '<path d="M6 108H94M6 134H94" stroke="#A87443" stroke-width="3"/><g fill="#D9B47E">';
        for (var x2 = 14; x2 < 94; x2 += 18) g += '<circle cx="' + x2 + '" cy="108" r="1.3"/><circle cx="' + x2 + '" cy="134" r="1.3"/>';
        g += '</g>';
        break;
      case 2: // clous
        g = '<g fill="url(#gg)">';
        for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) g += '<circle cx="' + (18 + c * 16) + '" cy="' + (108 + r * 14) + '" r="1.8"/>';
        g += '</g>';
        break;
      case 3: // treillis
        g = '<g stroke="#D9B47E" stroke-opacity=".4" stroke-width=".8">';
        for (var k = -60; k < 120; k += 14) g += '<path d="M' + k + ' 150L' + (k + 50) + ' 100M' + (k + 50) + ' 150L' + k + ' 100"/>';
        g += '</g><path d="M4 100H96" stroke="#D9B47E" stroke-opacity=".6"/>';
        break;
      case 4: // vigne botanique
        g = '<path d="M12 148C20 128 8 118 16 102S30 86 22 70" fill="none" stroke="#D9B47E" stroke-opacity=".7" stroke-width="1.2"/>' +
          '<path d="M88 148C80 128 92 118 84 102S70 86 78 70" fill="none" stroke="#D9B47E" stroke-opacity=".7" stroke-width="1.2"/>';
        [[16, 128, -30], [13, 112, 30], [22, 92, -40], [20, 78, 20], [84, 128, 30], [87, 112, -30], [78, 92, 40], [80, 78, -20]].forEach(function (l) {
          g += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="5" ry="2.2" fill="#D9B47E" fill-opacity=".55" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>';
        });
        break;
      case 5: // ciel étoilé
        var pts = [[14, 106, 3], [30, 128, 2], [22, 142, 1.6], [70, 110, 2.4], [86, 132, 3], [56, 140, 1.8], [44, 116, 1.4], [80, 96, 1.6], [12, 80, 1.6], [88, 70, 2]];
        pts.forEach(function (p) { g += star4(p[0], p[1], p[2] * 1.6, '#E6C79A'); });
        break;
    }
    return g;
  }

  G.art.door = function (n) {
    var i = n - 1;
    var shape = SHAPES[i % 6];
    var block = Math.floor(i / 6);
    var dec = (i % 6 + block) % 6;
    var wood = WOODS[(i * 3 + block) % 4];
    var id = 'dc' + n;
    return '<svg class="door__svg" viewBox="0 0 100 152" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="' + id + '"><path d="' + shape + '"/></clipPath></defs>' +
      '<path d="' + shape + '" fill="' + wood + '"/>' +
      '<g clip-path="url(#' + id + ')">' + decor(dec, n) + '<rect width="100" height="152" fill="url(#gwood)"/></g>' +
      '<path d="' + shape + '" fill="none" stroke="url(#gg)" stroke-width="2.6"/>' +
      '<path d="' + shape + '" transform="translate(7 8) scale(.86 .9)" fill="none" stroke="#D9B47E" stroke-opacity=".45" stroke-width="1"/>' +
      '<circle cx="50" cy="74" r="20" fill="#22160F" fill-opacity=".55" stroke="url(#gg)" stroke-width="1.6"/>' +
      '<circle cx="50" cy="74" r="16.5" fill="none" stroke="#D9B47E" stroke-opacity=".5" stroke-width=".6" stroke-dasharray="1 2"/>' +
      '<svg x="36" y="60" width="28" height="28" viewBox="0 0 64 64">' + ICONS[i] + '</svg>' +
      '<text x="50" y="' + (i % 6 === 2 || i % 6 === 4 ? 36 : 44) + '" text-anchor="middle" class="door__num">' + n + '</text>' +
      '<circle cx="85" cy="98" r="3.4" fill="url(#gg)"/><circle cx="85" cy="104" r="4" fill="none" stroke="url(#gg)" stroke-width="1.4"/>' +
      '</svg>';
  };
})();
