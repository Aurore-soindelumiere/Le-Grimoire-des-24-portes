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
      stage.innerHTML =
        '<div class="parch">' +
        '<div class="parch__roll parch__roll--top" aria-hidden="true"></div>' +
        '<div class="parch__sheet">' +
        '<label class="kicker" for="d9t">Ce que je laisse partir</label>' +
        '<textarea class="field field--script parch__ta" id="d9t" rows="6" maxlength="500" autocomplete="off" spellcheck="false" placeholder="Je ne veux plus emporter…"></textarea>' +
        '<div class="parch__dust" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="parch__roll parch__roll--bottom" aria-hidden="true"></div>' +
        '</div>' +
        '<p class="small muted center">Ce que tu écris ici n’est jamais enregistré : ni sur cet appareil, ni ailleurs. Quand tu cliqueras, tout disparaîtra pour de bon.</p>' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-go>Laisser partir</button></div>' +
        '<div class="d9-res"></div>';
      var ta = G.$('#d9t', stage), dust = G.$('.parch__dust', stage), res = G.$('.d9-res', stage);
      G.$('[data-go]', stage).addEventListener('click', function () {
        var v = ta.value.trim();
        if (!v) { G.toast('Écris d’abord quelques mots, même un seul.'); ta.focus(); return; }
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
      r: 'Glisse un petit sachet de lavande séchée près de ton oreiller ou dans ton tiroir à linge. Le soir, en le sentant, nomme une chose de ta journée que tu choisis de déposer avant de dormir. (Si tu as des chats ou des allergies, garde-la hors de leur portée et écoute ton nez.)',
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
  D[10] = {
    hook: 'Pas besoin d’un chaudron : ta cuisine est déjà un cabinet de curiosités. Touche chaque ingrédient pour découvrir sa symbolique et un petit rituel tout simple.',
    render: function (stage, api) {
      var seen = {};
      stage.innerHTML = '<div class="sheet sheet--shelf"><div class="ings">' + ING.map(function (g, i) {
        return '<button type="button" class="ing" data-i="' + i + '"><span class="ing__jar"><svg viewBox="0 0 64 64" aria-hidden="true">' + (g.art || G.art.iconInner(10)) + '</svg></span><b>' + g.n.replace(/^(La |Le |L’)/, '') + '</b></button>';
      }).join('') + '</div><p class="small center muted">Découverts : <b class="d10-c">0</b> / 6</p></div><div class="d10-res"></div><div class="d10-end"></div>';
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
          G.addBlock(res, '<div class="sheet result ingcard"><div class="ingcard__art"><svg viewBox="0 0 64 64" aria-hidden="true">' + (g.art || G.art.iconInner(10)) + '</svg></div><div><p class="kicker">Symbolique traditionnelle</p><h2>' + g.n + '</h2><p>' + g.s + '</p><h3>Petit rituel symbolique</h3><p>' + g.r + '</p></div></div>');
          if (c === 3 && !end.innerHTML) {
            var launched = G.foyerLaunched();
            var o = G.C.offers.foyer;
            end.innerHTML = '';
            G.addBlock(end,
              '<div class="sheet sheet--quiet"><p class="small">Ces correspondances viennent des traditions populaires et du folklore. Elles sont symboliques : elles ne remplacent aucun conseil médical, et rien ici n’est à ingérer en dehors d’un usage culinaire habituel.</p></div>' +
              G.offer('foyer', 'Ces petites magies de cuisine, c’est tout l’esprit d’un projet qui me tient à cœur : <b>' + esc(o.name) + '</b>, ' + (launched ? 'qui vient d’ouvrir ses pages.' : 'qui ouvrira ses pages le ' + G.fmtDate(G.time.parseLocal(o.launchDate)) + '. Garde l’œil ouvert…'), { icon: 12, kicker: launched ? 'Nouveau' : 'Bientôt' }), '', true);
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
        zone.innerHTML =
          '<div class="envelope-letter is-out">' +
          '<div class="el__env" aria-hidden="true"><svg viewBox="0 0 320 200"><rect x="4" y="30" width="312" height="166" rx="6" fill="#e9dcc4" stroke="#A87443" stroke-width="1.5"/><path class="el__flap" d="M4 32l156 96 156-96" fill="#efe2cc" stroke="#A87443" stroke-width="1.5"/><path d="M4 196l120-80M316 196l-120-80" stroke="#A87443" stroke-width="1"/></svg></div>' +
          '<div class="el__paper sheet letter-sheet">' +
          '<label class="kicker" for="d11to">À</label>' +
          '<input class="field field--script" id="d11to" maxlength="60" placeholder="Prénom, surnom ou « toi »" value="' + esc(m.to || '') + '">' +
          '<label class="sr-only" for="d11t">Ta lettre</label>' +
          '<textarea class="field field--script field--lines" id="d11t" rows="10" placeholder="Ce que je voudrais te dire…">' + esc(m.body || '') + '</textarea>' +
          '<div class="chips small">' + ['Je repense souvent à…', 'Merci pour…', 'Ce que je ne t’ai jamais dit…', 'Aujourd’hui, je…', 'J’aimerais que tu saches…'].map(function (c) { return '<button type="button" class="chip">' + c + '</button>'; }).join('') + '</div>' +
          '<p class="small muted">Cette lettre ne sera transmise à personne. Elle reste entre toi et toi, sur cet appareil, seulement si tu choisis de la conserver.</p>' +
          '<div class="row"><button class="btn btn--gold" type="button" data-keep2>Conserver</button><button class="btn btn--ghost" type="button" data-dl>Télécharger</button><button class="btn btn--text btn--del" type="button" data-erase>Effacer la lettre</button></div>' +
          '<div class="row"><button class="btn btn--text" type="button" data-close>Glisser la lettre dans l’enveloppe</button></div>' +
          '</div></div><div class="d11-after"></div>';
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
      stage.innerHTML =
        '<div class="lockbook">' +
        '<div class="lockbook__light" aria-hidden="true"></div>' +
        '<div class="lockbook__book" aria-hidden="true">' +
        '<div class="lockbook__pages">' + G.openBook() + '</div>' +
        '<div class="lockbook__cover">' + G.closedBook() + '</div>' +
        '<div class="lockbook__lock"><svg viewBox="0 0 60 80"><path class="shackle" d="M14 36V22a16 16 0 0 1 32 0v14" fill="none" stroke="url(#gg)" stroke-width="7"/><rect x="4" y="34" width="52" height="42" rx="6" fill="url(#gg)" stroke="#7a4f2c" stroke-width="1.5"/><circle cx="30" cy="52" r="5" fill="#22160F"/><path d="M30 55v11" stroke="#22160F" stroke-width="4" stroke-linecap="round"/></svg></div>' +
        '<div class="lockbook__key">' + G.art.icon(1) + '</div>' +
        '</div>' +
        '<button class="btn btn--gold" type="button" data-turn>Tourner la clé dorée</button>' +
        '</div><div class="d12-res"></div>';
      var lb = G.$('.lockbook', stage), res = G.$('.d12-res', stage);
      G.$('[data-turn]', stage).addEventListener('click', function (e) {
        e.target.disabled = true;
        lb.classList.add('is-key');
        setTimeout(function () { lb.classList.add('is-unlock'); }, G.motionOK() ? 900 : 0);
        setTimeout(function () { lb.classList.add('is-open'); G.fx.burstAt(G.$('.lockbook__book', stage), { count: 50, radius: 200, lift: 90 }); }, G.motionOK() ? 1700 : 0);
        setTimeout(function () {
          e.target.remove();
          var launched = G.foyerLaunched(), o = G.C.offers.foyer;
          G.addBlock(res, '<div class="sheet">' +
            '<p class="center">' + G.hi() + 'le secret que je gardais depuis des semaines, le voici.</p>' +
            (launched ? G.foyerPresentation() :
              '<div class="center"><h2>' + esc(o.name) + '</h2><p>Il ouvre officiellement ses pages le ' + G.fmtDate(G.time.parseLocal(o.launchDate)) + '. Encore un tout petit peu de patience…</p><a class="btn btn--gold" href="#/foyer">Voir le compte à rebours</a></div>') +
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
    { n: 'Or de miel', c: '#D9B47E', m: 'la chaleur et la confiance' },
    { n: 'Rose poudré', c: '#d9a6a0', m: 'la douceur envers toi-même' },
    { n: 'Vert sauge', c: '#9aa47c', m: 'l’apaisement et le renouveau' },
    { n: 'Bleu nuit', c: '#5a6a96', m: 'le calme et la profondeur' },
    { n: 'Lavande', c: '#a99bc4', m: 'la sérénité et l’intuition' },
    { n: 'Cuivre', c: '#b8743f', m: 'l’énergie et le courage' }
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
          '<div class="bubble-scene" style="--c:' + c.c + '"><div class="bubble"><span class="bubble__core"></span>' +
          R.map(function (r, i) { return '<span class="bubble__orb" style="--a:' + (i * 120) + 'deg">' + esc(r) + '</span>'; }).join('') +
          '<p class="bubble__txt">' + esc(intent) + '</p></div></div>' +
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
        seg += '<path d="M110 110L' + (110 + 104 * Math.cos(a0)).toFixed(2) + ' ' + (110 + 104 * Math.sin(a0)).toFixed(2) + 'A104 104 0 0 1 ' + (110 + 104 * Math.cos(a1)).toFixed(2) + ' ' + (110 + 104 * Math.sin(a1)).toFixed(2) + 'Z" fill="' + (i % 2 ? '#4A3022' : '#2d1d13') + '" stroke="#D9B47E" stroke-width=".8"/>';
        var L = DEFIS[i].l;
        lab += '<g transform="rotate(' + (i * 45 + 22.5) + ' 110 110)"><text x="110" text-anchor="middle" class="wheel__t">' +
          L.map(function (s, k) { return '<tspan x="110" y="' + (44 + k * 10 - (L.length - 1) * 5) + '">' + s + '</tspan>'; }).join('') + '</text>' + G.star4(110, 84, 3.4, '#D9B47E') + '</g>';
      }
      stage.innerHTML =
        '<div class="wheel-scene">' +
        '<div class="wheel__pointer" aria-hidden="true"><svg viewBox="0 0 30 40"><path d="M15 38L3 8a12 12 0 1 1 24 0Z" fill="url(#gg)" stroke="#7a4f2c"/><circle cx="15" cy="12" r="4" fill="#22160F"/></svg></div>' +
        '<div class="wheel"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="109" fill="#22160F" stroke="url(#gg)" stroke-width="3"/>' + seg + lab +
        '<circle cx="110" cy="110" r="20" fill="url(#gg)" stroke="#7a4f2c"/>' + G.star4(110, 110, 10, '#4A3022') + '</svg></div>' +
        '<button class="btn btn--gold" type="button" data-spin>Lancer la roue</button>' +
        '</div><div class="d14-res"></div>';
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
    { n: 'Poussière d’étoile', c: '#E6C79A', noun: 'Élixir', adj: 'étoilé', compl: 'des rêves tenaces', s: 'La poussière d’étoile t’invite à rêver plus grand, sans t’excuser de le faire.' },
    { n: 'Pétale de rose', c: '#d9a6a0', noun: 'Philtre', adj: 'tendre', compl: 'du cœur apaisé', s: 'Le pétale de rose te rappelle de te traiter avec la même douceur que tes amis les plus chers.' },
    { n: 'Larme de lune', c: '#b9c2d9', noun: 'Nectar', adj: 'lunaire', compl: 'des nuits claires', s: 'La larme de lune aiguise ton écoute intérieure, surtout dans le calme du soir.' },
    { n: 'Miel doré', c: '#e0a84a', noun: 'Baume', adj: 'doré', compl: 'du réconfort', s: 'Le miel doré apporte la douceur dont tu as besoin les jours gris.' },
    { n: 'Feuille de sauge', c: '#9aa47c', noun: 'Breuvage', adj: 'limpide', compl: 'des idées claires', s: 'La feuille de sauge fait le ménage dans les pensées qui encombrent.' },
    { n: 'Braise de cheminée', c: '#c0562f', noun: 'Tonique', adj: 'ardent', compl: 'des premiers pas', s: 'La braise de cheminée ravive ton élan et ton audace.' },
    { n: 'Brume du matin', c: '#cfc8bf', noun: 'Sirop', adj: 'brumeux', compl: 'du grand repos', s: 'La brume du matin t’autorise à ralentir et à ne pas tout savoir tout de suite.' },
    { n: 'Éclat de quartz', c: '#efe9f2', noun: 'Onguent', adj: 'cristallin', compl: 'des racines profondes', s: 'L’éclat de quartz t’aide à garder les pieds bien posés sur terre.' }
  ];
  function jar(c, i) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 14h24v6c6 3 8 8 8 14v18a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V34c0-6 2-11 8-14Z" fill="#FBF6EE" fill-opacity=".35" stroke="#A87443" stroke-width="1.3"/><path d="M13 36h38v16a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5Z" fill="' + c + '"/><rect x="18" y="7" width="28" height="8" rx="2" fill="#4A3022" stroke="url(#gg)"/>' + (i % 2 ? G.star4(32, 46, 5, '#FBF6EE') : '<circle cx="26" cy="44" r="2" fill="#fff" fill-opacity=".6"/><circle cx="36" cy="48" r="1.4" fill="#fff" fill-opacity=".6"/>') + '</svg>';
  }
  function mix(cs) {
    var r = 0, g = 0, b = 0;
    cs.forEach(function (h) { r += parseInt(h.substr(1, 2), 16); g += parseInt(h.substr(3, 2), 16); b += parseInt(h.substr(5, 2), 16); });
    var n = cs.length || 1;
    return '#' + [r, g, b].map(function (v) { return Math.round(v / n).toString(16).padStart(2, '0'); }).join('');
  }
  function flaskSVG(c, standalone) {
    return '<svg ' + (standalone ? 'xmlns="http://www.w3.org/2000/svg" width="380" height="380" ' : '') + 'viewBox="0 0 64 64" aria-hidden="true">' + (standalone ? G.art.DEFS : '') +
      '<path d="M27 7h10v4h-1v11c9 3 15 11 15 20a19 19 0 0 1-38 0c0-9 6-17 15-20V11h-1Z" fill="#FBF6EE" fill-opacity=".4" stroke="#A87443" stroke-width="1.4"/>' +
      '<path class="flask__liq" d="M14.6 39a17.4 17.4 0 0 0 34.8 2c-6-3-12 3-18 0s-11-4-16.8-2Z" fill="' + c + '"/>' +
      '<rect x="25.5" y="2" width="13" height="7" rx="2" fill="#4A3022" stroke="url(#gg)"/><path d="M20 38c0-5 3-9 7-11" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      G.star4(38, 47, 3, '#FBF6EE') + '</svg>';
  }
  D[15] = {
    hook: 'Bienvenue dans l’atelier. Choisis trois ingrédients sur l’étagère et dépose-les dans la fiole. Ta potion sera unique… et strictement imbuvable.',
    render: function (stage, api) {
      var sel = [];
      stage.innerHTML =
        '<div class="sheet sheet--shelf potion">' +
        '<div class="potion__shelf">' + POT.map(function (p, i) { return '<button type="button" class="pjar" data-i="' + i + '"><span>' + jar(p.c, i) + '</span><b>' + p.n + '</b></button>'; }).join('') + '</div>' +
        '<div class="potion__flask"><div class="flask">' + flaskSVG('transparent') + '<div class="flask__bubbles" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>' +
        '<p class="small center"><b class="d15-c">0</b> / 3 ingrédients</p>' +
        '<div class="row row--center"><button class="btn btn--text" type="button" data-empty>Vider</button><button class="btn btn--gold" type="button" data-brew disabled>Préparer ma potion</button></div></div>' +
        '</div><div class="d15-res"></div>';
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
            '<div class="sheet result center"><div class="flask-big">' + flaskSVG(color) + '</div>' +
            '<p class="kicker">Ta potion personnalisée</p><h2>' + name + '</h2><p>' + msg + '</p><p class="q"><span>Mode d’emploi</span>' + use.replace('Mode d’emploi : ', '') + '</p>' +
            '<p class="small muted">Aucune préparation à ingérer : cette potion se savoure uniquement par l’imagination.</p>' +
            '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Télécharger l’étiquette</button>' + G.keepButton() + '</div></div>' +
            G.offer('foyer', 'Tu aimes jouer à l’apprentie sorcière dans ta cuisine ? Alors ' + esc(G.C.offers.foyer.name) + ' devrait te plaire.', { icon: 12 }));
          G.$('[data-png]', blk).addEventListener('click', function () {
            G.cards.open({ iconSvg: flaskSVG(color, true), iconSize: 300, kicker: 'L’atelier des potions', title: name, body: msg, closing: 'À savourer uniquement par l’imagination.' }, 'grimoire-ma-potion');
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
      stage.innerHTML = '<div class="spells">' + BELIEFS.map(function (b, i) {
        return '<button type="button" class="spell" data-i="' + i + '"><span class="spell__old">' + b[0] + '</span><span class="spell__new">' + b[1] + '</span><span class="spell__fly" aria-hidden="true">' + G.art.icon(16) + '</span><span class="spell__cta">Inverser le sortilège</span></button>';
      }).join('') + '</div><p class="small muted center">Les nouvelles formulations ne sont pas des formules magiques : ce sont des pensées plus justes, à essayer comme on essaie un nouveau chemin.</p><div class="d16-res"></div>';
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
