/* =====================================================================
   PORTES 1 à 8
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G, esc = G.esc, D = G.days;

  /* Ajoute un bloc qui apparaît en douceur, puis le fait défiler à l'écran */
  G.addBlock = function (parent, html, cls, noScroll) {
    var d = document.createElement('div');
    d.className = 'reveal ' + (cls || '');
    d.innerHTML = html;
    parent.appendChild(d);
    if (!noScroll) setTimeout(function () { d.scrollIntoView({ behavior: G.motionOK() ? 'smooth' : 'auto', block: 'start' }); }, 80);
    return d;
  };

  /* =================================================================
     PORTE 1 — La clé de ton mois
     ================================================================= */
  var KEYS = [
    {
      name: 'Oser', tag: 'la clé de cuivre',
      intention: 'Ce mois-ci, j’ose un petit pas de plus vers ce qui me fait envie.',
      message: 'Décembre a la réputation d’être le mois où l’on boucle, où l’on range, où l’on attend janvier pour changer quoi que ce soit. Et si tu n’attendais pas ? Le courage n’a rien de spectaculaire, la plupart du temps : c’est envoyer le message, poser la question, lever la main. Trente secondes d’audace, et la suite se débrouille souvent toute seule.',
      defi: 'D’ici dimanche, fais une chose que tu repousses depuis plus d’un mois. Une seule. Puis note ce que tu ressens juste après : c’est souvent beaucoup plus léger que prévu.'
    },
    {
      name: 'Ralentir', tag: 'la clé de lune',
      intention: 'Ce mois-ci, je choisis la douceur plutôt que la course.',
      message: 'Les cadeaux, les repas, les projets à boucler avant les fêtes : décembre accélère tout, alors que la nature, elle, ralentit et se met en veille. Ralentir n’a rien d’un abandon. C’est remettre un peu d’espace entre toi et tout ce qui te presse, pour réentendre ce qui compte.',
      defi: 'Chaque soir de cette semaine, offre-toi dix minutes sans écran et sans rien à produire. Une tisane, une fenêtre, ta respiration. C’est tout, et c’est déjà beaucoup.'
    },
    {
      name: 'Se retrouver', tag: 'la clé d’or',
      intention: 'Ce mois-ci, je me remets au centre de ma propre histoire.',
      message: 'À force de penser aux autres, aux listes et aux attentes, on finit parfois par s’oublier un peu. Se retrouver, c’est se reposer les questions simples : qu’est-ce que j’aime ? Qu’est-ce qui me ressemble ? De quoi ai-je envie, moi ? Sans culpabilité, et sans avoir besoin de tout savoir d’un coup.',
      defi: 'Écris trois choses que tu adorais faire enfant et que tu ne fais plus. Choisis-en une et offre-la-toi avant le 24 décembre, même en version miniature.'
    }
  ];
  function keySVG(i) {
    var bow = [
      '<circle cx="30" cy="30" r="20" fill="none" stroke="url(#gg)" stroke-width="6"/><circle cx="30" cy="30" r="13" fill="none" stroke="#A87443" stroke-width="1"/>' + G.star4(30, 30, 10, 'url(#gg)'),
      '<circle cx="30" cy="30" r="20" fill="none" stroke="url(#gg)" stroke-width="6"/><path d="M34 16a14 14 0 1 0 0 28 11 11 0 0 1 0-28Z" fill="url(#gg)"/>',
      '<path d="M30 50C14 38 8 30 8 22a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 8-6 16-22 28Z" fill="none" stroke="url(#gg)" stroke-width="5.5" stroke-linejoin="round"/>' + G.star4(30, 28, 7, 'url(#gg)')
    ][i];
    var teeth = [
      '<path d="M33 128h12v6h-12zM33 140h8v6h-8z"/>',
      '<path d="M33 126h9v5h-9zM33 134h13v5h-13zM33 142h7v5h-7z"/>',
      '<path d="M33 130h14v4h-14zM33 138h10v8h-10z"/>'
    ][i];
    return '<svg viewBox="0 0 60 160" aria-hidden="true">' + bow +
      '<g fill="url(#gg)" stroke="#7a4f2c" stroke-width=".8"><rect x="22" y="52" width="16" height="6" rx="2"/><rect x="26.5" y="56" width="7" height="94" rx="2"/><rect x="23" y="70" width="14" height="4" rx="1.5"/>' + teeth + '</g></svg>';
  }

  D[1] = {
    hook: 'Trois clés reposent sur le velours. Chacune ouvre une façon différente de traverser ce mois de décembre. Laquelle t’appelle ?',
    render: function (stage, api) {
      stage.innerHTML =
        '<div class="sheet sheet--velvet">' +
        '<div class="keys">' + KEYS.map(function (k, i) {
          return '<button type="button" class="keybtn" data-k="' + i + '"><span class="keybtn__svg">' + keySVG(i) + '</span><span class="keybtn__name">' + k.name + '</span><span class="keybtn__tag">' + k.tag + '</span></button>';
        }).join('') + '</div>' +
        '<p class="small center muted-light">Fie-toi à ton premier élan. Tu pourras découvrir les autres clés ensuite.</p>' +
        '</div><div class="d1-res"></div>';
      var res = G.$('.d1-res', stage);
      G.$$('.keybtn', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-k'), k = KEYS[i];
          G.$$('.keybtn', stage).forEach(function (x) { x.classList.remove('is-chosen'); });
          b.classList.add('is-chosen', 'is-turning');
          setTimeout(function () { b.classList.remove('is-turning'); }, 1000);
          G.fx.burstAt(b, { count: 18, radius: 80 });
          setTimeout(function () {
            res.innerHTML = '';
            var blk = G.addBlock(res,
              '<div class="sheet result">' +
              '<p class="kicker">Ta clé : ' + k.name + '</p>' +
              '<h2>Ton intention</h2><blockquote class="intent">« ' + k.intention + ' »</blockquote>' +
              '<h3>Le message de la clé</h3><p>' + k.message + '</p>' +
              '<h3>Ton défi</h3><p class="defi">' + k.defi + '</p>' +
              '<div class="row">' + G.keepButton('Garder cette clé dans mes pages secrètes') + '</div>' +
              '</div>');
            api.bindKeep(blk, function () {
              return { id: 'd1-cle', kind: 'cle', title: 'Ma clé de décembre : ' + k.name, text: 'Intention : ' + k.intention + '\n\nDéfi : ' + k.defi, short: k.intention };
            });
            api.award();
          }, G.motionOK() ? 900 : 0);
        });
      });
    }
  };

  /* =================================================================
     PORTE 2 — Ton intuition a-t-elle quelque chose à te dire ?
     ================================================================= */
  function vial(color) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M27 7h10v4h-1v11c9 3 15 11 15 20a19 19 0 0 1-38 0c0-9 6-17 15-20V11h-1Z" fill="#FBF6EE" fill-opacity=".5" stroke="#A87443" stroke-width="1.4"/><path d="M14.6 41a17.4 17.4 0 0 0 34.8 1c-6-3-12 3-18 0s-11-3-16.8-1Z" fill="' + color + '"/><rect x="25.5" y="2" width="13" height="7" rx="2" fill="#4A3022"/></svg>';
  }
  function cardBack(label) {
    return '<svg viewBox="0 0 64 90" aria-hidden="true"><rect x="2" y="2" width="60" height="86" rx="5" fill="#4A3022" stroke="url(#gg)" stroke-width="2"/><rect x="8" y="8" width="48" height="74" rx="3" fill="none" stroke="#D9B47E" stroke-opacity=".6"/><text x="32" y="52" text-anchor="middle" class="svgtxt">' + label + '</text></svg>';
  }
  function smallDoor(i) {
    var w = ['#4A3022', '#5b3a25', '#3a2519', '#6b4429'][i];
    return '<svg viewBox="0 0 64 90" aria-hidden="true"><path d="M4 88V30a28 28 0 0 1 56 0v58Z" fill="' + w + '" stroke="url(#gg)" stroke-width="2"/><path d="M12 88V32a20 20 0 0 1 40 0v56" fill="none" stroke="#D9B47E" stroke-opacity=".5"/><circle cx="48" cy="58" r="2.4" fill="url(#gg)"/></svg>';
  }
  var ROUNDS = [
    { q: 'Une fiole renferme la couleur cachée. Laquelle ?', mode: 'guess', items: [
      { label: 'Or', art: vial('#D9B47E') }, { label: 'Grenat', art: vial('#7a2e24') }, { label: 'Sauge', art: vial('#8c9470') }, { label: 'Bleu nuit', art: vial('#2c3550') }] },
    { q: 'Sous le sceau dort un symbole. Lequel ?', mode: 'guess', items: [
      { label: 'La lune', art: G.art.icon(19) }, { label: 'L’étoile', art: G.art.icon(11) }, { label: 'Le soleil', art: G.art.icon(21) }, { label: 'La clé', art: G.art.icon(1) }] },
    { q: 'Un objet a été glissé dans le coffret. Lequel ?', mode: 'guess', items: [
      { label: 'La bougie', art: G.art.icon(5) }, { label: 'La plume', art: G.art.icon(6) }, { label: 'Le cristal', art: G.art.icon(2) }, { label: 'La fiole', art: G.art.icon(15) }] },
    { q: 'L’une de ces cartes cache l’étoile. Laquelle ?', mode: 'find', items: [
      { label: 'Carte I', art: cardBack('I') }, { label: 'Carte II', art: cardBack('II') }, { label: 'Carte III', art: cardBack('III') }, { label: 'Carte IV', art: cardBack('IV') }] },
    { q: 'Derrière quelle porte brille la lumière ?', mode: 'find', items: [
      { label: 'Porte 1', art: smallDoor(0) }, { label: 'Porte 2', art: smallDoor(1) }, { label: 'Porte 3', art: smallDoor(2) }, { label: 'Porte 4', art: smallDoor(3) }] }
  ];
  var D2RES = [
    { t: 'L’intuition en hibernation', p: 'Zéro sur cinq. Et pourtant, c’est un résultat tout à fait honorable : avec une chance sur quatre à chaque manche, le hasard te donnait presque une chance sur quatre d’en arriver là. Ton intuition ne boude pas, elle a simplement décidé que ce jeu n’était pas à la hauteur de son talent.' },
    { t: 'L’étincelle discrète', p: 'Une bonne réponse sur cinq, c’est exactement ce que le hasard prévoit en moyenne. Autrement dit : tu es parfaitement dans la norme, et ton étincelle garde ses vrais tours pour des situations plus importantes qu’une fiole imaginaire.' },
    { t: 'Le flair qui se réveille', p: 'Deux sur cinq : un peu au-dessus de ce que le hasard prévoit en moyenne. Rien de surnaturel, mais de quoi te donner envie de prêter un peu plus attention à tes premières impressions cette semaine.' },
    { t: 'Le radar en marche', p: 'Trois sur cinq ! Le hasard t’a fait un joli clin d’œil (moins d’une chance sur dix). Profite de cet élan pour observer, dans la vraie vie, ces moments où tu « savais » avant de savoir.' },
    { t: 'La boule de cristal ambulante', p: 'Quatre sur cinq ou plus : un tirage rare, qui arrive à peu près une fois sur soixante. Savoure ! Mais ne démissionne pas demain matin pour ouvrir un cabinet de voyance sur la foi d’une fiole virtuelle.' }
  ];
  D[2] = {
    hook: 'Cinq manches, cinq mystères. Respire, laisse ton regard choisir… et amuse-toi surtout.',
    render: function (stage, api) {
      var round = 0, score = 0;
      stage.innerHTML = '<div class="sheet game">' +
        '<div class="game__top"><span class="kicker">Manche <b class="g-r">1</b> / 5</span><span class="pips">' + ROUNDS.map(function () { return '<i></i>'; }).join('') + '</span></div>' +
        '<div class="game__body"></div></div>';
      var body = G.$('.game__body', stage);
      var pips = G.$$('.pips i', stage);
      function play() {
        var R = ROUNDS[round];
        var hidden = Math.floor(Math.random() * 4); // tiré AVANT ton choix
        G.$('.g-r', stage).textContent = round + 1;
        body.innerHTML =
          '<p class="game__q">' + R.q + '</p>' +
          (R.mode === 'guess' ? '<div class="mystery" aria-hidden="true"><span class="mystery__seal">?</span><span class="mystery__ans"></span></div>' : '') +
          '<div class="guesses guesses--' + R.mode + '">' + R.items.map(function (it, i) {
            return '<button type="button" class="guess" data-i="' + i + '"><span class="guess__art">' + it.art + '</span>' +
              (R.mode === 'find' ? '<span class="guess__back"></span>' : '') +
              '<span class="guess__label">' + it.label + '</span></button>';
          }).join('') + '</div>' +
          '<p class="game__fb" aria-live="polite"></p>';
        var locked = false;
        G.$$('.guess', body).forEach(function (b) {
          b.addEventListener('click', function () {
            if (locked) return; locked = true;
            var i = +b.getAttribute('data-i');
            var hit = i === hidden;
            if (hit) score++;
            b.classList.add('is-picked');
            G.$$('.guess', body).forEach(function (x, j) { x.disabled = true; if (j === hidden) x.classList.add('is-answer'); });
            if (R.mode === 'guess') {
              var m = G.$('.mystery', body);
              G.$('.mystery__ans', m).innerHTML = R.items[hidden].art;
              m.classList.add('is-open');
            } else {
              G.$$('.guess', body).forEach(function (x, j) {
                G.$('.guess__back', x).innerHTML = j === hidden ? G.art.icon(R.q.indexOf('lumière') > -1 ? 21 : 11) : '<span class="guess__empty">vide</span>';
                x.classList.add('is-flipped');
              });
            }
            pips[round].className = hit ? 'hit' : 'miss';
            if (hit) G.fx.burstAt(b, { count: 18, radius: 80 });
            G.$('.game__fb', body).innerHTML = (hit ? G.pick(['Bien vu !', 'Dans le mille.', 'Joli coup.', 'Exactement.']) : G.pick(['Pas cette fois.', 'Le hasard en a décidé autrement.', 'Raté, mais joli choix.', 'Presque… ou pas du tout.'])) +
              ' <span class="muted">C’était : ' + R.items[hidden].label.toLowerCase() + '.</span>' +
              '<br><button type="button" class="btn btn--gold g-next">' + (round < 4 ? 'Manche suivante' : 'Voir mon résultat') + '</button>';
            G.$('.g-next', body).addEventListener('click', function () {
              round++;
              if (round < 5) play(); else finish();
            });
          });
        });
      }
      function finish() {
        var r = D2RES[Math.min(score, 4)];
        body.innerHTML =
          '<div class="result center">' +
          '<div class="big-ico">' + G.art.icon(2) + '</div>' +
          '<p class="kicker">' + score + ' bonne' + (score > 1 ? 's' : '') + ' réponse' + (score > 1 ? 's' : '') + ' sur 5</p>' +
          '<h2>' + r.t + '</h2><p>' + r.p + '</p>' +
          '<div class="note"><p><b>À savoir :</b> ce jeu repose entièrement sur le hasard (une chance sur quatre à chaque manche). Il ne permet pas de mesurer des capacités médiumniques, ni chez toi ni chez personne.</p>' +
          '<p>Ce qui est intéressant, ce n’est pas le score, c’est la façon dont tu as choisi. As-tu suivi ta première impulsion ? Hésité ? Changé d’avis au dernier moment ? L’intuition se découvre surtout dans la vie de tous les jours : remarque tes petites impressions, puis vérifie-les après coup, tranquillement.</p></div>' +
          '<div class="row row--center"><button class="btn btn--ghost" type="button" data-again>Rejouer</button>' + G.keepButton() + '</div>' +
          '</div>';
        G.$('[data-again]', body).addEventListener('click', function () { round = 0; score = 0; pips.forEach(function (p) { p.className = ''; }); play(); });
        api.bindKeep(body, function () { return { id: 'd2-intuition', kind: 'jeu', title: 'Mon jeu d’intuition : ' + r.t, text: score + ' bonne(s) réponse(s) sur 5.\n\n' + r.p, short: '' }; });
        api.award();
      }
      play();
    }
  };

  /* =================================================================
     PORTE 3 — Le message que tu avais besoin de lire
     ================================================================= */
  var CARDS3 = [
    { t: 'La confiance', ico: 3, m: 'Tu n’as pas besoin de connaître tout le chemin pour faire le prochain pas. Regarde un instant tout ce que tu as déjà traversé sans mode d’emploi : tu sais faire bien plus de choses que tu ne le crois.', q: 'Sur quoi pourrais-tu te faire confiance cette semaine, juste un peu plus que d’habitude ?' },
    { t: 'La liberté', ico: 16, m: 'Tu as le droit de changer d’avis, de dire non, de décevoir un peu pour te respecter beaucoup. La liberté commence souvent par une phrase toute simple, prononcée sans t’excuser : « Je n’en ai pas envie. »', q: 'Quelle obligation pourrais-tu alléger, ou même laisser tomber, ce mois-ci ?' },
    { t: 'Le renouveau', ico: 21, m: 'Ce qui se termine fait de la place. Même en plein hiver, sous la terre gelée, quelque chose prépare déjà le printemps. Tu n’as pas à tout réinventer : un seul geste nouveau suffit à changer la couleur d’une journée.', q: 'Quelle petite chose aimerais-tu faire autrement dès demain ?' }
  ];
  D[3] = {
    hook: 'Trois cartes attendent, face cachée. Prends le temps de respirer, puis choisis celle qui attire ton regard.',
    render: function (stage, api) {
      var order = G.shuffle([0, 1, 2]);
      stage.innerHTML = '<div class="sheet sheet--velvet"><div class="flipcards">' + order.map(function (ci, pos) {
        var c = CARDS3[ci];
        return '<button type="button" class="flip" data-c="' + ci + '" aria-label="Retourner la carte ' + (pos + 1) + '">' +
          '<span class="flip__in">' +
          '<span class="flip__back"><svg viewBox="0 0 120 180" aria-hidden="true"><rect x="3" y="3" width="114" height="174" rx="8" fill="#3a2519" stroke="url(#gg)" stroke-width="2.4"/><rect x="11" y="11" width="98" height="158" rx="5" fill="none" stroke="#D9B47E" stroke-opacity=".6"/><circle cx="60" cy="90" r="30" fill="none" stroke="#D9B47E" stroke-opacity=".7"/><path d="M68 66a26 26 0 1 0 0 48 21 21 0 0 1 0-48Z" fill="url(#gg)"/>' + G.star4(60, 30, 7, '#D9B47E') + G.star4(60, 150, 7, '#D9B47E') + '</svg></span>' +
          '<span class="flip__front"><span class="flip__ico">' + G.art.icon(c.ico) + '</span><span class="flip__t">' + c.t + '</span></span>' +
          '</span></button>';
      }).join('') + '</div><p class="small center muted-light">Les cartes sont mélangées au hasard à chaque visite. Prends ce qui te parle, laisse le reste.</p></div>' +
        '<div class="d3-res"></div>';
      var res = G.$('.d3-res', stage);
      G.$$('.flip', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('is-flipped')) return;
          b.classList.add('is-flipped');
          var c = CARDS3[+b.getAttribute('data-c')];
          var first = !G.$('.result', res);
          setTimeout(function () {
            var blk = G.addBlock(res,
              '<div class="sheet result">' +
              '<p class="kicker">' + (first ? 'Ta carte' : 'Une autre carte') + '</p><h2>' + c.t + '</h2>' +
              '<p class="msg">' + c.m + '</p>' +
              '<p class="q"><span>Ta question</span>' + c.q + '</p>' +
              '<div class="row"><button class="btn btn--gold" type="button" data-png>Télécharger ma carte</button>' + G.keepButton() + '</div>' +
              '<p class="small muted">Ce message est tiré au hasard parmi trois. Ce n’est pas un message canalisé pour toi, mais une invitation à réfléchir.</p>' +
              '</div>');
            G.$('[data-png]', blk).addEventListener('click', function () {
              G.cards.open({ icon: c.ico, kicker: 'Le message que tu avais besoin de lire', title: c.t, body: c.m, closing: c.q }, 'grimoire-carte-' + c.t.replace(/\W+/g, '-').toLowerCase());
            });
            api.bindKeep(blk, function () { return { id: 'd3-carte-' + c.ico, kind: 'carte', title: 'Ma carte : ' + c.t, text: c.m + '\n\nMa question : ' + c.q, short: c.t }; });
            if (first) api.award();
          }, G.motionOK() ? 750 : 0);
        });
      });
    }
  };

  /* =================================================================
     PORTE 4 — Et si ton âme était un territoire à explorer ?
     ================================================================= */
  var TERR = [
    { n: 'Racines', d: 'Ce qui te tient debout', q: 'Quelle valeur héritée de ta famille gardes-tu précieusement… et laquelle aimerais-tu enfin reposer ?', p: 'M16 4v12M16 16c-4 2-8 6-9 12M16 16c4 2 8 6 9 12M16 18c-1 4-1 8 0 11M10 22c-2 0-4 1-5 3M22 22c2 0 4 1 5 3' },
    { n: 'Traces', d: 'Ce que le passé a laissé', q: 'Quel souvenir revient souvent te rendre visite ces temps-ci, et qu’est-ce qu’il vient te rappeler ?', p: 'M9 6c3 0 4 3 4 6s-2 5-4 5-3-2-3-5 0-6 3-6ZM20 15c3 0 4 3 4 6s-2 5-4 5-3-2-3-5 0-6 3-6ZM8 20h4M19 29h4' },
    { n: 'Flux', d: 'Ce qui circule en toi', q: 'Dans quel domaine de ta vie as-tu l’impression que tout coule tout seul, et où est-ce que ça coince ?', p: 'M3 11c4-4 7 4 11 0s7 4 11 0 5-2 5-2M3 17c4-4 7 4 11 0s7 4 11 0 5-2 5-2M3 23c4-4 7 4 11 0s7 4 11 0 5-2 5-2' },
    { n: 'Portes', d: 'Ce qui demande à s’ouvrir', q: 'Quelle opportunité frappe à ta porte en ce moment, et qu’est-ce qui t’empêche d’ouvrir ?', p: 'M7 29V13a9 9 0 0 1 18 0v16M4 29h24M12 29V15a4 4 0 0 1 8 0v14M18 22h.01' },
    { n: 'Ombres', d: 'Ce que tu caches, même à toi', q: 'Quelle émotion t’autorises-tu le moins, et que se passerait-il si tu lui laissais une toute petite place ?', p: 'M20 5a11 11 0 1 0 7 19A9 9 0 0 1 20 5ZM6 28h20' },
    { n: 'Sources', d: 'Ce qui te ressource', q: 'Quel est le dernier moment où tu as eu l’impression de faire le plein d’énergie ? Que faisais-tu, et avec qui ?', p: 'M16 4C11 11 9 15 9 19a7 7 0 0 0 14 0c0-4-2-8-7-15ZM13 20a3 3 0 0 0 3 3' },
    { n: 'Passages', d: 'Ce que tu traverses', q: 'Quelle transition es-tu en train de vivre, même si personne autour de toi ne la remarque ?', p: 'M3 24c4-10 22-10 26 0M3 24h26M8 24v-4M13 24v-6M19 24v-6M24 24v-4M3 28h26' },
    { n: 'Horizon', d: 'Ce qui t’appelle au loin', q: 'Si tout était possible, à quoi ressemblerait une journée ordinaire de ta vie dans trois ans ?', p: 'M3 21h26M8 21a8 8 0 0 1 16 0M16 6v3M7 10l2 2M25 10l-2 2M6 26h20' },
    { n: 'Échos', d: 'Ce qui résonne autour de toi', q: 'Quel message entends-tu souvent ces derniers temps, dans un livre, une conversation, une chanson ?', p: 'M9 16h.01M13 11a7 7 0 0 1 0 10M17 7a13 13 0 0 1 0 18M21 4a18 18 0 0 1 0 24' }
  ];
  D[4] = {
    hook: 'Voici la carte de neuf territoires intérieurs. Choisis-en trois : ceux qui t’intriguent, t’attirent… ou te font un peu peur.',
    render: function (stage, api) {
      var sel = [];
      stage.innerHTML = '<div class="sheet sheet--map">' +
        '<p class="center kicker">Choisis 3 territoires · <b class="d4-c">0</b>/3</p>' +
        '<div class="terr">' + TERR.map(function (t, i) {
          return '<button type="button" class="terr__t" data-i="' + i + '" aria-pressed="false"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + t.p + '"/></svg><b>' + t.n + '</b><span>' + t.d + '</span></button>';
        }).join('') + '</div>' +
        '<div class="row row--center"><button type="button" class="btn btn--gold" data-go disabled>Explorer mes territoires</button></div>' +
        '</div><div class="d4-res"></div>';
      var go = G.$('[data-go]', stage), res = G.$('.d4-res', stage);
      G.$$('.terr__t', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i');
          var k = sel.indexOf(i);
          if (k > -1) sel.splice(k, 1);
          else { if (sel.length >= 3) { G.toast('Trois territoires maximum : retire-en un pour en choisir un autre.'); return; } sel.push(i); }
          G.$$('.terr__t', stage).forEach(function (x) { var on = sel.indexOf(+x.getAttribute('data-i')) > -1; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
          G.$('.d4-c', stage).textContent = sel.length;
          go.disabled = sel.length !== 3;
        });
      });
      go.addEventListener('click', function () {
        res.innerHTML = '';
        var blk = G.addBlock(res,
          '<div class="sheet result">' +
          '<p class="kicker">Ton exploration</p><h2>Trois questions pour voyager en toi</h2>' +
          '<p>Prends-les une par une, sans te presser. Tu peux écrire tes réponses ici, ou simplement les laisser infuser.</p>' +
          sel.map(function (i, k) {
            var t = TERR[i];
            return '<div class="qblock"><p class="kicker">' + t.n + ' · ' + t.d + '</p><p class="qblock__q">' + t.q + '</p>' +
              '<label class="sr-only" for="d4a' + k + '">Ta réponse</label><textarea class="field" id="d4a' + k + '" rows="3" placeholder="Ta réponse (facultatif)"></textarea></div>';
          }).join('') +
          '<div class="row">' + G.keepButton('Conserver mes réponses') + '</div>' +
          '<p class="small muted">Ce jeu est une invitation à l’introspection : les questions sont les mêmes pour tout le monde. Ce n’est pas une lecture médiumnique personnalisée.</p>' +
          '</div>' +
          G.offer('ameoscope', 'Ici, c’est toi qui tiens la boussole. Si tu as envie d’une lecture réellement personnalisée de ton paysage intérieur, c’est tout le rôle de l’ÂmeOscope.', { icon: 4 }));
        api.bindKeep(blk, function () {
          return {
            id: 'd4-territoires', kind: 'territoires', title: 'Mes territoires : ' + sel.map(function (i) { return TERR[i].n; }).join(', '),
            text: sel.map(function (i, k) { var a = G.$('#d4a' + k, blk).value.trim(); return TERR[i].n + ' — ' + TERR[i].q + '\n' + (a || '(pas de réponse écrite)'); }).join('\n\n'),
            short: 'Explorer : ' + sel.map(function (i) { return TERR[i].n.toLowerCase(); }).join(', ')
          };
        });
        api.award();
      });
    }
  };

  /* =================================================================
     PORTE 5 — La flamme des intentions
     ================================================================= */
  D[5] = {
    hook: 'Une bougie attend, mèche froide. Écris l’intention que tu veux porter jusqu’à la fin de l’année, puis allume-la.',
    render: function (stage, api) {
      var prev = G.pages.get('d5-intention');
      stage.innerHTML =
        '<div class="candle-scene">' +
        '<div class="candle" aria-hidden="true">' +
        '<div class="candle__halo"></div>' +
        '<div class="candle__flame"><i></i></div>' +
        '<svg viewBox="0 0 120 220" class="candle__svg"><defs><linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#e8dcc8"/><stop offset=".45" stop-color="#FBF6EE"/><stop offset="1" stop-color="#d9c7a8"/></linearGradient></defs>' +
        '<path d="M60 40v14" stroke="#22160F" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M34 54h52v120H34Z" fill="url(#wax)"/><path d="M34 54h52v8c-3 0-3 12-7 12s-3-8-7-8-3 16-7 16-3-18-7-18-3 6-7 6-3-6-5-6-3 10-6 10-3-14-6-14Z" fill="#FBF6EE"/>' +
        '<ellipse cx="60" cy="176" rx="50" ry="10" fill="url(#gg)"/><path d="M14 176h92l-10 16H24Z" fill="url(#gg)" stroke="#7a4f2c"/><path d="M24 192h72l-4 8H28Z" fill="#A87443"/>' +
        '</svg>' +
        '<p class="candle__text"></p>' +
        '</div></div>' +
        '<div class="sheet d5-form">' +
        '<label class="kicker" for="d5t">Ton intention</label>' +
        '<textarea class="field field--script" id="d5t" rows="3" maxlength="220" placeholder="Ce mois-ci, je…">' + esc(prev ? prev.text : '') + '</textarea>' +
        '<div class="chips" aria-label="Pour t’aider à commencer">' + ['Je m’autorise à…', 'Je choisis de…', 'J’accueille…', 'Je prends soin de…', 'J’ose enfin…'].map(function (c) { return '<button type="button" class="chip">' + c + '</button>'; }).join('') + '</div>' +
        '<p class="small muted">Formule-la au présent, de façon positive et réaliste. Une seule phrase suffit.</p>' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-light>Allumer la bougie</button></div>' +
        '</div><div class="d5-res"></div>';
      var ta = G.$('#d5t', stage), scene = G.$('.candle-scene', stage);
      G.$$('.chip', stage).forEach(function (c) {
        c.addEventListener('click', function () { ta.value = c.textContent.replace('…', ' '); ta.focus(); });
      });
      G.$('[data-light]', stage).addEventListener('click', function () {
        var v = ta.value.trim();
        if (v.length < 3) { G.toast('Écris d’abord ton intention, même toute petite.'); ta.focus(); return; }
        scene.classList.remove('is-lit'); void scene.offsetWidth;
        scene.classList.add('is-lit');
        G.$('.candle__text', stage).textContent = '« ' + v + ' »';
        scene.scrollIntoView({ behavior: G.motionOK() ? 'smooth' : 'auto', block: 'center' });
        setTimeout(function () { G.fx.burstAt(G.$('.candle__flame', stage), { count: 24, radius: 90, lift: 60 }); }, 300);
        api.save({ id: 'd5-intention', kind: 'intention', title: 'Mon intention de décembre', text: v, short: v }, true);
        var res = G.$('.d5-res', stage);
        res.innerHTML = '';
        G.addBlock(res, '<div class="sheet result center"><p class="kicker">La flamme est allumée</p><p>' + G.hi() + 'ton intention est enregistrée dans tes pages secrètes. Tu pourras la relire, la modifier ou la retrouver sur ta carte finale, à la porte 24.</p>' +
          '<p class="small muted">Petit rituel facultatif : si tu as une vraie bougie chez toi, allume-la ce soir en relisant ta phrase. Et ne la quitte pas des yeux, une flamme se garde comme un secret : de près.</p></div>', '', true);
        setTimeout(function () { api.award(); }, G.motionOK() ? 1800 : 0);
      });
    }
  };

  /* =================================================================
     PORTE 6 — Les mots qui te trouvent (mots cachés)
     ================================================================= */
  var WORDS6 = [
    ['CONFIANCE', 'Confiance', 'Ce mot vient te rappeler que tu as déjà traversé beaucoup de choses sans mode d’emploi. La confiance n’est pas l’absence de doute : c’est avancer avec.'],
    ['INTUITION', 'Intuition', 'Il te souffle d’écouter ces petites impressions que tu balaies d’habitude. Pas pour leur obéir aveuglément : pour les entendre, puis les vérifier.'],
    ['LIBERTE', 'Liberté', 'Il te trouve quand tu te sens à l’étroit. Question du jour : de quoi aurais-tu envie si tu ne devais rien à personne ?'],
    ['AMOUR', 'Amour', 'Pas forcément celui des comédies romantiques : celui que tu te portes. Aujourd’hui, parle-toi comme tu parlerais à quelqu’un que tu aimes.'],
    ['AUDACE', 'Audace', 'Il arrive quand une petite folie frappe à la porte. L’audace, c’est souvent trente secondes de courage, pas une vie entière.'],
    ['ANCRAGE', 'Ancrage', 'Il t’invite à revenir dans ton corps, ici et maintenant. Pieds au sol, trois respirations lentes : c’est déjà de la magie.'],
    ['JOIE', 'Joie', 'Il te rappelle que la joie n’attend pas que tout soit réglé. Elle se glisse dans les interstices : une chanson, un fou rire, un rayon de soleil sur la table.'],
    ['LUMIERE', 'Lumière', 'Il te trouve au mois le plus sombre de l’année, et ce n’est pas un hasard. Où se trouve ta lumière en ce moment, même minuscule ?'],
    ['EQUILIBRE', 'Équilibre', 'Il ne te demande pas de tout réussir en même temps, seulement de remettre un peu de poids du côté de la balance que tu oublies.'],
    ['REPOS', 'Repos', 'Il vient te donner une permission officielle : te reposer n’est pas une récompense à mériter, c’est un besoin.'],
    ['CHANGEMENT', 'Changement', 'Il te trouve quand quelque chose bouge, en toi ou autour de toi. Pas besoin de tout chambouler : un petit pas de côté suffit à changer la vue.'],
    ['CREATION', 'Création', 'Il t’invite à faire quelque chose de tes mains ou de ta tête, juste pour le plaisir. Créer, c’est se rappeler qu’on a le pouvoir de transformer.']
  ];
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function buildGrid(size) {
    for (var attempt = 0; attempt < 200; attempt++) {
      var rnd = seeded(2026 + attempt * 31);
      var g = []; for (var r = 0; r < size; r++) { g.push([]); for (var c = 0; c < size; c++) g[r].push(''); }
      var dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
      var places = {}, ok = true;
      var words = WORDS6.map(function (w) { return w[0]; }).sort(function (a, b) { return b.length - a.length; });
      for (var wi = 0; wi < words.length && ok; wi++) {
        var w = words[wi], placed = false;
        for (var t = 0; t < 400 && !placed; t++) {
          var d = dirs[Math.floor(rnd() * dirs.length)];
          var r0 = Math.floor(rnd() * size), c0 = Math.floor(rnd() * size);
          var r1 = r0 + d[0] * (w.length - 1), c1 = c0 + d[1] * (w.length - 1);
          if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
          var fits = true;
          for (var k = 0; k < w.length; k++) { var ch = g[r0 + d[0] * k][c0 + d[1] * k]; if (ch && ch !== w[k]) { fits = false; break; } }
          if (!fits) continue;
          for (k = 0; k < w.length; k++) g[r0 + d[0] * k][c0 + d[1] * k] = w[k];
          places[w] = [r0, c0, r1, c1]; placed = true;
        }
        if (!placed) ok = false;
      }
      if (!ok) continue;
      var abc = 'AAEEEIIOOUURRSSTTNNLLCDMPBGVFHQJ';
      for (r = 0; r < size; r++) for (c = 0; c < size; c++) if (!g[r][c]) g[r][c] = abc[Math.floor(rnd() * abc.length)];
      return { g: g, places: places };
    }
    return null;
  }
  D[6] = {
    hook: 'Douze mots se cachent dans cette grille, à l’horizontale, à la verticale ou en diagonale. Les trois premiers que tu trouveras te livreront leur signification.',
    render: function (stage, api) {
      var SIZE = 12, B = buildGrid(SIZE);
      var found = [], firstThree = [];
      var cells = '';
      for (var r = 0; r < SIZE; r++) for (var c = 0; c < SIZE; c++) cells += '<span class="ws__c" data-r="' + r + '" data-c="' + c + '">' + B.g[r][c] + '</span>';
      stage.innerHTML =
        '<div class="sheet ws-wrap">' +
        '<div class="ws" style="--n:' + SIZE + '" role="application" aria-label="Grille de mots cachés : touche la première lettre puis la dernière lettre d’un mot">' + cells + '</div>' +
        '<p class="small muted center">Fais glisser ton doigt sur un mot, ou touche sa première lettre puis sa dernière.</p>' +
        '<ul class="ws__list">' + WORDS6.map(function (w) { return '<li data-w="' + w[0] + '">' + w[1] + '</li>'; }).join('') + '</ul>' +
        '<div class="row row--center"><button type="button" class="btn btn--text" data-hint>Un petit coup de pouce</button></div>' +
        '</div><div class="d6-mean"></div>';
      var grid = G.$('.ws', stage), mean = G.$('.d6-mean', stage);
      var start = null, dragging = false, moved = false;
      function cellAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.classList && el.classList.contains('ws__c') ? el : null; }
      function rc(el) { return [+el.getAttribute('data-r'), +el.getAttribute('data-c')]; }
      function line(a, b) {
        var dr = b[0] - a[0], dc = b[1] - a[1];
        if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
        var n = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc), out = [];
        for (var i = 0; i <= n; i++) out.push([a[0] + sr * i, a[1] + sc * i]);
        return out;
      }
      function cellEl(p) { return grid.children[p[0] * SIZE + p[1]]; }
      function clearSel() { G.$$('.is-sel', grid).forEach(function (e) { e.classList.remove('is-sel'); }); }
      function showSel(a, b) { clearSel(); var l = line(a, b) || [a]; l.forEach(function (p) { cellEl(p).classList.add('is-sel'); }); }
      function check(a, b) {
        var l = line(a, b);
        clearSel();
        if (!l || l.length < 3) return;
        var s = l.map(function (p) { return B.g[p[0]][p[1]]; }).join('');
        var rev = s.split('').reverse().join('');
        var hit = WORDS6.filter(function (w) { return (w[0] === s || w[0] === rev) && found.indexOf(w[0]) === -1; })[0];
        if (!hit) { grid.classList.remove('is-miss'); void grid.offsetWidth; grid.classList.add('is-miss'); return; }
        // vérifie que c'est bien l'emplacement du mot (évite les doublons fortuits)
        found.push(hit[0]);
        var color = found.length % 6;
        l.forEach(function (p) { var e = cellEl(p); e.classList.add('is-found', 'f' + color); });
        G.$('[data-w="' + hit[0] + '"]', stage).classList.add('is-found');
        G.fx.burstAt(cellEl(l[Math.floor(l.length / 2)]), { count: 14, radius: 60 });
        if (firstThree.length < 3) {
          firstThree.push(hit);
          G.addBlock(mean, '<div class="sheet mean"><p class="kicker">Mot n° ' + firstThree.length + ' qui t’a trouvé</p><h3>' + hit[1] + '</h3><p>' + hit[2] + '</p></div>', '', firstThree.length < 3);
          if (firstThree.length === 3) {
            var blk = G.addBlock(mean, '<div class="sheet result center"><p>Ces trois mots sont venus à toi en premier. Garde-les quelque part, sur un post-it ou dans tes pages secrètes, et observe s’ils se manifestent dans ta semaine.</p>' +
              '<p class="small muted">Tu peux continuer à chercher les ' + (12 - found.length) + ' autres, pour le plaisir.</p><div class="row row--center">' + G.keepButton() + '</div></div>');
            api.bindKeep(blk, function () { return { id: 'd6-mots', kind: 'mots', title: 'Mes trois mots : ' + firstThree.map(function (w) { return w[1]; }).join(', '), text: firstThree.map(function (w) { return w[1] + ' — ' + w[2]; }).join('\n\n'), short: 'Mes mots : ' + firstThree.map(function (w) { return w[1].toLowerCase(); }).join(', ') }; });
            setTimeout(function () { api.award(); }, 700);
          }
        }
        if (found.length === WORDS6.length) {
          G.addBlock(mean, '<div class="sheet result center"><p class="kicker">Grille complète</p><h3>Les douze mots sont à toi</h3><p>Bravo, œil de lynx ! Tu as trouvé tous les mots. Le mois de décembre n’a qu’à bien se tenir.</p></div>');
        }
      }
      grid.addEventListener('pointerdown', function (e) {
        var el = cellAt(e.clientX, e.clientY); if (!el) return;
        e.preventDefault();
        if (start && !dragging) { var a = start; start = null; check(a, rc(el)); return; }
        start = rc(el); dragging = true; moved = false; showSel(start, start);
      });
      grid.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var el = cellAt(e.clientX, e.clientY); if (!el) return;
        var p = rc(el);
        if (p[0] !== start[0] || p[1] !== start[1]) moved = true;
        showSel(start, p);
      });
      function up(e) {
        if (!dragging) return;
        dragging = false;
        var el = cellAt(e.clientX, e.clientY);
        if (moved && el) { var a = start; start = null; check(a, rc(el)); }
        else if (moved) { start = null; clearSel(); }
        // sinon : mode « toucher-toucher », la première lettre reste sélectionnée
      }
      grid.addEventListener('pointerup', up);
      grid.addEventListener('pointercancel', function () { dragging = false; start = null; clearSel(); });
      G.$('[data-hint]', stage).addEventListener('click', function () {
        var left = WORDS6.filter(function (w) { return found.indexOf(w[0]) === -1; });
        if (!left.length) return;
        var w = G.pick(left), p = B.places[w[0]];
        var el = cellEl([p[0], p[1]]);
        el.classList.add('is-hint');
        G.toast('Le mot « ' + w[1] + ' » commence ici.');
        setTimeout(function () { el.classList.remove('is-hint'); }, 2600);
      });
    }
  };

  /* =================================================================
     PORTE 7 — Un cadeau pas comme les autres
     ================================================================= */
  var GIFTS = [
    ['Le temps sans programme', 'Un après-midi entier où rien n’est prévu. Pas même « me reposer efficacement ».'],
    ['La permission de dire non', 'Un refus offert à toi-même, sans culpabilité, avec un joli nœud doré dessus.'],
    ['Une vraie nuit', 'Les écrans éteints une heure plus tôt, la chambre au frais, et ce livre qui t’attend sur la table de chevet.'],
    ['Un compliment accepté', 'La prochaine fois qu’on te complimente, réponds simplement « merci ». Sans « oh, c’est rien ».'],
    ['Une heure dehors', 'Marcher sans but, regarder les arbres nus, respirer l’air froid. Gratuit, et étonnamment efficace.'],
    ['Une lettre de toi à toi', 'Quelques lignes pour te dire ce que tu as bien fait cette année. Il y en a, crois-moi.']
  ];
  D[7] = {
    hook: 'Ce coffret ne contient rien qui s’achète. Dénoue le ruban pour découvrir ce qu’il renferme.',
    render: function (stage, api) {
      stage.innerHTML =
        '<div class="giftbox-scene">' +
        '<button type="button" class="giftbox" aria-label="Dénouer le ruban et ouvrir le coffret">' +
        '<span class="giftbox__light" aria-hidden="true"></span>' +
        '<svg viewBox="0 0 240 240" aria-hidden="true">' +
        '<g class="gb-base"><rect x="40" y="110" width="160" height="110" rx="4" fill="#4A3022" stroke="url(#gg)" stroke-width="2"/><rect x="50" y="120" width="140" height="90" fill="none" stroke="#D9B47E" stroke-opacity=".35"/><rect x="112" y="110" width="16" height="110" fill="url(#gg)"/></g>' +
        '<g class="gb-lid"><rect x="30" y="86" width="180" height="30" rx="4" fill="#5b3a25" stroke="url(#gg)" stroke-width="2"/><rect x="112" y="86" width="16" height="30" fill="url(#gg)"/></g>' +
        '<g class="gb-bow"><path d="M120 88C100 56 64 54 66 74c2 16 34 18 54 14Z" fill="url(#gg)" stroke="#7a4f2c"/><path d="M120 88c20-32 56-34 54-14-2 16-34 18-54 14Z" fill="url(#gg)" stroke="#7a4f2c"/><path d="M116 92l-20 40 10-3 6 9 8-44ZM124 92l20 40-10-3-6 9-8-44Z" fill="url(#gg)" stroke="#7a4f2c"/><circle cx="120" cy="88" r="9" fill="#A87443" stroke="#7a4f2c"/></g>' +
        '</svg><span class="giftbox__hint">Touche le nœud</span></button></div>' +
        '<div class="d7-res"></div>';
      var box = G.$('.giftbox', stage), res = G.$('.d7-res', stage), opened = false;
      box.addEventListener('click', function () {
        if (opened) return; opened = true;
        box.classList.add('is-untie');
        setTimeout(function () { box.classList.add('is-open'); G.fx.burstAt(box, { count: 40, radius: 160, lift: 80 }); }, G.motionOK() ? 700 : 0);
        setTimeout(function () {
          var blk = G.addBlock(res,
            '<div class="sheet result">' +
            '<p class="kicker">Ce que contenait le coffret</p><h2>Six cadeaux immatériels</h2>' +
            '<p>Les plus beaux cadeaux de décembre ne passent pas toujours par une boutique. Choisis celui que tu vas t’offrir cette semaine.</p>' +
            '<div class="gifts">' + GIFTS.map(function (g, i) {
              return '<button type="button" class="gift" data-g="' + i + '" style="--d:' + (i * 90) + 'ms"><b>' + g[0] + '</b><span>' + g[1] + '</span></button>';
            }).join('') + '</div>' +
            '<div class="d7-pick"></div>' +
            '</div>' +
            G.offer('coffret', 'Et puisqu’on parle de cadeaux qui ne s’emballent pas tout à fait comme les autres… voici mon offre spéciale de Noël.', { icon: 7, kicker: 'Mon offre de Noël' }));
          var pick = G.$('.d7-pick', blk);
          G.$$('.gift', blk).forEach(function (b) {
            b.addEventListener('click', function () {
              G.$$('.gift', blk).forEach(function (x) { x.classList.remove('is-on'); });
              b.classList.add('is-on');
              var g = GIFTS[+b.getAttribute('data-g')];
              pick.innerHTML = '<p class="center">Cette semaine, tu t’offres : <b>' + g[0].toLowerCase() + '</b>. Note-le dans ton agenda, comme un vrai rendez-vous.</p><div class="row row--center">' + G.keepButton() + '</div>';
              api.bindKeep(pick, function () { return { id: 'd7-cadeau', kind: 'cadeau', title: 'Mon cadeau immatériel : ' + g[0], text: g[1], short: 'M’offrir : ' + g[0].toLowerCase() }; });
            });
          });
          api.award();
        }, G.motionOK() ? 1500 : 0);
      });
    }
  };

  /* =================================================================
     PORTE 8 — La question qui tourne dans ta tête
     ================================================================= */
  var DOMAINS = [
    { n: 'Amour', ico: 24, qs: [
      'Qu’attends-tu vraiment de cette relation (ou de la prochaine) : de la sécurité, de la légèreté, de la complicité, autre chose ?',
      'Si tu es tout à fait honnête, qu’est-ce qui te fait le plus peur dans cette situation ?',
      'Si tu savais que tout se passerait bien, que ferais-tu dès demain ?'] },
    { n: 'Travail', ico: 14, qs: [
      'Qu’est-ce qui te pèse le plus : les tâches, le cadre, les personnes ou le sens que tu y trouves ?',
      'Quel moment de ta semaine de travail te donne le plus d’énergie ? Et lequel t’en prend le plus ?',
      'Ta question commence-t-elle par « Est-ce que je dois… » ou par « Comment pourrais-je… » ? (La seconde ouvre souvent plus de portes.)'] },
    { n: 'Évolution personnelle', ico: 16, qs: [
      'Quel schéma as-tu l’impression de répéter, encore et encore ?',
      'Quelle partie de toi demande plus de place en ce moment ?',
      'Qu’est-ce qui changerait concrètement dans ton quotidien si tu avançais sur ce point ?'] },
    { n: 'Choix de vie', ico: 4, qs: [
      'Entre quelles options hésites-tu, exactement ? Écris-les noir sur blanc.',
      'Laquelle choisirais-tu si personne ne pouvait te juger ?',
      'De quoi as-tu besoin pour te décider : d’une information, d’un délai, d’une permission ?'] }
  ];
  D[8] = {
    hook: 'Il y a des questions qui tournent en boucle, surtout le soir. Et si on les posait enfin sur le papier, pour y voir plus clair ?',
    render: function (stage, api) {
      stage.innerHTML = '<div class="sheet"><p class="center kicker">Quel domaine te travaille en ce moment ?</p>' +
        '<div class="domains">' + DOMAINS.map(function (d, i) { return '<button type="button" class="domain" data-d="' + i + '">' + G.art.icon(d.ico) + '<b>' + d.n + '</b></button>'; }).join('') + '</div></div>' +
        '<div class="d8-res"></div>';
      var res = G.$('.d8-res', stage);
      G.$$('.domain', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          G.$$('.domain', stage).forEach(function (x) { x.classList.remove('is-on'); });
          b.classList.add('is-on');
          var d = DOMAINS[+b.getAttribute('data-d')];
          res.innerHTML = '';
          var blk = G.addBlock(res,
            '<div class="sheet letter-sheet">' +
            '<p class="kicker">' + d.n + '</p><h2>Trois questions pour démêler le fil</h2>' +
            d.qs.map(function (q, i) { return '<div class="qblock"><p class="qblock__q"><span class="qnum">' + (i + 1) + '</span>' + q + '</p><label class="sr-only" for="d8q' + i + '">Ta réponse</label><textarea class="field" id="d8q' + i + '" rows="2" placeholder="Ce qui te vient…"></textarea></div>'; }).join('') +
            '<div class="qblock qblock--final"><label class="qblock__q" for="d8f">Et maintenant, ta question en une phrase :</label><textarea class="field field--script" id="d8f" rows="2" placeholder="Ma vraie question, c’est…"></textarea></div>' +
            '<div class="row row--center"><button class="btn btn--gold" type="button" data-seal>Sceller dans l’enveloppe</button></div>' +
            '</div><div class="d8-env"></div>');
          G.$('[data-seal]', blk).addEventListener('click', function () {
            var answers = d.qs.map(function (q, i) { return G.$('#d8q' + i, blk).value.trim(); });
            var fin = G.$('#d8f', blk).value.trim();
            var env = G.$('.d8-env', blk);
            env.innerHTML = '';
            var e = G.addBlock(env,
              '<div class="envelope-anim" aria-hidden="true"><svg viewBox="0 0 200 140"><rect x="10" y="20" width="180" height="110" rx="4" fill="url(#gc)" stroke="#A87443" stroke-width="1.5"/><path class="env-flap" d="M10 22l90 64 90-64" fill="#efe2cc" stroke="#A87443" stroke-width="1.5"/><g class="env-seal"><circle cx="100" cy="84" r="18" fill="url(#gw)"/>' + G.star4(100, 84, 9, '#f0c6ad') + '</g></svg></div>' +
              '<div class="sheet result center"><p class="kicker">Enveloppe scellée</p>' +
              (fin ? '<blockquote class="intent">« ' + esc(fin) + ' »</blockquote>' : '') +
              '<p>Bravo : une question bien posée, c’est déjà la moitié du chemin. Relis tes réponses demain, à tête reposée. Tu verras peut-être que la vraie question n’était pas tout à fait celle du départ.</p>' +
              '<div class="row row--center">' + G.keepButton() + '</div></div>' +
              G.offer('guidance', 'Si tu veux un éclairage extérieur sur cette question précise, c’est exactement le rôle de la guidance ciblée. Ton travail d’aujourd’hui t’aidera à la formuler clairement.', { icon: 8 }));
            api.bindKeep(e, function () {
              return { id: 'd8-question', kind: 'question', title: 'Ma question : ' + d.n, text: d.qs.map(function (q, i) { return q + '\n' + (answers[i] || '—'); }).join('\n\n') + (fin ? '\n\nMa question en une phrase : ' + fin : ''), short: fin || '' };
            });
            api.award();
          });
        });
      });
    }
  };
})();
