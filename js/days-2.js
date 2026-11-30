/* =====================================================================
   PORTES 9 à 16
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G, esc = G.esc, D = G.days;

  /* =================================================================
     PORTE 9 — Ce que tu ne veux plus emporter
     Rien n'est jamais enregistré ici.
     ================================================================= */
  D[9] = {
    hook: 'Une fatigue, une peur, une rancune, une habitude, un « il faudrait »… Écris ce que tu ne veux plus emporter avec toi en 2027. Puis laisse-le partir.',
    render: function (stage, api) {
      stage.innerHTML = G.scene(
        '<div class="d9">' +
        '<div class="parch">' +
        '<div class="parch__roll parch__roll--top" aria-hidden="true"></div>' +
        '<div class="parch__sheet">' +
        '<label class="kicker" for="d9t">Ce que je laisse partir</label>' +
        '<textarea class="field field--script parch__ta" id="d9t" rows="6" maxlength="500" autocomplete="off" spellcheck="false" placeholder="Je ne veux plus emporter…"></textarea>' +
        '<div class="parch__dust" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="parch__roll parch__roll--bottom" aria-hidden="true"></div>' +
        '</div>' +
        '<button type="button" class="d9-match" aria-label="Craquer l’allumette et laisser partir">' + G.art.icon(9) + '<span class="d9-flame" aria-hidden="true"><i></i></span></button>' +
        '</div>' +
        '<p class="scene__hint">Ce que tu écris ici n’est jamais enregistré : ni sur cet appareil, ni ailleurs. Craque l’allumette, et tout disparaîtra pour de bon.</p>' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-go>Laisser partir</button></div>', { cls: 'scene--parch' }) +
        '<div class="d9-res"></div>';
      var ta = G.$('#d9t', stage), dust = G.$('.parch__dust', stage), res = G.$('.d9-res', stage);
      G.$('.d9-match', stage).addEventListener('click', function () { G.$('[data-go]', stage).click(); });
      G.$('[data-go]', stage).addEventListener('click', function () {
        var v = ta.value.trim();
        if (!v) { G.toast('Écris d’abord quelques mots, même un seul.'); ta.focus(); return; }
        var sc = G.$('.scene', stage);
        sc.classList.remove('is-strike'); void sc.offsetWidth; sc.classList.add('is-strike', 'is-lit');
        setTimeout(function () { sc.classList.remove('is-strike', 'is-lit'); }, 3600);
        var txt = ta.value.slice(0, 500);
        ta.value = '';
        ta.blur();
        if (G.motionOK()) {
          dust.innerHTML = '';
          var frag = document.createDocumentFragment();
          txt.split('').forEach(function (ch, i) {
            if (ch === '\n') { frag.appendChild(document.createElement('br')); return; }
            var s = document.createElement('span');
            s.textContent = ch;
            s.style.setProperty('--x', (Math.random() * 120 - 40).toFixed(0) + 'px');
            s.style.setProperty('--y', (-60 - Math.random() * 160).toFixed(0) + 'px');
            s.style.setProperty('--r', (Math.random() * 180 - 90).toFixed(0) + 'deg');
            s.style.setProperty('--t', (Math.min(i, 220) * 6 + Math.random() * 300).toFixed(0) + 'ms');
            frag.appendChild(s);
          });
          dust.appendChild(frag);
          dust.classList.add('is-on');
          txt = null;
          setTimeout(function () { dust.classList.remove('is-on'); dust.innerHTML = ''; }, 3400);
          setTimeout(function () { G.fx.burstAt(dust, { count: 40, radius: 160, lift: 90 }); }, 500);
        }
        txt = null;
        setTimeout(function () {
          res.innerHTML = '';
          G.addBlock(res, '<div class="sheet result center">' +
            '<p class="kicker">C’est parti</p><h2>Un peu moins de poids sur les épaules</h2>' +
            '<p>Ces mots se sont envolés en poussière dorée. Ils ne sont enregistrés nulle part, et tu n’as pas à les porter jusqu’en 2027.</p>' +
            '<p>Bien sûr, un geste symbolique ne règle pas tout d’un coup de baguette. Mais il marque une décision : celle de ne plus nourrir ce qui t’alourdit. Si la chose revient frapper à ta porte, souviens-toi simplement de ce moment.</p>' +
            '<p class="small muted">Tu peux recommencer autant de fois que nécessaire. Le parchemin, lui, ne se lasse jamais.</p>' +
            '</div>');
          api.award();
        }, G.motionOK() ? 2600 : 0);
      });
    }
  };

  /* =================================================================
     PORTE 10 — La magie se cache dans ta cuisine
     ================================================================= */
  var ING = [
    { n: 'La cannelle', s: 'Chaleur, prospérité et douceur du foyer. Dans de nombreuses traditions populaires, la cannelle attire l’abondance et réchauffe l’ambiance d’une maison (et pas seulement grâce au vin chaud).',
      r: 'Dépose un bâton de cannelle dans un petit bol, près de ta porte d’entrée ou au centre de ta table. En le posant, formule ce que tu as envie de voir entrer chez toi cet hiver. C’est tout : la cannelle fait le reste, et la maison sent bon.',
      art: '<g transform="rotate(-24 32 32)"><rect x="8" y="22" width="48" height="10" rx="5" fill="#9b6a3d" stroke="#5e3a1e"/><rect x="10" y="34" width="46" height="10" rx="5" fill="#8a5a32" stroke="#5e3a1e"/><path d="M13 27c0-3 5-3 5 0s-3 2-3 0" fill="none" stroke="#5e3a1e"/><path d="M15 39c0-3 5-3 5 0s-3 2-3 0" fill="none" stroke="#5e3a1e"/><path d="M24 25h26M26 37h24" stroke="#c48a55" stroke-width=".8"/></g>' },
    { n: 'Le romarin', s: 'Protection, clarté d’esprit et mémoire. Les étudiants de l’Antiquité en glissaient, dit-on, dans leurs cheveux pour mieux se souvenir de leurs leçons.',
      r: 'Place un brin de romarin frais dans un petit vase sur ton bureau ou ta table de cuisine. Chaque fois que ton regard tombe dessus, prends une grande respiration et demande-toi : « Qu’est-ce qui est vraiment important, là, maintenant ? »',
      art: null },
    { n: 'La lavande', s: 'Apaisement, paix intérieure et sommeil. Son parfum est associé depuis des siècles au linge propre, au calme et aux nuits tranquilles.',
      r: 'Glisse un petit sachet de lavande séchée près de ton oreiller ou dans ton tiroir à linge. Le soir, en le sentant, nomme une chose de ta journée que tu choisis de déposer avant de dormir. Garde simplement le sachet hors de portée des animaux, et évite-le si tu es sensible aux odeurs.',
      art: '<path d="M32 60V22" stroke="#6f7a55" stroke-width="2"/><path d="M32 46c-6-2-10-6-12-12M32 40c6-2 9-5 11-10" stroke="#6f7a55" stroke-width="1.6" fill="none"/>' + [8, 13, 18, 23, 28].map(function (y, i) { return '<ellipse cx="' + (i % 2 ? 29 : 35) + '" cy="' + y + '" rx="3.4" ry="4.4" fill="#9a8bb8" stroke="#6d5f8c" stroke-width=".7"/><ellipse cx="' + (i % 2 ? 35 : 29) + '" cy="' + (y + 2) + '" rx="3" ry="4" fill="#b2a5cc" stroke="#6d5f8c" stroke-width=".7"/>'; }).join('') },
    { n: 'L’orange', s: 'Joie, abondance et lumière d’hiver. Offrir des oranges à Noël était autrefois un vrai cadeau : un petit soleil au cœur de la saison froide.',
      r: 'Épluche une orange lentement, en pleine conscience, et respire son parfum. Mets l’écorce à sécher près d’un radiateur : elle parfumera ta pièce pendant des jours et te rappellera qu’on peut faire entrer le soleil en décembre.',
      art: '<circle cx="32" cy="32" r="25" fill="#d98a3a" stroke="#a85f24" stroke-width="1.4"/><circle cx="32" cy="32" r="20.5" fill="#f2b866"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M32 32L' + (32 + Math.cos(a * Math.PI / 180) * 20).toFixed(1) + ' ' + (32 + Math.sin(a * Math.PI / 180) * 20).toFixed(1) + '" stroke="#FBF6EE" stroke-width="1.6"/>'; }).join('') + '<circle cx="32" cy="32" r="3" fill="#FBF6EE"/>' },
    { n: 'Le laurier', s: 'Victoire, réussite et vœux exaucés. On en couronnait les vainqueurs ; on peut aussi en couronner ses projets.',
      r: 'Écris un vœu au crayon sur une feuille de laurier sèche et glisse-la dans un carnet, un portefeuille ou sous ton oreiller. Inutile de la brûler (surtout pas à l’intérieur) : la garder près de toi suffit largement.',
      art: '<path d="M10 56C24 42 38 28 54 10" stroke="#5e3a1e" stroke-width="1.8" fill="none"/>' + [[20, 46, -20], [30, 36, -30], [40, 26, -35], [26, 50, 60], [36, 40, 55], [46, 30, 50]].map(function (l) { return '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="9" ry="3.6" fill="#6f7a55" stroke="#4f5638" stroke-width=".7" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>'; }).join('') },
    { n: 'Le sel', s: 'Purification, protection et ancrage. Présent dans presque toutes les traditions, le sel symbolise ce qui préserve et ce qui assainit.',
      r: 'Verse une petite coupelle de gros sel et pose-la quelques jours dans ton entrée, en imaginant qu’elle absorbe la fatigue et les tensions de la maison. Puis jette simplement le sel dans l’évier, avec de l’eau, et rince la coupelle.',
      art: '<path d="M8 34h48c0 13-10 22-24 22S8 47 8 34Z" fill="url(#gc)" stroke="#A87443" stroke-width="1.4"/><path d="M8 34h48" stroke="#A87443" stroke-width="1.4"/>' + [[18, 30], [24, 27], [30, 29], [36, 26], [42, 29], [27, 23], [34, 22], [46, 31], [21, 32]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="5" height="5" rx="1" fill="#FFFDF7" stroke="#c9b48f" stroke-width=".6" transform="rotate(' + (p[0] * 7 % 40) + ' ' + (p[0] + 2.5) + ' ' + (p[1] + 2.5) + ')"/>'; }).join('') }
  ];
  /* Ingrédients gravés au trait doré */
  var ART10 = [
    '<g transform="rotate(-24 32 32)"><rect class="l" x="8" y="22" width="48" height="10" rx="5"/><rect class="l" x="10" y="34" width="46" height="10" rx="5"/><path class="lt" d="M13 27c0-3 5-3 5 0M15 39c0-3 5-3 5 0M24 27h26M26 39h24"/></g>',
    '<image href="assets/objets/10-romarin.svg" x="-4" y="-8" width="72" height="81"/>',
    '<path class="l" d="M32 60V20M32 46c-6-2-10-6-12-12M32 40c6-2 9-5 11-10"/>' + [8, 13, 18, 23, 28].map(function (y, k) { return '<ellipse class="l" cx="' + (k % 2 ? 29 : 35) + '" cy="' + y + '" rx="3" ry="4"/><ellipse class="lt" cx="' + (k % 2 ? 35 : 29) + '" cy="' + (y + 2) + '" rx="2.6" ry="3.6"/>'; }).join(''),
    '<circle class="l" cx="32" cy="32" r="24"/><circle class="lt" cx="32" cy="32" r="20"/>' + [0, 45, 90, 135].map(function (a) { var r = a * Math.PI / 180; return '<path class="lt" d="M' + (32 - Math.cos(r) * 19).toFixed(1) + ' ' + (32 - Math.sin(r) * 19).toFixed(1) + 'L' + (32 + Math.cos(r) * 19).toFixed(1) + ' ' + (32 + Math.sin(r) * 19).toFixed(1) + '"/>'; }).join('') + '<circle class="l" cx="32" cy="32" r="3"/>',
    '<path class="l" d="M10 56C24 42 38 28 54 10"/>' + [[20, 46, -20], [30, 36, -30], [40, 26, -35], [26, 50, 60], [36, 40, 55], [46, 30, 50]].map(function (l) { return '<ellipse class="l" cx="' + l[0] + '" cy="' + l[1] + '" rx="9" ry="3.4" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>'; }).join(''),
    '<path class="l" d="M8 34h48c0 13-10 22-24 22S8 47 8 34Z"/><path class="lt" d="M14 40h36"/>' + [[18, 28], [24, 25], [30, 27], [36, 24], [42, 27], [27, 21], [34, 20]].map(function (q) { return '<rect class="l" x="' + q[0] + '" y="' + q[1] + '" width="5" height="5" rx="1" transform="rotate(' + (q[0] * 7 % 40) + ' ' + (q[0] + 2.5) + ' ' + (q[1] + 2.5) + ')"/>'; }).join('')
  ];
  function jar10(i) {
    return '<svg class="eng" viewBox="0 0 80 110" aria-hidden="true"><circle class="h" cx="40" cy="66" r="38"/>' +
      '<g class="jar__lid"><rect class="f" x="20" y="6" width="40" height="13" rx="3"/><path class="lt" d="M24 12h32"/></g>' +
      '<path class="glass" d="M24 19h32v9c10 4 14 12 14 22v40a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10V50c0-10 4-18 14-22Z"/>' +
      '<path class="lt" d="M17 56c0-8 3-14 9-17" opacity=".6"/>' +
      '<g transform="translate(14 42) scale(.8)">' + ART10[i] + '</g></svg>';
  }
  D[10] = {
    hook: 'Pas besoin d’un chaudron : ta cuisine est déjà un cabinet de curiosités. Touche chaque ingrédient pour découvrir sa symbolique et un petit rituel tout simple.',
    render: function (stage, api) {
      var seen = {};
      stage.innerHTML = G.scene('<div class="ings">' + ING.map(function (g, i) {
        return '<button type="button" class="ing" data-i="' + i + '"><span class="ing__jar">' + jar10(i) + '</span><b>' + g.n.replace(/^(La |Le |L’)/, '') + '</b></button>';
      }).join('') + '</div><p class="scene__hint">Découverts : <b class="d10-c">0</b> / 6</p>', { cls: 'scene--shelf' }) + '<div class="d10-res"></div><div class="d10-end"></div>';
      var res = G.$('.d10-res', stage), end = G.$('.d10-end', stage);
      G.$$('.ing', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i'), g = ING[i];
          seen[i] = true;
          b.classList.add('is-seen');
          G.$$('.ing', stage).forEach(function (x) { x.classList.toggle('is-on', x === b); });
          var c = Object.keys(seen).length;
          G.$('.d10-c', stage).textContent = c;
          res.innerHTML = '';
          G.addBlock(res, '<div class="sheet result ingcard"><div class="ingcard__art"><span class="medal medal--lg"><svg class="eng" viewBox="0 0 64 64" aria-hidden="true">' + ART10[i] + '</svg></span></div><div><p class="kicker">Symbolique traditionnelle</p><h2>' + g.n + '</h2><p>' + g.s + '</p><h3>Petit rituel symbolique</h3><p>' + g.r + '</p></div></div>');
          if (c === 3 && !end.innerHTML) {
            var launched = G.foyerLaunched();
            var o = G.C.offers.foyer;
            end.innerHTML = '';
            G.addBlock(end,
              '<div class="sheet sheet--quiet"><p class="small">Ces correspondances viennent des traditions populaires et du folklore. Elles sont symboliques : elles ne remplacent aucun conseil médical, et rien ici n’est à ingérer en dehors d’un usage culinaire habituel.</p></div>' +
              G.offer('foyer', 'Ces petites magies de cuisine, c’est tout l’esprit d’un projet qui me tient à cœur : <b>' + esc(o.name) + '</b>, ' + G.foyerWhen(), { icon: 12, kicker: launched ? 'Nouveau' : 'Bientôt' }), '', true);
            api.award();
          }
        });
      });
    }
  };

  /* =================================================================
     PORTE 11 — Les mots que tu gardes dans ton cœur
     ================================================================= */
  D[11] = {
    hook: 'Il y a des personnes qui nous manquent, qu’elles soient parties, loin, ou simplement sorties de notre vie. Cette porte t’offre un espace pour leur écrire.',
    render: function (stage, api) {
      var saved = G.pages.get('d11-lettre');
      stage.innerHTML =
        '<div class="sheet center gentle">' +
        '<p>Cette porte peut réveiller des émotions. Tu peux y entrer doucement, la garder pour un autre jour, ou la passer, tout simplement. Il n’y a pas de bonne façon de faire.</p>' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-in>Entrer doucement</button><button class="btn btn--ghost" type="button" data-skip>Passer cette porte</button></div>' +
        '</div><div class="d11"></div>';
      var zone = G.$('.d11', stage);
      G.$('[data-skip]', stage).addEventListener('click', function () {
        zone.innerHTML = '';
        G.addBlock(zone, '<div class="sheet result center"><p class="kicker">Porte passée</p><p>Passer, c’est aussi prendre soin de soi. Cette porte restera ouverte : tu pourras y revenir quand tu en auras envie, ou jamais. Les deux sont parfaitement bien.</p><p>L’étoile de ce jour est pour toi quand même.</p></div>');
        G.$('.gentle', stage).remove();
        api.award();
      });
      G.$('[data-in]', stage).addEventListener('click', function () {
        G.$('.gentle', stage).remove();
        var m = saved && saved.meta ? saved.meta : {};
        zone.innerHTML = '<div class="scene scene--letter"><div class="scene__light" aria-hidden="true"></div>' + G.dust(16) + '<div class="scene__body">' +
          '<div class="envelope-letter is-out">' +
          '<div class="d11-star" aria-hidden="true">' + G.art.icon(11) + '</div>' +
          '<div class="el__env" aria-hidden="true"><svg class="eng" viewBox="0 0 320 200"><circle class="h" cx="160" cy="120" r="110"/><rect class="f" x="4" y="30" width="312" height="166" rx="6"/><rect class="ld" x="12" y="38" width="296" height="150" rx="4"/><path class="f2 el__flap" d="M4 32l156 96 156-96Z"/><path class="l" d="M4 196l120-80M316 196l-120-80"/>' + G.spark(30, 170, 4) + G.spark(290, 170, 4) + '</svg></div>' +
          '<div class="el__paper sheet letter-sheet">' +
          '<label class="kicker" for="d11to">À</label>' +
          '<input class="field field--script" id="d11to" maxlength="60" placeholder="Prénom, surnom ou « toi »" value="' + esc(m.to || '') + '">' +
          '<label class="sr-only" for="d11t">Ta lettre</label>' +
          '<textarea class="field field--script field--lines" id="d11t" rows="10" placeholder="Ce que je voudrais te dire…">' + esc(m.body || '') + '</textarea>' +
          '<div class="chips small">' + ['Je repense souvent à…', 'Merci pour…', 'Ce que je ne t’ai jamais dit…', 'Aujourd’hui, je…', 'J’aimerais que tu saches…'].map(function (c) { return '<button type="button" class="chip">' + c + '</button>'; }).join('') + '</div>' +
          '<p class="small muted">Cette lettre ne sera transmise à personne. Elle reste entre toi et toi, sur cet appareil, seulement si tu choisis de la conserver.</p>' +
          '<div class="row"><button class="btn btn--gold" type="button" data-keep2>Conserver</button><button class="btn btn--ghost" type="button" data-dl>Télécharger</button><button class="btn btn--text btn--del" type="button" data-erase>Effacer la lettre</button></div>' +
          '<div class="row"><button class="btn btn--text" type="button" data-close>Glisser la lettre dans l’enveloppe</button></div>' +
          '</div></div></div></div><div class="d11-after"></div>';
        var to = G.$('#d11to', zone), ta = G.$('#d11t', zone), wrap = G.$('.envelope-letter', zone), after = G.$('.d11-after', zone);
        G.$$('.chip', zone).forEach(function (c) { c.addEventListener('click', function () { ta.value += (ta.value && !/\n$/.test(ta.value) ? '\n' : '') + c.textContent.replace('…', ' '); ta.focus(); }); });
        function text() { return (to.value.trim() ? 'À ' + to.value.trim() + ',\n\n' : '') + ta.value.trim(); }
        G.$('[data-keep2]', zone).addEventListener('click', function () {
          if (!ta.value.trim()) { G.toast('Ta lettre est encore vide.'); return; }
          api.save({ id: 'd11-lettre', kind: 'lettre', title: 'Ma lettre' + (to.value.trim() ? ' à ' + to.value.trim() : ''), text: text(), meta: { to: to.value.trim(), body: ta.value.trim() } });
          done();
        });
        G.$('[data-dl]', zone).addEventListener('click', function () {
          if (!ta.value.trim()) { G.toast('Ta lettre est encore vide.'); return; }
          G.cards.open({ theme: 'parchment', kicker: 'Les mots que je garde dans mon cœur', title: to.value.trim() ? 'À ' + to.value.trim() : 'Ma lettre', body: ta.value.trim(), align: 'left', bodySize: 38 }, 'grimoire-ma-lettre');
          done();
        });
        G.$('[data-erase]', zone).addEventListener('click', function () {
          G.confirm('Effacer cette lettre ?', '<p>Le texte sera effacé' + (G.pages.get('d11-lettre') ? ', ainsi que la copie conservée dans tes pages secrètes' : '') + '.</p>', 'Effacer', true).then(function (ok) {
            if (!ok) return;
            to.value = ''; ta.value = '';
            if (G.pages.get('d11-lettre')) G.pages.remove('d11-lettre');
            G.toast('Lettre effacée.');
          });
        });
        G.$('[data-close]', zone).addEventListener('click', function () {
          wrap.classList.remove('is-out'); wrap.classList.add('is-closed');
          done();
        });
        var shown = false;
        function done() {
          if (shown) { return; } shown = true;
          G.$('.scene--letter', zone).classList.add('is-star');
          G.addBlock(after,
            '<div class="sheet result center"><p class="kicker">Une étoile pour elle, pour lui, pour eux</p>' +
            '<p>Merci d’avoir pris ce moment. Écrire à quelqu’un qui nous manque ne répare pas l’absence, mais cela donne une place à ce qu’on porte. Prends soin de toi ce soir : un thé, une couverture, un appel à quelqu’un de vivant et de cher.</p></div>' +
            G.offer('defunt', 'Pour celles et ceux qui ressentent le besoin d’aller plus loin, je propose des séances de contact défunt. Rien d’obligatoire, et rien à voir avec cette lettre, qui reste la tienne.', { icon: 11, kicker: 'Si tu en ressens le besoin' }), '', true);
          api.award();
        }
      });
    }
  };

  /* =================================================================
     PORTE 12 — Le secret est enfin révélé
     ================================================================= */
  D[12] = {
    hook: 'Depuis le début du mois, un grimoire reste fermé à double tour. Aujourd’hui, tu as la clé.',
    render: function (stage, api) {
      stage.innerHTML = G.scene(
        '<div class="lockbook">' +
        '<div class="lockbook__light" aria-hidden="true"></div>' +
        '<div class="lockbook__book" aria-hidden="true">' +
        '<div class="lockbook__pages">' + G.openBook() + '</div>' +
        '<div class="lockbook__cover">' + G.closedBook() + '</div>' +
        '<div class="lockbook__lock"><svg class="eng" viewBox="0 0 60 80"><path class="l shackle" d="M15 36V22a15 15 0 0 1 30 0v14" stroke-width="4"/><path class="lt shackle" d="M15 36V22a15 15 0 0 1 30 0v14" transform="translate(0 0)"/><rect class="f" x="4" y="34" width="52" height="42" rx="6"/><rect class="ld" x="9" y="39" width="42" height="32" rx="4"/><path class="fd" d="M30 46a5 5 0 0 1 3 9l2 11h-10l2-11a5 5 0 0 1 3-9Z"/></svg></div>' +
        '<div class="lockbook__key">' + G.art.icon(1) + '</div>' +
        '</div>' +
        '<button class="btn btn--gold" type="button" data-turn>Tourner la clé dorée</button>' +
        '</div>', { cls: 'scene--book' }) + '<div class="d12-res"></div>';
      var lb = G.$('.lockbook', stage), res = G.$('.d12-res', stage);
      G.$('[data-turn]', stage).addEventListener('click', function (e) {
        e.target.disabled = true;
        lb.classList.add('is-key');
        setTimeout(function () { lb.classList.add('is-unlock'); }, G.motionOK() ? 900 : 0);
        setTimeout(function () { lb.classList.add('is-open'); G.$('.scene', stage).classList.add('is-lit'); G.fx.burstAt(G.$('.lockbook__book', stage), { count: 50, radius: 200, lift: 90 }); }, G.motionOK() ? 1700 : 0);
        setTimeout(function () {
          e.target.remove();
          var launched = G.foyerLaunched(), o = G.C.offers.foyer;
          G.addBlock(res, '<div class="sheet">' +
            '<p class="center">' + G.hi() + 'le secret que je gardais depuis des semaines, le voici.</p>' +
            (launched ? G.foyerPresentation() :
              '<div class="center"><h2>' + esc(o.name) + '</h2><p>' + (G.foyerDatePassed() ? 'Ses dernières pages s’écrivent encore : il ouvrira très bientôt. Encore un tout petit peu de patience…' : 'Il ouvre officiellement ses pages le ' + G.fmtDate(G.time.parseLocal(o.launchDate)) + '. Encore un tout petit peu de patience…') + '</p><a class="btn btn--gold" href="#/foyer">Voir l’espace dédié</a></div>') +
            '</div>');
          api.award();
        }, G.motionOK() ? 2700 : 0);
      });
    }
  };

  /* =================================================================
     PORTE 13 — Crée ta bulle intérieure
     ================================================================= */
  var COLORS = [
    { n: 'Ivoire', c: '#F5EDE1', m: 'la clarté et la douceur' },
    { n: 'Or pâle', c: '#E6C79A', m: 'la confiance tranquille' },
    { n: 'Doré', c: '#D9B47E', m: 'la joie et la chaleur' },
    { n: 'Ambre', c: '#C4935C', m: 'le réconfort' },
    { n: 'Cuivre', c: '#A87443', m: 'l’énergie et le courage' },
    { n: 'Brun velours', c: '#6b4429', m: 'l’ancrage et la sécurité' }
  ];
  var RES13 = ['Ma patience', 'Mon humour', 'Ma créativité', 'Mon intuition', 'Ma douceur', 'Mon courage', 'Ma curiosité', 'Mon écoute', 'Ma persévérance', 'Mon calme', 'Ma joie de vivre', 'Ma capacité à rebondir'];
  function sphereSVG(c) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="380" viewBox="0 0 64 64"><defs><radialGradient id="b" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="#FFFDF7"/><stop offset=".4" stop-color="' + c + '" stop-opacity=".9"/><stop offset="1" stop-color="' + c + '" stop-opacity=".35"/></radialGradient><radialGradient id="h" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="' + c + '" stop-opacity=".35"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="32" cy="32" r="31" fill="url(#h)"/><circle cx="32" cy="32" r="22" fill="url(#b)" stroke="#FBF6EE" stroke-opacity=".6" stroke-width=".6"/><ellipse cx="25" cy="23" rx="7" ry="3.6" fill="#fff" fill-opacity=".7" transform="rotate(-32 25 23)"/></svg>';
  }
  D[13] = {
    hook: 'Une bulle intérieure, c’est un endroit où te réfugier quand le monde devient trop bruyant. Compose la tienne : une couleur, trois ressources, une intention.',
    render: function (stage, api) {
      var col = 0, res = [];
      stage.innerHTML =
        '<div class="sheet">' +
        '<p class="kicker">1 · Sa couleur</p><div class="swatches">' + COLORS.map(function (c, i) {
          return '<button type="button" class="swatch' + (i === 0 ? ' is-on' : '') + '" data-c="' + i + '" style="--c:' + c.c + '" aria-pressed="' + (i === 0) + '"><i></i><b>' + c.n + '</b></button>';
        }).join('') + '</div>' +
        '<p class="kicker">2 · Trois ressources qui sont déjà en toi · <b class="d13-c">0</b>/3</p><div class="chips chips--pick">' + RES13.map(function (r, i) { return '<button type="button" class="chip" data-r="' + i + '" aria-pressed="false">' + r + '</button>'; }).join('') + '</div>' +
        '<label class="kicker" for="d13i">3 · Ton intention</label><input class="field field--script" id="d13i" maxlength="90" placeholder="Dans ma bulle, je me sens…">' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-make>Créer ma bulle</button></div>' +
        '</div><div class="d13-res"></div>';
      G.$$('.swatch', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          col = +b.getAttribute('data-c');
          G.$$('.swatch', stage).forEach(function (x) { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
        });
      });
      G.$$('[data-r]', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-r'), k = res.indexOf(i);
          if (k > -1) res.splice(k, 1);
          else { if (res.length >= 3) { G.toast('Trois ressources, pas une de plus (même si tu en as bien d’autres).'); return; } res.push(i); }
          G.$$('[data-r]', stage).forEach(function (x) { var on = res.indexOf(+x.getAttribute('data-r')) > -1; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
          G.$('.d13-c', stage).textContent = res.length;
        });
      });
      G.$('[data-make]', stage).addEventListener('click', function () {
        if (res.length !== 3) { G.toast('Choisis trois ressources pour remplir ta bulle.'); return; }
        var intent = G.$('#d13i', stage).value.trim() || 'Ici, je suis en sécurité.';
        var c = COLORS[col], R = res.map(function (i) { return RES13[i]; });
        var out = G.$('.d13-res', stage);
        out.innerHTML = '';
        var msg = 'Ta bulle ' + c.n.toLowerCase() + ' porte ' + c.m + '. Elle est faite de ' + R[0].toLowerCase() + ', ' + R[1].toLowerCase() + ' et ' + R[2].toLowerCase() + '. Quand tout devient trop bruyant, ferme les yeux trente secondes et imagine-toi à l’intérieur. Ces trois ressources sont là, avec toi. Elles l’ont toujours été.';
        var blk = G.addBlock(out,
          G.scene('<div class="bubble-scene" style="--c:' + c.c + '"><div class="bubble">' +
          '<svg class="eng bubble__rings" viewBox="0 0 100 100" aria-hidden="true"><ellipse class="lt" cx="50" cy="50" rx="49" ry="49"/><ellipse class="ld" cx="50" cy="50" rx="45" ry="45"/><ellipse class="lt" cx="50" cy="50" rx="49" ry="14" transform="rotate(-20 50 50)"/>' + G.spark(8, 14, 3) + G.spark(92, 86, 3) + '</svg>' +
          '<span class="bubble__core"></span>' +
          R.map(function (r, i) { return '<span class="bubble__orb" style="--a:' + (i * 120) + 'deg">' + esc(r) + '</span>'; }).join('') +
          '<p class="bubble__txt">' + esc(intent) + '</p></div></div>', { cls: 'scene--bubble is-lit', style: '--c:' + c.c }) +
          '<div class="sheet result center"><p class="kicker">Ta bulle intérieure</p><p>' + esc(msg) + '</p>' +
          '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Télécharger ma bulle</button>' + G.keepButton() + '</div></div>' +
          G.offer('retour', 'Si tu sens que tu as besoin de plus qu’une bulle imaginaire pour revenir à toi, mon soin Retour à soi est pensé pour ça.', { icon: 13 }));
        G.fx.burstAt(G.$('.bubble', blk), { count: 30, radius: 150 });
        G.$('[data-png]', blk).addEventListener('click', function () {
          G.cards.open({ iconSvg: sphereSVG(c.c), iconSize: 300, kicker: 'Ma bulle intérieure', title: '« ' + intent + ' »', body: msg, list: R }, 'grimoire-ma-bulle');
        });
        api.bindKeep(blk, function () { return { id: 'd13-bulle', kind: 'bulle', title: 'Ma bulle intérieure (' + c.n + ')', text: 'Intention : ' + intent + '\nRessources : ' + R.join(', ') + '\n\n' + msg, short: intent }; });
        api.award();
      });
    }
  };

  /* =================================================================
     PORTE 14 — La roue des petits défis
     ================================================================= */
  var DEFIS = [
    { l: ['Dire', 'non'], t: 'Dire non', d: 'Refuse une demande qui ne te convient pas, sans te justifier pendant dix minutes. Un « non, merci » bien placé est un cadeau pour les deux personnes.', tip: 'Si c’est trop difficile sur le moment, essaie : « Je te redis ça demain. » Cela te laisse le temps de vérifier ce dont tu as vraiment envie.' },
    { l: ['Du temps', 'pour moi'], t: 'Prendre du temps pour soi', d: 'Bloque trente minutes dans ton agenda cette semaine, comme un vrai rendez-vous, et n’y fais que ce qui te plaît.', tip: 'Donne un nom officiel à ce créneau (« Réunion importante » fonctionne très bien). Personne n’a besoin de savoir qu’il s’agit d’un bain moussant.' },
    { l: ['Écouter mon', 'intuition'], t: 'Écouter son intuition', d: 'Aujourd’hui, pour une petite décision sans enjeu (le chemin, le repas, le livre), suis ta première impulsion sans la discuter.', tip: 'Le soir, note ce que ça a donné. Au fil des jours, tu apprendras à distinguer ton intuition de tes peurs et de tes envies du moment.' },
    { l: ['Créer'], t: 'Créer', d: 'Fabrique quelque chose de tes mains : un dessin, une recette, une guirlande, trois lignes de poème. Le résultat n’a strictement aucune importance.', tip: 'Mets un minuteur de quinze minutes. Ce n’est pas un concours, c’est une récréation.' },
    { l: ['Marcher'], t: 'Marcher', d: 'Fais une marche de vingt minutes sans écouteurs, et repère cinq choses que tu n’avais jamais remarquées sur ce trajet.', tip: 'Lève les yeux : les façades, les arbres et les toits regorgent de détails qu’on ne voit jamais en marchant tête baissée.' },
    { l: ['Écrire'], t: 'Écrire', d: 'Prends une feuille et écris pendant dix minutes sans t’arrêter, en commençant par « En ce moment, je… ». Ne te relis pas tout de suite.', tip: 'Si tu bloques, écris « je ne sais pas quoi écrire » jusqu’à ce que la suite arrive. Elle arrive toujours.' },
    { l: ['Oser', 'demander'], t: 'Oser demander', d: 'Demande de l’aide, un service ou une information que tu n’oses pas demander d’habitude.', tip: 'Le pire qui puisse arriver, c’est un non. Et tu as déjà survécu à bien pire qu’un non.' },
    { l: ['Me faire', 'plaisir'], t: 'Se faire plaisir', d: 'Offre-toi un plaisir simple, sans attendre de l’avoir « mérité » : un chocolat chaud, une fleur, une heure de série.', tip: 'Savoure-le vraiment, sans faire autre chose en même temps. C’est la règle du jeu.' }
  ];
  D[14] = {
    hook: 'Huit petits défis, une roue, un peu de hasard. Lance-la et laisse-toi surprendre : ce qui tombe est souvent ce qu’il fallait.',
    render: function (stage, api) {
      var seg = '', lab = '';
      for (var i = 0; i < 8; i++) {
        var a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180;
        seg += '<path d="M110 110L' + (110 + 100 * Math.cos(a0)).toFixed(2) + ' ' + (110 + 100 * Math.sin(a0)).toFixed(2) + 'A100 100 0 0 1 ' + (110 + 100 * Math.cos(a1)).toFixed(2) + ' ' + (110 + 100 * Math.sin(a1)).toFixed(2) + 'Z" fill="' + (i % 2 ? '#4A3022' : '#2b1b12') + '" stroke="#D9B47E" stroke-width=".9"/>';
        var L = DEFIS[i].l;
        lab += '<g transform="rotate(' + (i * 45 + 22.5) + ' 110 110)"><text x="110" text-anchor="middle" class="wheel__t">' +
          L.map(function (s, k) { return '<tspan x="110" y="' + (44 + k * 10 - (L.length - 1) * 5) + '">' + s + '</tspan>'; }).join('') + '</text>' + G.spark(110, 80, 3) + '<circle class="l" cx="110" cy="14" r="2"/></g>';
      }
      var ticks = '';
      for (var t = 0; t < 48; t++) { var ta = t * 7.5 * Math.PI / 180; ticks += '<path class="lt" d="M' + (110 + Math.cos(ta) * 104).toFixed(1) + ' ' + (110 + Math.sin(ta) * 104).toFixed(1) + 'L' + (110 + Math.cos(ta) * (t % 6 ? 107 : 109)).toFixed(1) + ' ' + (110 + Math.sin(ta) * (t % 6 ? 107 : 109)).toFixed(1) + '"/>'; }
      stage.innerHTML = G.scene(
        '<div class="wheel-scene">' +
        '<div class="wheel__pointer" aria-hidden="true"><svg class="eng" viewBox="0 0 30 44"><path class="f" d="M15 42L4 12a11 11 0 1 1 22 0Z"/><circle class="l" cx="15" cy="12" r="4.5"/>' + '</svg></div>' +
        '<div class="wheel"><svg class="eng" viewBox="0 0 220 220" aria-hidden="true"><circle class="fd" cx="110" cy="110" r="109"/><circle class="l" cx="110" cy="110" r="109"/>' + ticks + seg + lab +
        '<circle class="ld" cx="110" cy="110" r="70"/><circle class="fd" cx="110" cy="110" r="26"/><circle class="l" cx="110" cy="110" r="26"/>' +
        '<image href="' + G.art.objUrl(14) + '" x="88" y="85.5" width="44" height="49.5"/></svg></div>' +
        '<button class="btn btn--gold" type="button" data-spin>Lancer la roue</button>' +
        '</div>', { cls: 'scene--wheel' }) + '<div class="d14-res"></div>';
      var wheel = G.$('.wheel', stage), btn = G.$('[data-spin]', stage), out = G.$('.d14-res', stage);
      var rot = 0, spinning = false;
      btn.addEventListener('click', function () {
        if (spinning) return; spinning = true; btn.disabled = true;
        var i = Math.floor(Math.random() * 8);
        var jitter = Math.random() * 30 - 15;
        var target = 360 - (i * 45 + 22.5) + jitter;
        var base = rot - (rot % 360);
        rot = base + 360 * 5 + target;
        wheel.style.transform = 'rotate(' + rot + 'deg)';
        setTimeout(function () {
          spinning = false; btn.disabled = false; btn.textContent = 'Relancer la roue';
          var d = DEFIS[i];
          out.innerHTML = '';
          var blk = G.addBlock(out,
            '<div class="sheet result"><div class="center"><div class="big-ico">' + G.art.icon(14) + '</div><p class="kicker">Ton petit défi</p><h2>' + d.t + '</h2></div>' +
            '<p>' + d.d + '</p><p class="q"><span>Astuce</span>' + d.tip + '</p>' +
            '<div class="row row--center">' + G.keepButton('Garder ce défi') + '</div></div>');
          api.bindKeep(blk, function () { return { id: 'd14-defi', kind: 'defi', title: 'Mon petit défi : ' + d.t, text: d.d + '\n\nAstuce : ' + d.tip + '\n\nRelevé ? (écris ici comment ça s’est passé)', short: 'Mon défi : ' + d.t.toLowerCase() }; });
          G.fx.burstAt(wheel, { count: 24, radius: 140 });
          api.award();
        }, G.motionOK() ? 4300 : 50);
      });
    }
  };

  /* =================================================================
     PORTE 15 — L'atelier des potions
     ================================================================= */
  var POT = [
    { n: 'Poussière d’étoile', c: '#F5EDE1', noun: 'Élixir', adj: 'étoilé', compl: 'des rêves tenaces', s: 'La poussière d’étoile t’invite à rêver plus grand, sans t’excuser de le faire.' },
    { n: 'Pétale de rose', c: '#D9A98A', noun: 'Philtre', adj: 'tendre', compl: 'du cœur apaisé', s: 'Le pétale de rose te rappelle de te traiter avec la même douceur que tes amis les plus chers.' },
    { n: 'Larme de lune', c: '#E6C79A', noun: 'Nectar', adj: 'lunaire', compl: 'des nuits claires', s: 'La larme de lune aiguise ton écoute intérieure, surtout dans le calme du soir.' },
    { n: 'Miel doré', c: '#D9B47E', noun: 'Baume', adj: 'doré', compl: 'du réconfort', s: 'Le miel doré apporte la douceur dont tu as besoin les jours gris.' },
    { n: 'Feuille de sauge', c: '#BFA27A', noun: 'Breuvage', adj: 'limpide', compl: 'des idées claires', s: 'La feuille de sauge fait le ménage dans les pensées qui encombrent.' },
    { n: 'Braise de cheminée', c: '#A87443', noun: 'Tonique', adj: 'ardent', compl: 'des premiers pas', s: 'La braise de cheminée ravive ton élan et ton audace.' },
    { n: 'Brume du matin', c: '#CDBBA4', noun: 'Sirop', adj: 'brumeux', compl: 'du grand repos', s: 'La brume du matin t’autorise à ralentir et à ne pas tout savoir tout de suite.' },
    { n: 'Éclat de quartz', c: '#FBF6EE', noun: 'Onguent', adj: 'cristallin', compl: 'des racines profondes', s: 'L’éclat de quartz t’aide à garder les pieds bien posés sur terre.' }
  ];
  function jar(c, i) {
    return '<svg class="eng" viewBox="0 0 64 80" aria-hidden="true"><circle class="h" cx="32" cy="50" r="28"/>' +
      '<path d="M13 46h38v18a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6Z" fill="' + c + '" opacity=".75"/>' +
      '<path class="l" d="M20 16h24v7c6 3 8 9 8 15v26a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V38c0-6 2-12 8-15Z"/>' +
      '<rect class="f" x="18" y="7" width="28" height="9" rx="2"/><path class="lt" d="M17 40c0-5 2-9 5-11" opacity=".6"/>' +
      (i % 2 ? G.spark(32, 56, 3, 0.9) : '<circle class="lt" cx="26" cy="56" r="2"/><circle class="lt" cx="37" cy="61" r="1.5"/>') + '</svg>';
  }
  function mix(cs) {
    var r = 0, g = 0, b = 0;
    cs.forEach(function (h) { r += parseInt(h.substr(1, 2), 16); g += parseInt(h.substr(3, 2), 16); b += parseInt(h.substr(5, 2), 16); });
    var n = cs.length || 1;
    return '#' + [r, g, b].map(function (v) { return Math.round(v / n).toString(16).padStart(2, '0'); }).join('');
  }
  function flaskSVG(c, standalone) {
    var st = standalone ? '<style>.l{fill:none;stroke:#D9B47E;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.lt{fill:none;stroke:#D9B47E;stroke-width:.6}.ld{fill:none;stroke:#D9B47E;stroke-width:.6;stroke-dasharray:1 5}</style><defs><radialGradient id="ghalo"><stop stop-color="#E6C79A" stop-opacity=".6"/><stop offset="1" stop-color="#A87443" stop-opacity=".08"/></radialGradient></defs>' : '';
    return '<svg class="eng" ' + (standalone ? 'xmlns="http://www.w3.org/2000/svg" width="480" height="540" ' : '') + 'viewBox="0 0 160 180" aria-hidden="true">' + st +
      '<ellipse class="lt" cx="80" cy="91" rx="72" ry="85"/><ellipse class="ld" cx="80" cy="91" rx="67" ry="80"/>' +
      '<circle cx="80" cy="112" r="56" fill="url(#ghalo)"/>' +
      '<path class="flask__liq" d="M37 112Q58 99 80 112T123 112V122Q118 148 80 148Q42 148 37 122Z" fill="' + c + '" opacity=".8"/>' +
      '<path class="l" d="M66 38H94V62Q125 83 125 117Q125 148 80 148Q35 148 35 117Q35 83 66 62Z"/><rect class="l" x="61" y="29" width="38" height="13" rx="3"/>' +
      '<path class="l" d="M47 104c0-14 8-26 19-32" opacity=".55"/>' +
      '<path class="l" d="M16 37h6M19 34v6M137 48h6M140 45v6M19 132h6M22 129v6M135 144h6M138 141v6" opacity=".65"/></svg>';
  }
  D[15] = {
    hook: 'Bienvenue dans l’atelier. Choisis trois ingrédients sur l’étagère et dépose-les dans la fiole. Ta potion sera unique… et strictement imbuvable.',
    render: function (stage, api) {
      var sel = [];
      stage.innerHTML = G.scene(
        '<div class="potion">' +
        '<div class="potion__shelf">' + POT.map(function (p, i) { return '<button type="button" class="pjar" data-i="' + i + '"><span>' + jar(p.c, i) + '</span><b>' + p.n + '</b></button>'; }).join('') + '</div>' +
        '<div class="potion__flask"><div class="flask">' + flaskSVG('transparent') + '<div class="flask__bubbles" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>' +
        '<p class="scene__hint"><b class="d15-c">0</b> / 3 ingrédients</p>' +
        '<div class="row row--center"><button class="btn btn--text" type="button" data-empty>Vider</button><button class="btn btn--gold" type="button" data-brew disabled>Préparer ma potion</button></div></div>' +
        '</div>', { cls: 'scene--potion' }) + '<div class="d15-res"></div>';
      var flask = G.$('.flask', stage), liq = G.$('.flask__liq', stage), brew = G.$('[data-brew]', stage);
      function upd() {
        liq.setAttribute('fill', sel.length ? mix(sel.map(function (i) { return POT[i].c; })) : 'transparent');
        flask.style.setProperty('--lvl', sel.length);
        G.$('.d15-c', stage).textContent = sel.length;
        brew.disabled = sel.length !== 3;
        G.$$('.pjar', stage).forEach(function (b) { b.classList.toggle('is-used', sel.indexOf(+b.getAttribute('data-i')) > -1); });
      }
      G.$$('.pjar', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i');
          if (sel.indexOf(i) > -1) return;
          if (sel.length >= 3) { G.toast('La fiole est pleine ! Vide-la pour recommencer.'); return; }
          sel.push(i);
          if (G.motionOK()) {
            var a = b.getBoundingClientRect(), f = flask.getBoundingClientRect();
            var fly = b.querySelector('span').cloneNode(true);
            fly.className = 'pjar__fly';
            fly.style.left = a.left + 'px'; fly.style.top = a.top + 'px';
            document.body.appendChild(fly);
            requestAnimationFrame(function () {
              fly.style.transform = 'translate(' + (f.left + f.width / 2 - a.left - 24) + 'px,' + (f.top + 10 - a.top) + 'px) scale(.5) rotate(160deg)';
              fly.style.opacity = '0';
            });
            setTimeout(function () { fly.remove(); }, 700);
          }
          setTimeout(upd, G.motionOK() ? 450 : 0);
        });
      });
      G.$('[data-empty]', stage).addEventListener('click', function () { sel = []; upd(); });
      brew.addEventListener('click', function () {
        var A = POT[sel[0]], B = POT[sel[1]], Cc = POT[sel[2]];
        var name = A.noun + ' ' + B.adj + ' ' + Cc.compl;
        var color = mix([A.c, B.c, Cc.c]);
        var msg = 'Ta potion mêle ' + A.n.toLowerCase() + ', ' + B.n.toLowerCase() + ' et ' + Cc.n.toLowerCase() + '. ' + A.s + ' ' + B.s + ' ' + Cc.s;
        var use = 'Mode d’emploi : quand tu en as besoin, ferme les yeux et imagine sa couleur se répandre doucement en toi, de la tête aux pieds. Trois respirations, et c’est prêt.';
        flask.classList.add('is-brewing');
        G.fx.burstAt(flask, { count: 36, radius: 130, lift: 90 });
        setTimeout(function () {
          flask.classList.remove('is-brewing');
          var out = G.$('.d15-res', stage);
          out.innerHTML = '';
          var blk = G.addBlock(out,
            '<div class="sheet result center"><div class="flask-big medal medal--xl">' + flaskSVG(color) + '</div>' +
            '<p class="kicker">Ta potion personnalisée</p><h2>' + name + '</h2><p>' + msg + '</p><p class="q"><span>Mode d’emploi</span>' + use.replace('Mode d’emploi : ', '') + '</p>' +
            '<p class="small muted">Aucune préparation à ingérer : cette potion se savoure uniquement par l’imagination.</p>' +
            '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Télécharger l’étiquette</button>' + G.keepButton() + '</div></div>' +
            G.offer('foyer', 'Tu aimes jouer à l’apprentie sorcière dans ta cuisine ? Alors ' + esc(G.C.offers.foyer.name) + ' devrait te plaire.', { icon: 12 }));
          G.$('[data-png]', blk).addEventListener('click', function () {
            G.cards.open({ iconSvg: flaskSVG(color, true), iconSize: 260, iconRatio: 180 / 160, kicker: 'L’atelier des potions', title: name, body: msg, closing: 'À savourer uniquement par l’imagination.' }, 'grimoire-ma-potion');
          });
          api.bindKeep(blk, function () { return { id: 'd15-potion', kind: 'potion', title: 'Ma potion : ' + name, text: msg + '\n\n' + use, short: name }; });
          api.award();
        }, G.motionOK() ? 1400 : 0);
      });
    }
  };

  /* =================================================================
     PORTE 16 — Le sortilège inversé
     ================================================================= */
  var BELIEFS = [
    ['Je n’ai pas le temps de prendre soin de moi.', 'Je peux commencer par cinq minutes. Prendre soin de moi n’a pas besoin d’occuper une journée entière pour compter.'],
    ['Si je dis non, on va m’en vouloir.', 'Certaines personnes seront peut-être surprises. Les relations qui comptent vraiment survivent à un non honnête.'],
    ['Il est trop tard pour changer.', 'Je ne peux pas réécrire le début, mais je peux décider de la suite. Chaque âge a ses premières fois.'],
    ['Je dois tout gérer par moi-même.', 'Demander de l’aide n’est pas un aveu de faiblesse. Je peux confier une seule chose à quelqu’un cette semaine.'],
    ['Je ne mérite pas de recevoir.', 'Recevoir fait partie de l’échange. Je peux accueillir un compliment ou un cadeau sans me justifier.'],
    ['Ce que je ressens n’est pas important.', 'Mes émotions m’apportent des informations précieuses. Je peux les écouter sans les laisser décider de tout.']
  ];
  D[16] = {
    hook: 'Certaines phrases agissent sur nous comme de vieux sortilèges : on les répète sans même s’en rendre compte. Choisis celles qui te parlent et regarde-les se transformer.',
    render: function (stage, api) {
      var done = [];
      stage.innerHTML = G.scene('<div class="spells">' + BELIEFS.map(function (b, i) {
        return '<button type="button" class="spell" data-i="' + i + '"><span class="spell__old">' + b[0] + '</span><span class="spell__new">' + b[1] + '</span><span class="spell__fly" aria-hidden="true">' + G.art.icon(16) + '</span><span class="spell__cta">Inverser le sortilège</span></button>';
      }).join('') + '</div><p class="scene__hint">Les nouvelles formulations ne sont pas des formules magiques : ce sont des pensées plus justes, à essayer comme on essaie un nouveau chemin.</p>', { cls: 'scene--spells' }) + '<div class="d16-res"></div>';
      var out = G.$('.d16-res', stage);
      G.$$('.spell', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('is-done')) return;
          var i = +b.getAttribute('data-i');
          b.classList.add('is-turning');
          G.fx.burstAt(b, { count: 22, radius: 100 });
          setTimeout(function () { b.classList.add('is-done'); b.classList.remove('is-turning'); }, G.motionOK() ? 900 : 0);
          done.push(i);
          if (done.length === 1) {
            G.addBlock(out,
              '<div class="sheet result center"><p class="kicker">Sortilège inversé</p><p>Une phrase transformée, c’est une porte qui s’entrouvre. Relis la nouvelle version à voix haute ce soir. Ça peut sembler étrange au début : c’est normal, tu l’as dite beaucoup moins souvent que l’ancienne.</p>' +
              '<div class="row row--center">' + G.keepButton('Conserver mes formules inversées') + '</div></div>' +
              G.offer('alchimie', 'Certaines croyances sont plus tenaces qu’un sortilège de grimoire. Pour accompagner en profondeur ce qui demande à se transformer, je propose l’Alchimie Cellulaire.', { icon: 16 }), '', false);
            api.bindKeep(out, function () { return { id: 'd16-sortileges', kind: 'sortilege', title: 'Mes sortilèges inversés', text: done.map(function (k) { return 'Avant : ' + BELIEFS[k][0] + '\nMaintenant : ' + BELIEFS[k][1]; }).join('\n\n'), short: BELIEFS[done[0]][1] }; });
            setTimeout(function () { api.award(); }, G.motionOK() ? 1100 : 0);
          } else {
            var kb = G.$('[data-keep]', out);
            if (kb) { kb.textContent = 'Conserver mes formules inversées (' + done.length + ')'; kb.classList.remove('is-done'); }
          }
        });
      });
    }
  };
})();
