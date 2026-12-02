/* =====================================================================
   VUES — calendrier, porte du jour, coffre, pages secrètes,
   boutique, Grimoire de mon foyer, données
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G;
  var esc = G.esc;
  G.days = G.days || {};
  G.views = {};

  /* ---------------------------------------------------------------
     Scènes : fond espresso, lumière, poussière d'or, cadre gravé
     --------------------------------------------------------------- */
  G.dust = function (n) {
    var h = '<div class="dust" aria-hidden="true">';
    for (var i = 0; i < (n || 14); i++) {
      h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;--d:' + (7 + Math.random() * 9).toFixed(1) + 's;--w:' + (-Math.random() * 16).toFixed(1) + 's;--s:' + (0.5 + Math.random()).toFixed(2) + ';--o:' + (0.35 + Math.random() * 0.5).toFixed(2) + '"></i>';
    }
    return h + '</div>';
  };
  G.scene = function (inner, opts) {
    opts = opts || {};
    return '<div class="scene ' + (opts.cls || '') + '"' + (opts.style ? ' style="' + opts.style + '"' : '') + '>' +
      '<div class="scene__decor" aria-hidden="true"></div><div class="scene__light" aria-hidden="true"></div>' + G.dust(opts.dust || 12) +
      '<div class="scene__frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="scene__body">' + inner + '</div></div>';
  };
  /* médaillon espresso pour poser une gravure dorée sur fond clair */
  G.medal = function (n, cls) { return '<span class="medal ' + (cls || '') + '">' + G.art.icon(n) + '</span>'; };

  /* ---------------------------------------------------------------
     Bloc « offre » réutilisable dans les expériences et la boutique
     --------------------------------------------------------------- */
  G.offerButtons = function (o, opts) {
    opts = opts || {};
    var b = '';
    if (G.hasUrl(o.discoverUrl)) b += '<a class="btn btn--ghost" href="' + esc(o.discoverUrl) + '" target="_blank" rel="noopener">' + esc(opts.discoverLabel || 'Découvrir') + '</a>';
    if (G.hasUrl(o.bookUrl)) b += '<a class="btn btn--gold" href="' + esc(o.bookUrl) + '" target="_blank" rel="noopener">' + esc(o.bookLabel || 'Réserver') + '</a>';
    if (!b && G.hasUrl(G.C.brand.contactUrl) && !opts.noContact && o !== G.C.offers.foyer) b += '<a class="btn btn--ghost" href="' + esc(G.C.brand.contactUrl) + '" target="_blank" rel="noopener">Visiter mon site</a>';
    return b;
  };
  function placeholder(label) {
    return G.preview.active ? '<p class="todo">À compléter dans config.js : ' + esc(label) + '</p>' : '';
  }
  G.placeholder = placeholder;

  G.offer = function (key, intro, opts) {
    opts = opts || {};
    var o = G.C.offers[key];
    if (!o) return '';
    var price = key === 'foyer' ? foyerPrice(o) : (o.price ? '<span class="offer__price">' + esc(o.price) + '</span>' : '');
    var btns = G.offerButtons(o);
    // le grimoire du foyer reste secret (ni prix ni lien) jusqu'à son lancement
    if (key === 'foyer' && !foyerLaunched()) { price = ''; btns = ''; o = Object.assign({}, o, { short: '', promoCode: '', promoText: '' }); }
    return '<aside class="offer appear">' +
      (key === 'coffret' ? '<div class="offer__visual"><img src="assets/illustre/offres/coffret.webp" width="397" height="209" alt="Le Coffret de lumière" loading="lazy"></div>' : '<div class="offer__seal" aria-hidden="true">' + G.art.treasurePic(opts.icon || 12) + '</div>') +
      '<p class="kicker">' + esc(opts.kicker || 'Pour aller plus loin') + '</p>' +
      '<h3 class="offer__name">' + esc(o.name) + (o.badge ? ' <small>' + esc(o.badge) + '</small>' : '') + '</h3>' +
      (intro ? '<p>' + intro + '</p>' : '') +
      (o.short ? '<p class="offer__short">' + esc(o.short) + '</p>' : placeholder('offers.' + key + '.short')) +
      price +
      promo(o) +
      '<div class="row">' + btns +
      (opts.noShopLink ? '' : '<a class="btn btn--text" href="#/' + (key === 'foyer' ? 'foyer' : 'boutique') + '">' + (key === 'foyer' ? 'Voir l’espace dédié' : 'Voir la boutique') + '</a>') +
      '</div>' + (btns ? '' : placeholder('offers.' + key + '.discoverUrl / bookUrl')) +
      '</aside>';
  };
  function promo(o) {
    if (!o.promoCode && !o.promoText) return '';
    return '<p class="promo">' + (o.promoText ? esc(o.promoText) + ' ' : '') + (o.promoCode ? 'Code : <b class="promo__code">' + esc(o.promoCode) + '</b>' : '') + '</p>';
  }
  function foyerPrice(o) {
    if (o.launchPrice) {
      return '<p class="offer__price">' + (o.price ? '<s>' + esc(o.price) + '</s> ' : '') + esc(o.launchPrice) +
        (o.launchPriceNote ? ' <small>' + esc(o.launchPriceNote) + '</small>' : '') + '</p>';
    }
    return o.price ? '<span class="offer__price">' + esc(o.price) + '</span>' : '';
  }
  G.foyerPrice = foyerPrice;
  G.promo = promo;

  /* Bouton « Conserver dans mes pages secrètes » */
  G.keepButton = function (label) {
    return '<button class="btn btn--ghost btn--keep" type="button" data-keep>' + (label || 'Conserver dans mes pages secrètes') + '</button>';
  };

  /* ---------------------------------------------------------------
     LES 24 PORTES
     --------------------------------------------------------------- */
  var cdTimer = null;
  G.views.portes = function (main) {
    var phase = G.time.phase();
    var today = G.time.today();
    var count = G.treasure.count();
    var name = G.name();
    var greet = name ? 'Bonsoir, ' + esc(name) + '.' : 'Bienvenue dans le grimoire.';
    var h = new Date().getHours();
    var hp = G.time.parts(G.time.now()).hour;
    var who = name ? ', ' + esc(name) : '';
    greet = hp < 5 ? 'Encore debout' + who + ' ? Les portes veillent avec toi.' : hp < 12 ? 'Bonjour' + who + '.' : hp < 18 ? 'Bel après-midi' + who + '.' : 'Bonsoir' + who + '.';

    var status = '';
    if (phase === 'before' && !G.preview.unlockAll) {
      status = '<div class="countdown" data-cd="door1"><p class="kicker">La première porte s’ouvre dans</p><div class="cd" aria-live="off"></div><p class="small muted">Rendez-vous le 1er décembre à minuit, heure de Paris.</p></div>';
    } else if (today) {
      status = '<p class="lead">Aujourd’hui, la <a href="#/porte/' + today + '">porte n° ' + today + '</a> t’attend' + (G.treasure.has(today) ? ' (et tu l’as déjà explorée, bravo).' : '.') + '</p>';
    } else if (phase === 'after') {
      status = '<p class="lead">Toutes les portes sont ouvertes. Prends ton temps pour les explorer, dans l’ordre ou dans le désordre.</p>';
    }

    var doors = '';
    for (var n = 1; n <= 24; n++) {
      var open = G.time.isOpen(n);
      var done = G.treasure.has(n);
      var state = !open ? 'locked' : done ? 'explored' : 'available';
      var label = 'Porte ' + n + ' : ' + G.DAYS[n - 1] + (state === 'locked' ? ' — s’ouvre le ' + G.time.doorLabel(n) : state === 'explored' ? ' — explorée' : ' — disponible');
      var r = BOARD.doors[n - 1], bw = BOARD.w, bh = BOARD.h;
      var w = r[2] - r[0], h = r[3] - r[1];
      doors += '<li class="bdoor bdoor--' + state + (n === today ? ' bdoor--today' : '') + '" style="--i:' + n + ';left:' + (r[0] / bw * 100).toFixed(3) + '%;top:' + (r[1] / bh * 100).toFixed(3) + '%;width:' + (w / bw * 100).toFixed(3) + '%;height:' + (h / bh * 100).toFixed(3) + '%">' +
        '<button type="button" class="bdoor__btn" data-door="' + n + '" aria-label="' + esc(label) + '">' +
        '<span class="bdoor__inside" aria-hidden="true"><span class="door__light"></span>' + G.art.treasurePic(n, 'bdoor__treasure') + '</span>' +
        '<span class="bdoor__leaf" aria-hidden="true" style="background-size:' + (bw / w * 100).toFixed(2) + '% ' + (bh / h * 100).toFixed(2) + '%;background-position:' + (r[0] / (bw - w) * 100).toFixed(3) + '% ' + (r[1] / (bh - h) * 100).toFixed(3) + '%"></span>' +
        (state === 'locked' ? '<span class="bdoor__lock" aria-hidden="true">' + G.art.nav.lock + '</span>' : '') +
        (n === today && state !== 'explored' ? '<span class="bdoor__star" aria-hidden="true"></span>' : '') +
        '</button></li>';
    }

    var open = G.time.openCount();
    main.innerHTML =
      '<section class="page page--wide calendar">' +
      '<header class="cal-head">' +
      '<p class="kicker">Calendrier de l’Avent ' + G.C.calendar.year + '</p>' +
      '<h1 class="display">Les 24 portes</h1>' +
      G.art.divider() +
      '<p class="greet">' + greet + '</p>' + status +
      '<div class="progress" role="group" aria-label="Progression">' +
      '<div class="progress__bar"><span style="width:' + (count / 24 * 100).toFixed(1) + '%"></span></div>' +
      '<p class="progress__txt"><b>' + count + '</b> trésor' + (count > 1 ? 's' : '') + ' sur 24 collectionné' + (count > 1 ? 's' : '') +
      (open && open < 24 ? ' · ' + open + ' porte' + (open > 1 ? 's' : '') + ' ouverte' + (open > 1 ? 's' : '') : '') + '</p>' +
      '</div>' +
      '</header>' +
      '<div class="facade">' +
      '<div class="facade__garland" aria-hidden="true"></div>' +
      (G.orn ? G.orn.lantern('facade__lantern facade__lantern--l') + G.orn.lantern('facade__lantern facade__lantern--r') : '') +
      '<div class="facade__crest" aria-hidden="true"><svg viewBox="0 0 120 60"><defs><linearGradient id="fcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE7B8"/><stop offset=".5" stop-color="#D9B47E"/><stop offset="1" stop-color="#9C6A3A"/></linearGradient></defs><path d="M60 4l5 18 18 5-18 5-5 18-5-18-18-5 18-5Z" fill="url(#fcg)"/><path d="M60 14l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z" fill="#FFF6DD" opacity=".7"/><path d="M8 40c20 0 30-8 42-14M112 40c-20 0-30-8-42-14" fill="none" stroke="url(#fcg)" stroke-width="1.4"/></svg></div>' +
      todayRibbon(today, phase) +
      '<div class="board-wrap"><div class="board" style="--board:url(' + G.art.abs(BOARD.src) + ')">' +
      '<img class="board__img" src="' + BOARD.src + '" srcset="' + BOARD.srcset + '" sizes="(min-width: 800px) 740px, 96vw" width="2400" height="2591" alt="" fetchpriority="high">' +
      boardLights() +
      '<ol class="board__doors">' + doors + '</ol>' +
      '</div><div class="board__flash" aria-hidden="true"></div></div>' +
      '<p class="board__legend"><span><i class="lg lg--today"></i>Porte du jour</span><span><i class="lg lg--open"></i>À ouvrir</span><span><i class="lg lg--lock"></i>Bientôt</span></p>' +
      '</div>' +
      '<p class="small muted center cal-foot">Tu arrives en cours de route ? Les portes des jours précédents restent ouvertes : tu peux rattraper ton retard à ton rythme.</p>' +
      '<div data-install-slot></div>' +
      '</section>';

    var rib = G.$('[data-today]', main);
    if (rib) rib.addEventListener('click', function () {
      var t = rib.getAttribute('data-today');
      var db = G.$('.bdoor__btn[data-door="' + t + '"]', main);
      if (!db) return;
      db.scrollIntoView({ behavior: G.motionOK() ? 'smooth' : 'auto', block: 'center' });
      setTimeout(function () { openDoor(+t, db); }, G.motionOK() ? 450 : 0);
    });
    var bimg = G.$('.board__img', main), bel = G.$('.board', main);
    if (bimg && bel) {
      var useCur = function () { if (bimg.currentSrc) bel.style.setProperty('--board', 'url("' + bimg.currentSrc + '")'); };
      if (bimg.complete) useCur(); else bimg.addEventListener('load', useCur);
    }
    G.$$('.door__btn, .bdoor__btn', main).forEach(function (b) {
      b.addEventListener('click', function () { openDoor(+b.getAttribute('data-door'), b); });
    });
    startCountdown(main);
    if (G.installCard) G.installCard(G.$('[data-install-slot]', main));
  };

  function startCountdown(main) {
    clearInterval(cdTimer);
    var el = G.$('[data-cd] .cd', main);
    if (!el) return;
    var target = G.time.doorDate(1);
    function tick() {
      var c = G.time.countdown(target);
      if (c.ms <= 0) { clearInterval(cdTimer); G.router(); return; }
      el.innerHTML = cdHTML(c);
    }
    tick();
    cdTimer = setInterval(tick, 1000);
  }
  G.stopCountdowns = function () { clearInterval(cdTimer); };
  function cdHTML(c) {
    function u(v, l) { return '<span><b>' + String(v).padStart(2, '0') + '</b><i>' + l + '</i></span>'; }
    return u(c.d, 'jours') + u(c.h, 'heures') + u(c.m, 'minutes') + u(c.s, 'secondes');
  }
  G.cdHTML = cdHTML;

  /* Le calendrier illustré : une seule image et l'emplacement de chaque battant (en pixels de l'image) */
  var BOARD = {
    // coordonnées exprimées sur une base 703 × 759 (valables pour toutes les tailles de l'image)
    src: 'assets/illustre/calendrier-1200.webp', w: 703, h: 759,
    srcset: 'assets/illustre/calendrier-1200.webp 1200w, assets/illustre/calendrier-1800.webp 1800w, assets/illustre/calendrier-2400.webp 2400w',
    lanterns: [[15, 290], [238, 142], [472, 146], [580, 127], [355, 301], [469, 299], [15, 459], [131, 470], [15, 645], [127, 630], [246, 655], [467, 641], [585, 628], [690, 655], [528, 100]],
    doors: [
      [30, 64, 106, 195], [144, 50, 218, 195], [257, 48, 334, 193], [375, 54, 453, 194], [494, 49, 567, 194], [604, 64, 679, 194],
      [31, 224, 106, 350], [144, 231, 218, 350], [258, 220, 334, 350], [374, 224, 450, 350], [489, 228, 567, 352], [600, 222, 680, 350],
      [32, 389, 111, 516], [151, 381, 225, 518], [267, 386, 342, 513], [375, 389, 455, 519], [485, 386, 567, 516], [600, 391, 675, 516],
      [32, 556, 111, 699], [145, 551, 225, 704], [261, 560, 336, 698], [370, 554, 450, 704], [488, 554, 570, 706], [603, 556, 679, 701]
    ]
  };
  /* lanternes qui vacillent et guirlandes qui scintillent, posées sur l'image */
  function boardLights() {
    var h = '<div class="board__lights" aria-hidden="true">';
    BOARD.lanterns.forEach(function (p, i) {
      h += '<span class="glim" style="left:' + (p[0] / BOARD.w * 100).toFixed(2) + '%;top:' + (p[1] / BOARD.h * 100).toFixed(2) + '%;--d:' + (-(i * 0.37) % 2.4).toFixed(2) + 's"></span>';
    });
    var seed = 11;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    [52, 222, 386, 552].forEach(function (y) {
      for (var k = 0; k < 8; k++) {
        h += '<span class="twk" style="left:' + (4 + rnd() * 92).toFixed(1) + '%;top:' + ((y - 18 + rnd() * 34) / BOARD.h * 100).toFixed(2) + '%;--d:' + (-rnd() * 3).toFixed(2) + 's;--s:' + (0.5 + rnd() * 0.7).toFixed(2) + '"></span>';
      }
    });
    return h + '</div>';
  }
  /* ruban « porte du jour » au-dessus du calendrier */
  function todayRibbon(today, phase) {
    if (!today) return '';
    if (G.treasure.has(today)) {
      return '<p class="today-ribbon today-ribbon--done"><span class="today-ribbon__in">Porte du jour explorée · rendez-vous demain</span></p>';
    }
    return '<p class="today-ribbon"><button type="button" class="today-ribbon__in" data-today="' + today + '">Aujourd’hui · porte n° ' + today + ' <b>Ouvrir</b></button></p>';
  }
  /* En tête de chaque porte : la vraie porte du calendrier, qui s'ouvre sur le trésor */
  function dayDoor(n) {
    var r = BOARD.doors[n - 1], bw = BOARD.w, bh = BOARD.h;
    var pad = 16, padTop = 20, padBot = 10;
    var f = [Math.max(0, r[0] - pad), Math.max(0, r[1] - padTop), Math.min(bw, r[2] + pad), Math.min(bh, r[3] + padBot)];
    var fw = f[2] - f[0], fh = f[3] - f[1], w = r[2] - r[0], h = r[3] - r[1];
    function crop(x, y, cw, ch) {
      return 'background-size:' + (bw / cw * 100).toFixed(2) + '% ' + (bh / ch * 100).toFixed(2) + '%;background-position:' + (x / (bw - cw) * 100).toFixed(3) + '% ' + (y / (bh - ch) * 100).toFixed(3) + '%';
    }
    var inner = 'left:' + ((r[0] - f[0]) / fw * 100).toFixed(2) + '%;top:' + ((r[1] - f[1]) / fh * 100).toFixed(2) + '%;width:' + (w / fw * 100).toFixed(2) + '%;height:' + (h / fh * 100).toFixed(2) + '%';
    return '<div class="day-door" aria-hidden="true" style="--board:url(' + G.art.abs('assets/illustre/calendrier-1800.webp') + ');aspect-ratio:' + fw + ' / ' + fh + '">' +
      '<span class="day-door__base" style="' + crop(f[0], f[1], fw, fh) + '"></span>' +
      '<span class="day-door__hole" style="' + inner + '">' +
      '<span class="day-door__inside"><span class="door__light"></span>' + G.art.treasurePic(n, 'day-door__treasure') + '</span>' +
      '<span class="day-door__leaf" style="' + crop(r[0], r[1], w, h) + '"></span>' +
      '</span><span class="day-door__glow"></span></div>';
  }
  function openDoor(n, btn) {
    var li = btn.parentNode;
    if (!G.time.isOpen(n)) {
      li.classList.remove('is-shake'); void li.offsetWidth; li.classList.add('is-shake');
      G.toast('Patience… cette porte s’ouvrira le ' + G.time.doorLabel(n) + '.');
      return;
    }
    if (!G.motionOK()) { location.hash = '#/porte/' + n; return; }
    var board = li.closest('.board');
    var wrap = board ? board.parentNode : null;
    li.classList.remove('bdoor--today');
    if (!board) {
      li.classList.add('is-opening');
      G.fx.burstAt(btn, { count: 26, radius: 100 });
      setTimeout(function () { location.hash = '#/porte/' + n; }, 950);
      return;
    }
    var r = BOARD.doors[n - 1];
    try { if (navigator.vibrate) navigator.vibrate([18, 40, 28]); } catch (e) {}
    board.style.transformOrigin = ((r[0] + r[2]) / 2 / BOARD.w * 100).toFixed(2) + '% ' + ((r[1] + r[3]) / 2 / BOARD.h * 100).toFixed(2) + '%';
    wrap.classList.add('is-zooming');
    board.classList.add('is-zoom');
    setTimeout(function () { li.classList.add('is-opening'); }, 650);
    setTimeout(function () { G.fx.burstAt(btn, { count: 40, radius: 140, lift: 60 }); }, 1000);
    setTimeout(function () {
      var portal = document.createElement('div');
      portal.className = 'portal';
      document.body.appendChild(portal);
      requestAnimationFrame(function () { portal.classList.add('is-on'); });
      setTimeout(function () {
        location.hash = '#/porte/' + n;
        setTimeout(function () { portal.classList.add('is-out'); }, 120);
        setTimeout(function () { portal.remove(); }, 1300);
      }, 420);
    }, 1350);
  }

  /* ---------------------------------------------------------------
     UNE PORTE
     --------------------------------------------------------------- */
  /* décor d'ambiance de chaque porte (planche) */
  var DECOR = ['bureau', 'potions', 'foret', 'bureau', 'cheminee', 'bureau', 'cheminee', 'bureau', 'cheminee', 'potions', 'foret', 'cheminee',
    'potions', 'cheminee', 'potions', 'foret', 'cheminee', 'bureau', 'potions', 'foret', 'foret', 'foret', 'bureau', 'cheminee'];
  G.views.porte = function (main, n) {
    if (!(n >= 1 && n <= 24)) { location.hash = '#/portes'; return; }
    if (!G.time.isOpen(n)) {
      main.innerHTML = '<section class="page"><div class="sheet center">' +
        '<p class="kicker">Porte n° ' + n + '</p><h1>Pas encore…</h1>' +
        '<p>Cette porte s’ouvrira le ' + G.time.doorLabel(n) + ' à minuit (heure de Paris). Les bonnes choses arrivent à point.</p>' +
        '<a class="btn btn--gold" href="#/portes">Retour aux 24 portes</a></div></section>';
      return;
    }
    var day = G.days[n];
    G.store.state.visited[n] = G.store.state.visited[n] || new Date().toISOString();
    G.store.persist();
    var has = G.treasure.has(n);
    var prev = n > 1 ? '<a class="btn btn--text" href="#/porte/' + (n - 1) + '">← Porte ' + (n - 1) + '</a>' : '<span></span>';
    var next = n < 24 && G.time.isOpen(n + 1) ? '<a class="btn btn--text" href="#/porte/' + (n + 1) + '">Porte ' + (n + 1) + ' →</a>' : '<span></span>';
    main.innerHTML =
      '<article class="page day day--' + n + '" style="--decor:url(' + G.art.decor(DECOR[n - 1]) + ')">' +
      '<header class="day-head">' +
      dayDoor(n) +
      '<p class="kicker">Porte n° ' + n + ' · ' + G.time.doorLabel(n) + '</p>' +
      '<h1>' + esc(G.DAYS[n - 1]) + '</h1>' +
      (day && day.hook ? '<p class="lead">' + day.hook + '</p>' : '') +
      (has ? '<p class="got"><span>' + G.art.treasurePic(n) + '</span>Trésor déjà obtenu : ' + esc(G.TREASURES[n - 1].name) + '. Tu peux rejouer autant que tu veux.</p>' : '') +
      '</header>' +
      '<section class="stage" id="stage"></section>' +
      '<nav class="day-nav" aria-label="Portes voisines">' + prev + '<a class="btn btn--ghost" href="#/portes">Les 24 portes</a>' + next + '</nav>' +
      '</article>';
    var stage = G.$('#stage', main);
    if (!day) { stage.innerHTML = '<p class="sheet">Cette porte se prépare encore.</p>'; return; }
    var api = {
      n: n,
      stage: stage,
      award: function () { return G.treasure.award(n); },
      save: function (o, silent) { o.day = n; return G.pages.save(o, silent); },
      /* branche un bouton « Conserver » */
      bindKeep: function (root, getter) {
        var b = G.$('[data-keep]', root);
        if (!b) return;
        b.addEventListener('click', function () {
          var o = getter();
          if (!o) return;
          o.day = n;
          G.pages.save(o);
          b.textContent = 'Conservé ✓';
          b.classList.add('is-done');
        });
      }
    };
    try { day.render(stage, api); }
    catch (e) { console.error(e); stage.innerHTML = '<p class="sheet">Un petit sortilège a mal tourné. Recharge la page pour réessayer.</p>'; }
  };

  /* ---------------------------------------------------------------
     MON COFFRE MAGIQUE
     --------------------------------------------------------------- */
  G.views.coffre = function (main) {
    var count = G.treasure.count();
    var items = '';
    for (var n = 1; n <= 24; n++) {
      var has = G.treasure.has(n);
      items += '<li><button type="button" class="slot ' + (has ? 'slot--on' : 'slot--off') + '" data-t="' + n + '" aria-label="' + (has ? esc(G.TREASURES[n - 1].name) : 'Emplacement ' + n + ', trésor non découvert') + '">' +
        '<span class="slot__ico">' + G.art.treasurePic(n) + '</span>' +
        '<span class="slot__n">' + n + '</span>' +
        '</button></li>';
    }
    main.innerHTML =
      '<section class="page page--wide">' +
      '<header class="cal-head"><p class="kicker">Inventaire</p><h1 class="display">Mon coffre magique</h1>' + G.art.divider() +
      '<p class="lead">' + (count ? 'Tu as rassemblé <b>' + count + '</b> trésor' + (count > 1 ? 's' : '') + ' sur 24. Touche un objet pour retrouver sa signification.' : 'Ton coffre est encore vide. Chaque porte explorée y dépose un objet unique.') + '</p>' +
      '<div class="progress"><div class="progress__bar"><span style="width:' + (count / 24 * 100).toFixed(1) + '%"></span></div></div>' +
      '</header>' +
      '<div class="chest-wrap"><ol class="slots">' + items + '</ol></div>' +
      '<p class="small muted center">Pas besoin d’avoir tout collectionné pour ouvrir la porte 24 : le grand coffre de lumière t’attendra quoi qu’il arrive.</p>' +
      '</section>';
    G.$$('.slot', main).forEach(function (b) {
      b.addEventListener('click', function () {
        var n = +b.getAttribute('data-t');
        if (G.treasure.has(n)) {
          var t = G.TREASURES[n - 1];
          G.modal({
            title: esc(t.name), className: 'modal--treasure',
            html: '<div class="tmodal__ico">' + G.art.treasurePic(n) + '</div><p>' + esc(t.meaning) + '</p>' +
              '<p class="small muted">Obtenu le ' + G.fmtDate(G.store.state.treasures[n]) + ' derrière la porte n° ' + n + ' : « ' + esc(G.DAYS[n - 1]) + ' ».</p>',
            actions: [{ label: 'Revoir la porte ' + n, onClick: function () { location.hash = '#/porte/' + n; } }, { label: 'Fermer', primary: true }]
          });
        } else {
          var open = G.time.isOpen(n);
          G.modal({
            title: 'Un emplacement vide',
            html: '<p>' + (open ? 'Ce trésor t’attend derrière la porte n° ' + n + '. Elle est déjà ouverte : tu peux aller le chercher.' : 'Ce trésor se cache derrière la porte n° ' + n + ', qui s’ouvrira le ' + G.time.doorLabel(n) + '.') + '</p>',
            actions: open ? [{ label: 'Plus tard' }, { label: 'Ouvrir la porte ' + n, primary: true, onClick: function () { location.hash = '#/porte/' + n; } }] : [{ label: 'D’accord', primary: true }]
          });
        }
      });
    });
  };

  /* ---------------------------------------------------------------
     MES PAGES SECRÈTES
     --------------------------------------------------------------- */
  G.views.pages = function (main) {
    var list = G.pages.all();
    var html = list.map(function (p) {
      var sealed = p.kind === 'futur' && p.meta && p.meta.openDate && G.time.now() < new Date(p.meta.openDate) && !p.meta.opened;
      return '<article class="spage" data-id="' + esc(p.id) + '">' +
        '<header><p class="kicker">Porte n° ' + p.day + ' · ' + esc(G.DAYS[p.day - 1] || '') + '</p><h2>' + esc(p.title) + '</h2></header>' +
        (sealed
          ? '<div class="spage__sealed"><span class="wax" aria-hidden="true">' + G.star4(32, 32, 14, '#f0c6ad').replace('<path', '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="url(#gw)"/><path') + '</svg></span><p>Lettre scellée jusqu’au ' + G.fmtDate(p.meta.openDate) + '.</p><button class="btn btn--text" type="button" data-unseal>Briser le cachet maintenant</button></div>'
          : '<div class="spage__text">' + G.nl2br(p.text) + '</div>') +
        '<footer class="row">' +
        (sealed ? '' : '<button class="btn btn--text" type="button" data-edit>Modifier</button>') +
        '<button class="btn btn--text btn--del" type="button" data-del>Supprimer</button>' +
        '<span class="small muted">Mis à jour le ' + G.fmtDate(p.updatedAt) + '</span></footer>' +
        '</article>';
    }).join('');
    main.innerHTML =
      '<section class="page">' +
      '<header class="cal-head"><p class="kicker">Ton carnet personnel</p><h1 class="display">Mes pages secrètes</h1>' + G.art.divider() +
      '<p class="lead">Ici se rangent les intentions, réponses, lettres et résultats que tu as choisi de conserver. Tu peux les relire, les modifier ou les supprimer.</p></header>' +
      (list.length ? '<div class="spages">' + html + '</div>' :
        '<div class="sheet center"><p>Aucune page pour l’instant. Dans chaque porte, le bouton <b>« Conserver dans mes pages secrètes »</b> te permet de garder ce qui compte pour toi.</p><a class="btn btn--gold" href="#/portes">Explorer les portes</a></div>') +
      '<div class="sheet sheet--quiet center"><p class="small">Ces pages restent uniquement sur cet appareil. Les contenus que tu fais disparaître symboliquement (comme à la porte 9) ne sont jamais enregistrés.</p>' +
      '<a class="btn btn--ghost" href="#/donnees">Gérer mes données</a></div>' +
      '</section>';

    G.$$('.spage', main).forEach(function (art) {
      var id = art.getAttribute('data-id');
      var del = G.$('[data-del]', art), edit = G.$('[data-edit]', art), unseal = G.$('[data-unseal]', art);
      del.addEventListener('click', function () {
        G.confirm('Supprimer cette page ?', '<p>Elle sera effacée définitivement de cet appareil.</p>', 'Supprimer', true).then(function (ok) {
          if (!ok) return;
          G.pages.remove(id); G.toast('Page supprimée.'); G.views.pages(main);
        });
      });
      if (unseal) unseal.addEventListener('click', function () {
        var p = G.pages.get(id); p.meta.opened = true; G.store.persist(); G.views.pages(main);
      });
      if (edit) edit.addEventListener('click', function () {
        var p = G.pages.get(id);
        var box = G.$('.spage__text', art);
        box.innerHTML = '<label class="sr-only" for="ed-' + esc(id) + '">Modifier le texte</label><textarea class="field" id="ed-' + esc(id) + '" rows="8">' + esc(p.text) + '</textarea>' +
          '<div class="row"><button class="btn btn--gold" type="button" data-ok>Enregistrer</button><button class="btn btn--text" type="button" data-cancel>Annuler</button></div>';
        edit.hidden = true;
        var ta = G.$('textarea', box);
        ta.style.height = Math.min(500, ta.scrollHeight + 10) + 'px';
        ta.focus();
        G.$('[data-ok]', box).addEventListener('click', function () { G.pages.update(id, ta.value); G.toast('Page modifiée.'); G.views.pages(main); });
        G.$('[data-cancel]', box).addEventListener('click', function () { G.views.pages(main); });
      });
    });
  };

  /* ---------------------------------------------------------------
     MES DONNÉES
     --------------------------------------------------------------- */
  G.views.donnees = function (main) {
    var s = G.store.state;
    var persist = G.store.isPersistent();
    main.innerHTML =
      '<section class="page">' +
      '<header class="cal-head"><p class="kicker">Confidentialité</p><h1 class="display">Mes données</h1>' + G.art.divider() + '</header>' +
      (persist ? '' : '<div class="sheet sheet--warn"><p><b>Attention :</b> ton navigateur ne permet pas d’enregistrer de données (navigation privée ou stockage bloqué). Ta progression sera perdue en fermant la page.</p></div>') +
      '<div class="sheet">' +
      '<h2>Où sont mes données ?</h2>' +
      '<p>Tout reste <b>sur cet appareil</b>, dans le stockage local de ton navigateur. Rien n’est envoyé sur un serveur, aucun compte n’est créé.</p>' +
      '<p>En contrepartie, si tu effaces les données de ton navigateur, changes d’appareil ou de navigateur, ta progression et tes pages secrètes peuvent être perdues. Pense à les exporter si tu y tiens.</p>' +
      '</div>' +
      '<div class="sheet">' +
      '<h2>Ton prénom</h2>' +
      '<form class="row" data-name><label class="sr-only" for="nm">Prénom</label><input class="field field--inline" id="nm" maxlength="40" autocomplete="given-name" placeholder="Ton prénom (facultatif)" value="' + esc(s.name) + '"><button class="btn btn--gold" type="submit">Enregistrer</button></form>' +
      '</div>' +
      '<div class="sheet">' +
      '<h2>Animations</h2>' +
      '<p>Par défaut, le grimoire suit le réglage « réduire les animations » de ton appareil.</p>' +
      '<div class="seg" role="radiogroup" aria-label="Animations">' +
      ['auto|Automatique', 'on|Activées', 'off|Réduites'].map(function (o) {
        var p = o.split('|');
        return '<label><input type="radio" name="motion" value="' + p[0] + '"' + (s.settings.motion === p[0] ? ' checked' : '') + '><span>' + p[1] + '</span></label>';
      }).join('') + '</div></div>' +
      '<div class="sheet">' +
      '<h2>Sauvegarder ou restaurer</h2>' +
      '<p>Télécharge un fichier contenant ta progression, tes trésors et tes pages secrètes. Tu pourras l’importer plus tard, sur ce navigateur ou sur un autre.</p>' +
      '<div class="row"><button class="btn btn--gold" type="button" data-export>Exporter mes données</button>' +
      '<label class="btn btn--ghost" for="imp">Importer un fichier</label><input type="file" id="imp" accept="application/json,.json" class="sr-only"></div>' +
      '</div>' +
      '<div class="sheet">' +
      '<h2>Le grimoire sur ton écran d’accueil</h2>' +
      '<p>Installe le grimoire comme une application : il aura sa propre icône et s’ouvrira en plein écran, sans la barre du navigateur.</p>' +
      '<button class="btn btn--gold" type="button" data-install>Installer le grimoire</button>' +
      '</div>' +
      '<div class="sheet">' +
      '<h2>Tout recommencer</h2>' +
      '<p>Efface ta progression, tes trésors, ton prénom et toutes tes pages secrètes de cet appareil.</p>' +
      '<button class="btn btn--danger" type="button" data-reset>Réinitialiser le grimoire</button>' +
      '</div>' +
      '<div class="sheet sheet--quiet">' +
      '<h2>À propos des expériences</h2>' +
      '<p class="small">Les jeux, tirages et quiz de ce grimoire ne remplacent en aucun cas un avis médical ou psychologique.</p>' +
      '<p class="small"><a href="#/intro">Revoir l’introduction</a></p>' +
      '</div>' +
      '</section>';

    G.$('[data-name]', main).addEventListener('submit', function (e) {
      e.preventDefault();
      s.name = G.$('#nm', main).value.trim().slice(0, 40);
      G.store.persist(); G.toast(s.name ? 'Enchantée, ' + s.name + '.' : 'Prénom effacé.');
    });
    G.$$('input[name=motion]', main).forEach(function (r) {
      r.addEventListener('change', function () { s.settings.motion = r.value; G.store.persist(); G.applyMotion(); });
    });
    G.$('[data-export]', main).addEventListener('click', function () { G.store.exportJSON(); });
    G.$('[data-install]', main).addEventListener('click', function () { G.doInstall(); });
    G.$('#imp', main).addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        G.confirm('Importer ce fichier ?', '<p>Les données actuelles de cet appareil seront remplacées par celles du fichier.</p>', 'Importer').then(function (ok) {
          if (!ok) return;
          try { G.store.importJSON(rd.result); G.applyMotion(); G.updateNav(); G.toast('Données importées.'); G.views.donnees(main); }
          catch (err) { G.toast('Ce fichier ne ressemble pas à une sauvegarde du grimoire.'); }
        });
      };
      rd.readAsText(f);
    });
    G.$('[data-reset]', main).addEventListener('click', function () {
      G.confirm('Réinitialiser le grimoire ?', '<p>Ta progression, tes trésors, ton prénom et tes pages secrètes seront <b>définitivement effacés</b> de cet appareil. Tu peux d’abord exporter tes données si tu veux les garder.</p>', 'Tout effacer', true).then(function (ok) {
        if (!ok) return;
        G.store.reset(); G.store.persist(); G.updateNav(); G.applyMotion();
        G.toast('Le grimoire a été réinitialisé.');
        location.hash = '#/intro';
      });
    });
  };

  /* ---------------------------------------------------------------
     LA BOUTIQUE ENCHANTÉE
     --------------------------------------------------------------- */
  var SHOP = [
    { key: 'coffret', icon: 17, feat: true },
    { key: 'foyer', icon: 12 },
    { key: 'ameoscope', icon: 4 },
    { key: 'guidance', icon: 8 },
    { key: 'retour', icon: 13 },
    { key: 'alchimie', icon: 16 },
    { key: 'defunt', icon: 11 }
  ];
  function shopOpen() {
    var d = G.time.parseLocal((G.C.shop || {}).openDate);
    return !d || G.time.now() >= d || G.preview.unlockAll;
  }
  G.shopOpen = shopOpen;
  var sTimer = null;
  G.views.boutique = function (main) {
    clearInterval(sTimer);
    if (!shopOpen()) {
      var od = G.time.parseLocal(G.C.shop.openDate);
      main.innerHTML = '<section class="page">' +
        '<header class="cal-head"><p class="kicker">Cabinet de curiosités</p><h1 class="display">La boutique enchantée</h1>' + G.art.divider() + '</header>' +
        G.scene('<div class="shop-closed">' +
        '<div class="shop-closed__sign" aria-hidden="true">' + G.art.icon(17, 'float') + '</div>' +
        '<h2 class="scene__title">Fermée pour quelques heures encore</h2>' +
        '<p>Les étagères se garnissent, les rubans se nouent. La boutique ouvre ses portes en même temps que la première porte du grimoire.</p>' +
        '<div class="countdown"><p class="kicker">Ouverture dans</p><div class="cd" id="scd"></div><p class="small muted">Le ' + G.fmtDate(od) + ' à minuit, heure de Paris.</p></div>' +
        '</div>', { cls: 'scene--shop' }) +
        '</section>';
      var el = G.$('#scd', main);
      var tick = function () {
        var c = G.time.countdown(od);
        if (c.ms <= 0) { clearInterval(sTimer); G.views.boutique(main); return; }
        el.innerHTML = cdHTML(c);
      };
      tick(); sTimer = setInterval(tick, 1000);
      return;
    }
    var cards = SHOP.map(function (s) {
      var o = G.C.offers[s.key];
      if (!o) return '';
      var price = s.key === 'foyer' ? foyerPrice(o) : (o.price ? '<p class="offer__price">' + esc(o.price) + '</p>' : '');
      var feats = (o.features || []).filter(Boolean);
      var btns = G.offerButtons(o);
      var foyerSoon = s.key === 'foyer' && !foyerLaunched();
      var soonTxt = G.foyerDatePassed() ? 'Les dernières pages s’écrivent encore : il arrive très bientôt.' : 'Lancement le ' + G.fmtDate(G.time.parseLocal(o.launchDate)) + '. Les indices t’attendent dans l’espace dédié.';
      return '<article class="product' + (s.feat ? ' product--feat' : '') + '">' +
        (s.key === 'coffret' ? '<div class="product__visual"><img src="assets/illustre/offres/coffret.webp" width="397" height="209" alt="Le Coffret de lumière" loading="lazy"></div>' : '<div class="product__art" aria-hidden="true">' + G.art.treasurePic(s.icon) + '</div>') +
        '<div class="product__body">' +
        (o.badge ? '<p class="kicker">' + esc(o.badge) + '</p>' : '') +
        '<h2>' + esc(o.name) + '</h2>' +
        (foyerSoon ? '<p class="offer__short">' + soonTxt + '</p>' :
          (o.short ? '<p class="offer__short">' + esc(o.short) + '</p>' : placeholder('offers.' + s.key + '.short')) +
          (o.description ? G.paras(o.description) : placeholder('offers.' + s.key + '.description')) +
          (feats.length ? '<ul class="feats">' + feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : placeholder('offers.' + s.key + '.features')) +
          price + promo(o)) +
        '<div class="row">' + (foyerSoon ? '<a class="btn btn--gold" href="#/foyer">Voir les indices</a>' : btns) + '</div>' +
        (!foyerSoon && !btns ? placeholder('offers.' + s.key + '.discoverUrl / bookUrl') : '') +
        '</div></article>';
    }).join('');
    main.innerHTML =
      '<section class="page page--wide">' +
      '<header class="cal-head"><p class="kicker">Cabinet de curiosités</p><h1 class="display">La boutique enchantée</h1>' + G.art.divider() +
      '<p class="lead">Les portes du grimoire sont gratuites et le resteront. Si tu as envie d’aller plus loin avec moi, voici mes accompagnements.</p></header>' +
      '<div class="products">' + cards + '</div>' +
      '</section>';
  };

  /* ---------------------------------------------------------------
     LE GRIMOIRE DE MON FOYER
     --------------------------------------------------------------- */
  function foyerDatePassed() {
    var d = G.time.parseLocal(G.C.offers.foyer.launchDate);
    return !d || G.time.now() >= d || G.preview.unlockAll;
  }
  /* L'espace ne s'ouvre que si la date est passée ET qu'un lien d'achat existe */
  function foyerLaunched() { return foyerDatePassed() && G.hasUrl(G.C.offers.foyer.bookUrl); }
  G.foyerLaunched = foyerLaunched;
  G.foyerDatePassed = foyerDatePassed;
  /* fin de phrase selon l'état du lancement */
  G.foyerWhen = function () {
    if (foyerLaunched()) return 'qui vient d’ouvrir ses pages.';
    if (foyerDatePassed()) return 'qui ouvrira ses pages très bientôt. Garde l’œil ouvert…';
    return 'qui ouvrira ses pages le ' + G.fmtDate(G.time.parseLocal(G.C.offers.foyer.launchDate)) + '. Garde l’œil ouvert…';
  };
  var fTimer = null;

  G.foyerPresentation = function () {
    var o = G.C.offers.foyer;
    var feats = (o.features || []).filter(Boolean);
    return '<div class="foyer-pres appear">' +
      '<div class="offer__visual"><img src="assets/illustre/offres/foyer.webp" width="397" height="209" alt="' + esc(o.name) + '" loading="lazy"></div>' +
      '<p class="kicker">' + esc(o.badge || 'Nouvelle application') + '</p>' +
      '<h2>' + esc(o.name) + '</h2>' +
      (o.short ? '<p class="lead">' + esc(o.short) + '</p>' : placeholder('offers.foyer.short')) +
      (o.description ? G.paras(o.description) : placeholder('offers.foyer.description') || '<p>Un grimoire pensé pour faire entrer un peu plus de magie dans ta maison, au fil des jours.</p>') +
      (feats.length ? '<ul class="feats">' + feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : placeholder('offers.foyer.features')) +
      foyerPrice(o) + promo(o) +
      '<div class="row row--center">' + G.offerButtons(o, { noContact: true }) + '</div>' +
      (G.hasUrl(o.bookUrl) || G.hasUrl(o.discoverUrl) ? '' : placeholder('offers.foyer.bookUrl (lien d’achat)')) +
      '</div>';
  };

  G.views.foyer = function (main) {
    clearInterval(fTimer);
    var o = G.C.offers.foyer;
    var launched = foyerLaunched();
    var launch = G.time.parseLocal(o.launchDate);
    var hints = (o.hints || []).filter(Boolean);
    var top = '<header class="cal-head"><p class="kicker">' + (launched ? 'Enfin ouvert' : 'Bientôt') + '</p><h1 class="display">' + esc(o.name) + '</h1>' + G.art.divider() + '</header>';
    if (!launched) {
      var unlockedHints = hints.map(function (h, i) {
        // un indice se dévoile à intervalles réguliers avant le lancement
        return '<li class="hint"><span class="hint__n">Indice ' + (i + 1) + '</span><p>' + esc(h) + '</p></li>';
      }).join('');
      main.innerHTML = '<section class="page">' + top +
        '<div class="foyer-book" aria-hidden="true">' + G.closedBook() + '</div>' +
        (foyerDatePassed() ? '<div class="countdown"><p class="lead">Les dernières pages de ce grimoire s’écrivent encore. Reviens très vite : c’est ici qu’il s’ouvrira.</p></div>' :
        '<div class="countdown"><p class="kicker">Ouverture dans</p><div class="cd" id="fcd"></div><p class="small muted">Le ' + G.fmtDate(launch) + ', heure de Paris.</p></div>') +
        '<div class="sheet"><h2 class="center">Les indices</h2><p class="center muted">Je ne peux pas encore tout te dire… mais je peux te laisser quelques miettes.</p><ol class="hints">' + unlockedHints + '</ol></div>' +
        '</section>';
      var el = G.$('#fcd', main);
      if (!el) return;
      var tick = function () {
        var c = G.time.countdown(launch);
        if (c.ms <= 0) { clearInterval(fTimer); G.views.foyer(main); return; }
        el.innerHTML = cdHTML(c);
      };
      tick(); fTimer = setInterval(tick, 1000);
      return;
    }
    main.innerHTML = '<section class="page">' + top +
      '<div class="foyer-book foyer-book--open" aria-hidden="true">' + G.openBook() + '</div>' +
      '<div class="sheet">' + G.foyerPresentation() + '</div>' +
      '</section>';
  };
  G.stopFoyer = function () { clearInterval(fTimer); clearInterval(sTimer); };

  /* Livres illustrés */
  G.closedBook = function () {
    return '<svg viewBox="0 0 240 300" class="eng book-svg" aria-hidden="true">' +
      '<circle class="h" cx="120" cy="150" r="118"/>' +
      '<rect class="paper" x="34" y="20" width="186" height="262" rx="8"/><path class="lt" d="M40 274h176M40 268h176"/>' +
      '<rect class="f" x="22" y="14" width="190" height="262" rx="10"/><rect class="lt" x="36" y="28" width="162" height="234" rx="6"/><rect class="ld" x="42" y="34" width="150" height="222" rx="4"/>' +
      '<path class="l" d="M30 14v262" opacity=".5"/>' +
      '<circle class="l" cx="117" cy="122" r="40"/><circle class="ld" cx="117" cy="122" r="33"/><path class="l" d="M117 93l22 29-22 29-22-29Z"/><circle class="l" cx="117" cy="122" r="10"/>' +
      '<path class="l" d="M84 200h66M94 210h46"/>' +
      '<path class="l" d="M36 50c14 0 14-14 14-14M198 50c-14 0-14-14-14-14M36 240c14 0 14 14 14 14M198 240c-14 0-14 14-14 14"/>' +
      '<rect class="f" x="196" y="126" width="30" height="40" rx="4"/><path class="fd" d="M211 136a4 4 0 0 1 2.4 7.2l1.6 9h-8l1.6-9a4 4 0 0 1 2.4-7.2Z"/>' +
      G.spark(62, 70, 4) + G.spark(172, 76, 4) + G.spark(66, 176, 3) + G.spark(168, 182, 3) +
      '</svg>';
  };
  G.openBook = function () {
    return '<svg viewBox="0 0 360 240" class="eng book-svg" aria-hidden="true">' +
      '<ellipse cx="180" cy="120" rx="175" ry="115" fill="url(#glight)"/>' +
      '<path class="paper" d="M180 40C140 20 70 18 20 30v180c50-12 120-10 160 10Z"/><path class="paper" d="M180 40c40-20 110-22 160-10v180c-50-12-120-10-160 10Z"/>' +
      '<path class="l" d="M180 40v180"/>' +
      [70, 88, 106, 124, 142, 160].map(function (y) { return '<path class="lt" d="M42 ' + y + 'q60-8 120 0"/><path class="lt" d="M198 ' + y + 'q60-8 120 0"/>'; }).join('') +
      '<path class="l" d="M100 182l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM260 182l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>' +
      G.spark(30, 14, 4) + G.spark(330, 18, 4) +
      '</svg>';
  };
})();
