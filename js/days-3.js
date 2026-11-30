/* =====================================================================
   PORTES 17 à 24
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G, esc = G.esc, D = G.days;

  /* ---------------------------------------------------------------
     Moteur de quiz générique
     questions : [{ q, a: [{ t, k }] }]
     onDone(scores, answers)
     --------------------------------------------------------------- */
  function quiz(root, questions, onDone, ico) {
    var i = 0, scores = {}, answers = [];
    root.innerHTML = G.scene((ico ? '<div class="quiz__obj" aria-hidden="true">' + G.art.icon(ico, 'float') + '</div>' : '') +
      '<div class="quiz"><div class="quiz__top"><span class="kicker">Question <b class="qz-i">1</b> / ' + questions.length + '</span><div class="quiz__bar"><span></span></div></div><div class="quiz__body"></div></div>', { cls: 'scene--quiz' });
    var body = G.$('.quiz__body', root), bar = G.$('.quiz__bar span', root);
    function show() {
      var Q = questions[i];
      G.$('.qz-i', root).textContent = i + 1;
      bar.style.width = (i / questions.length * 100) + '%';
      body.innerHTML = '<h2 class="quiz__q">' + Q.q + '</h2><div class="answers">' + G.shuffle(Q.a.map(function (a, k) { return k; })).map(function (k) {
        return '<button type="button" class="answer" data-k="' + k + '">' + Q.a[k].t + '</button>';
      }).join('') + '</div>' + (i > 0 ? '<button type="button" class="btn btn--text" data-back>← Question précédente</button>' : '');
      body.classList.remove('appear'); void body.offsetWidth; body.classList.add('appear');
      G.$$('.answer', body).forEach(function (b) {
        b.addEventListener('click', function () {
          var a = Q.a[+b.getAttribute('data-k')];
          answers[i] = a.k;
          b.classList.add('is-on');
          setTimeout(function () {
            i++;
            if (i < questions.length) show();
            else {
              bar.style.width = '100%';
              scores = {};
              answers.forEach(function (k) { scores[k] = (scores[k] || 0) + 1; });
              onDone(scores, answers.slice());
            }
          }, G.motionOK() ? 260 : 0);
        });
      });
      var back = G.$('[data-back]', body);
      if (back) back.addEventListener('click', function () { i--; show(); });
    }
    show();
  }
  /* clé gagnante : score max, départage par la dernière réponse donnée */
  function winner(scores, answers, order) {
    var max = Math.max.apply(null, order.map(function (k) { return scores[k] || 0; }));
    var tied = order.filter(function (k) { return (scores[k] || 0) === max; });
    for (var j = answers.length - 1; j >= 0; j--) if (tied.indexOf(answers[j]) > -1) return answers[j];
    return tied[0];
  }

  /* =================================================================
     PORTE 17 — Le cadeau invisible
     ================================================================= */
  var Q17 = [
    { q: 'Dimanche après-midi, rien de prévu. Ton premier réflexe ?', a: [
      { t: 'Enfin un moment pour avancer sur tout ce que je repousse.', k: 'temps' },
      { t: 'Ranger, trier, faire des listes : j’ai besoin d’y voir clair.', k: 'clarte' },
      { t: 'Plaid, canapé, et surtout que personne ne me demande rien.', k: 'repos' },
      { t: 'J’aimerais tenter un truc nouveau… mais oserai-je ?', k: 'confiance' },
      { t: 'Changer les meubles de place. Ou de ville. On verra.', k: 'depart' }] },
    { q: 'La phrase que tu prononces le plus souvent en ce moment ?', a: [
      { t: '« Je n’ai pas eu une minute. »', k: 'temps' },
      { t: '« Je ne sais pas trop. »', k: 'clarte' },
      { t: '« Je suis à plat. »', k: 'repos' },
      { t: '« Je n’y arriverai jamais. »', k: 'confiance' },
      { t: '« J’ai besoin que ça bouge. »', k: 'depart' }] },
    { q: 'Une fée te tend un objet magique. Lequel choisis-tu ?', a: [
      { t: 'Un sablier qui arrête les heures.', k: 'temps' },
      { t: 'Une lanterne qui éclaire le chemin.', k: 'clarte' },
      { t: 'Un oreiller qui garantit des nuits parfaites.', k: 'repos' },
      { t: 'Un miroir qui montre toutes tes forces.', k: 'confiance' },
      { t: 'Une clé qui ouvre une porte inconnue.', k: 'depart' }] },
    { q: 'Ce qui te pèse le plus ces jours-ci ?', a: [
      { t: 'L’impression de courir après les journées.', k: 'temps' },
      { t: 'Les décisions qui restent en suspens.', k: 'clarte' },
      { t: 'Une fatigue qui ne passe pas, même après une nuit.', k: 'repos' },
      { t: 'Le regard des autres (et surtout le mien).', k: 'confiance' },
      { t: 'Une routine qui tourne en rond.', k: 'depart' }] },
    { q: 'En janvier, tu aimerais pouvoir dire…', a: [
      { t: '« J’ai enfin du temps pour moi. »', k: 'temps' },
      { t: '« Je sais où je vais. »', k: 'clarte' },
      { t: '« J’ai retrouvé de l’énergie. »', k: 'repos' },
      { t: '« J’ai osé. »', k: 'confiance' },
      { t: '« J’ai tourné la page. »', k: 'depart' }] }
  ];
  var R17 = {
    temps: { t: 'Du temps', ico: 23, p: 'Ton cadeau invisible, c’est du temps. Pas du temps pour en faire plus : du temps qui t’appartient, sans objectif ni rendement. Tu passes peut-être beaucoup d’heures à répondre aux besoins des autres, et tes propres envies attendent dans la salle d’attente.',
      ideas: ['Bloque un créneau rien qu’à toi dans ton agenda, et protège-le comme un rendez-vous chez le médecin.', 'Choisis une tâche que tu peux supprimer, déléguer ou faire « moins bien » ce mois-ci.', 'Offre-toi une matinée sans réveil, même si elle tombe un mardi.'] },
    clarte: { t: 'De la clarté', ico: 20, p: 'Ton cadeau invisible, c’est la clarté. Ton esprit ressemble peut-être à un grenier où tout s’entasse : idées, doutes, choses à décider. Pas besoin de tout ranger d’un coup : il suffit d’ouvrir une fenêtre.',
      ideas: ['Vide ta tête sur une feuille, en vrac, puis entoure seulement trois choses vraiment importantes.', 'Pour une décision en suspens, écris ce que tu ferais si tu devais choisir dans les cinq minutes.', 'Accorde-toi une marche sans téléphone : la clarté adore le mouvement.'] },
    repos: { t: 'Du repos', ico: 13, p: 'Ton cadeau invisible, c’est le repos. Le vrai, celui qui ne se mérite pas et qui ne se justifie pas. Ton corps et ta tête t’envoient sans doute des messages depuis un moment : décembre est le moment idéal pour les écouter.',
      ideas: ['Couche-toi trente minutes plus tôt trois soirs cette semaine. C’est tout.', 'Annule un engagement qui te coûte plus d’énergie qu’il ne t’en rapporte.', 'Pratique la sieste sans culpabilité, même courte, même assise.'] },
    confiance: { t: 'De la confiance', ico: 3, p: 'Ton cadeau invisible, c’est la confiance. Tu as sans doute bien plus de ressources que tu ne t’en accordes, et une petite voix critique un peu trop bavarde. Elle ne disparaîtra pas d’un coup, mais tu peux arrêter de lui donner le micro.',
      ideas: ['Note chaque soir une chose que tu as bien faite dans la journée, même minuscule.', 'Demande à deux personnes proches ce qu’elles apprécient chez toi, et crois-les.', 'Fais une petite chose qui te fait un peu peur, et félicite-toi après, à voix haute.'] },
    depart: { t: 'Un nouveau départ', ico: 22, p: 'Ton cadeau invisible, c’est un nouveau départ. Quelque chose en toi a envie de mouvement, d’air, de nouveauté. Pas besoin de tout plaquer : souvent, un premier pas dans une nouvelle direction suffit à remettre l’énergie en circulation.',
      ideas: ['Change une habitude minuscule : ton trajet, ta playlist, la place de ton bureau.', 'Écris ce que tu veux laisser derrière toi en 2026, puis ce que tu veux trouver en 2027.', 'Inscris-toi à quelque chose de nouveau, même une seule séance d’essai.'] }
  };
  D[17] = {
    hook: 'Cinq questions pour découvrir le cadeau dont tu as le plus besoin en ce moment. Petit indice : il ne s’achète pas en magasin.',
    render: function (stage, api) {
      function start() {
        quiz(stage, Q17, function (scores, answers) {
          var k = winner(scores, answers, ['temps', 'clarte', 'repos', 'confiance', 'depart']);
          var r = R17[k];
          stage.innerHTML = '';
          var blk = G.addBlock(stage,
            '<div class="sheet result"><div class="center"><div class="big-ico">' + G.art.icon(17) + '</div><p class="kicker">Ton cadeau invisible</p><h2>' + r.t + '</h2></div>' +
            '<p>' + r.p + '</p><h3>Trois façons de te l’offrir</h3><ul class="stars">' + r.ideas.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
            '<p class="small muted">Ce résultat est calculé à partir de tes réponses : c’est un miroir ludique, pas un diagnostic.</p>' +
            '<div class="row row--center"><button class="btn btn--ghost" type="button" data-again>Refaire le quiz</button>' + G.keepButton() + '</div></div>' +
            G.offer('coffret', 'Et si tu préfères qu’on emballe ce cadeau pour toi, mon offre de Noël est là pour ça.', { icon: 17, kicker: 'Mon offre de Noël' }), '', true);
          G.$('[data-again]', blk).addEventListener('click', start);
          api.bindKeep(blk, function () { return { id: 'd17-besoin', kind: 'besoin', title: 'Mon cadeau invisible : ' + r.t, text: r.p + '\n\n' + r.ideas.map(function (x) { return '• ' + x; }).join('\n'), short: 'Mon cadeau invisible : ' + r.t.toLowerCase() }; });
          api.award();
        }, 17);
      }
      start();
    }
  };

  /* =================================================================
     PORTE 18 — Le chapitre 2026
     ================================================================= */
  var Q18 = [
    { k: 'Mes victoires', q: 'Quelles ont été tes victoires cette année, grandes ou minuscules ?', ph: 'Avoir enfin…, avoir osé…, avoir tenu bon quand…' },
    { k: 'Mes apprentissages', q: 'Qu’as-tu appris en 2026, sur la vie ou sur toi ?', ph: 'J’ai compris que…' },
    { k: 'Mes difficultés', q: 'Quelles difficultés as-tu traversées ? (Tu les as traversées, c’est déjà énorme.)', ph: 'Ça n’a pas été simple quand…' },
    { k: 'Mes surprises', q: 'Quelles surprises cette année t’a-t-elle réservées ? Une rencontre, un talent, un détour ?', ph: 'Je ne m’attendais pas à…' },
    { k: 'Mes fiertés', q: 'De quoi tires-tu le plus de fierté cette année ?', ph: 'Ma plus belle fierté, c’est…' }
  ];
  D[18] = {
    hook: 'Une année entière, ça mérite son propre chapitre. Réponds à cinq questions, et le grimoire en fera une page à garder.',
    render: function (stage, api) {
      var prev = G.pages.get('d18-chapitre');
      var pm = (prev && prev.meta && prev.meta.answers) || [];
      stage.innerHTML = G.scene('<div class="quiz__obj" aria-hidden="true">' + G.art.icon(18, 'float') + '</div><p class="scene__hint">Prends ta plume : cinq questions, et ton année tiendra sur une page.</p>', { cls: 'scene--mini' }) +
        '<div class="sheet letter-sheet">' + Q18.map(function (q, i) {
        return '<div class="qblock"><p class="kicker">' + q.k + '</p><label class="qblock__q" for="d18q' + i + '">' + q.q + '</label><textarea class="field" id="d18q' + i + '" rows="3" placeholder="' + esc(q.ph) + '">' + esc(pm[i] || '') + '</textarea></div>';
      }).join('') +
        '<label class="kicker" for="d18t">Le titre de ton chapitre (facultatif)</label><input class="field field--script" id="d18t" maxlength="60" placeholder="L’année où…" value="' + esc((prev && prev.meta && prev.meta.title) || '') + '">' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-gen>Écrire ma page de grimoire</button></div></div><div class="d18-res"></div>';
      G.$('[data-gen]', stage).addEventListener('click', function () {
        var ans = Q18.map(function (q, i) { return G.$('#d18q' + i, stage).value.trim(); });
        if (ans.filter(Boolean).length < 2) { G.toast('Réponds à au moins deux questions pour écrire ta page.'); return; }
        var title = G.$('#d18t', stage).value.trim() || 'Chapitre 2026';
        var who = G.name();
        var out = G.$('.d18-res', stage);
        out.innerHTML = '';
        var blk = G.addBlock(out,
          '<div class="gpage"><div class="gpage__in">' +
          '<p class="kicker center">' + (who ? 'Le grimoire de ' + esc(who) : 'Mon grimoire') + '</p><h2 class="center">' + esc(title) + '</h2>' + G.art.divider() +
          Q18.map(function (q, i) { return ans[i] ? '<section><h3>' + q.k + '</h3><p>' + G.nl2br(ans[i]) + '</p></section>' : ''; }).join('') +
          '<p class="gpage__end">Fin du chapitre. La suite reste à écrire.</p></div></div>' +
          '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Télécharger ma page</button>' + G.keepButton() + '</div>');
        G.$('[data-png]', blk).addEventListener('click', function () {
          G.cards.open({ theme: 'parchment', icon: 18, iconSize: 150, kicker: who ? 'Le grimoire de ' + who : 'Mon grimoire', title: title, sections: Q18.map(function (q, i) { return { heading: q.k, text: ans[i] }; }), align: 'left', bodySize: 36, closing: 'Fin du chapitre. La suite reste à écrire.' }, 'grimoire-chapitre-2026');
        });
        api.bindKeep(blk, function () {
          return { id: 'd18-chapitre', kind: 'chapitre', title: title, text: Q18.map(function (q, i) { return ans[i] ? q.k + '\n' + ans[i] : ''; }).filter(Boolean).join('\n\n'), short: ans[4] || ans[0] || '', meta: { answers: ans, title: G.$('#d18t', stage).value.trim() } };
        });
        api.award();
      });
    }
  };

  /* =================================================================
     PORTE 19 — Quelle sorcière du quotidien es-tu ?
     ================================================================= */
  var Q19 = [
    { q: 'Ton coin préféré de la maison ?', a: [
      { t: 'Le rebord de fenêtre qui déborde de plantes.', k: 'bota' }, { t: 'La cuisine, là où tout le monde finit par atterrir.', k: 'foyer' },
      { t: 'La fenêtre de la chambre, la nuit, pour regarder le ciel.', k: 'lune' }, { t: 'La table où s’étalent tes projets en cours.', k: 'alchi' }] },
    { q: 'Ta boisson chaude idéale ?', a: [
      { t: 'Une infusion de plantes que tu as fait sécher toi-même.', k: 'bota' }, { t: 'Le chocolat chaud du goûter, partagé avec les biscuits maison.', k: 'foyer' },
      { t: 'Une tisane bue en silence, sous un ciel étoilé.', k: 'lune' }, { t: 'Un mélange improbable que tu as inventé (et qui est délicieux).', k: 'alchi' }] },
    { q: 'Ton super-pouvoir secret ?', a: [
      { t: 'Ressusciter une plante que tout le monde croyait perdue.', k: 'bota' }, { t: 'Faire que chacun se sente chez soi en cinq minutes.', k: 'foyer' },
      { t: 'Sentir l’ambiance d’une pièce avant d’y entrer.', k: 'lune' }, { t: 'Transformer trois fois rien en petite merveille.', k: 'alchi' }] },
    { q: 'Ton grimoire personnel contient surtout…', a: [
      { t: 'Des fleurs séchées glissées entre les pages.', k: 'bota' }, { t: 'Des recettes tachées de sauce et annotées.', k: 'foyer' },
      { t: 'Un calendrier lunaire couvert de notes.', k: 'lune' }, { t: 'Des croquis, des collages et des idées en vrac.', k: 'alchi' }] },
    { q: 'Ta soirée d’hiver parfaite ?', a: [
      { t: 'Préparer des sachets d’herbes pour toute l’année.', k: 'bota' }, { t: 'Un long repas avec les gens que tu aimes.', k: 'foyer' },
      { t: 'Observer la pleine lune, sous un plaid bien chaud.', k: 'lune' }, { t: 'Fabriquer des décorations de Noël maison.', k: 'alchi' }] },
    { q: 'Ton petit travers magique ?', a: [
      { t: 'Tu parles à tes plantes (et tu attends des réponses).', k: 'bota' }, { t: 'Tu cuisines toujours pour dix, même quand vous êtes deux.', k: 'foyer' },
      { t: 'Tu consultes la lune avant de te couper les cheveux.', k: 'lune' }, { t: 'Tu commences quatre projets à la fois.', k: 'alchi' }] }
  ];
  var R19 = {
    bota: { t: 'La sorcière botanique', ico: 10,
      p: 'Ta magie pousse dans la terre. Tu as la main verte, l’œil qui remarque la première pousse du printemps et le nez qui reconnaît le thym à dix mètres. Pour toi, la nature est un grimoire ouvert : chaque plante a une histoire, une saison, une vertu.',
      f: 'Ta patience, ta connexion au vivant, ta capacité à prendre soin sans bruit.',
      r: 'Chaque matin, toucher une plante de ta maison en lui souhaitant une bonne journée. Oui, même le cactus.',
      o: 'Un sécateur doré et un carnet d’herbier.',
      s: 'Ta fâcheuse tendance à ramener « juste une petite bouture » de chaque balade.' },
    foyer: { t: 'La gardienne du foyer', ico: 12,
      p: 'Ta magie se cache dans les gestes du quotidien. Une soupe qui mijote, une bougie allumée, une table dressée avec soin : chez toi, tout devient rituel. Ta maison est un refuge, et les gens s’y sentent bien sans savoir exactement pourquoi. Toi, tu sais.',
      f: 'Ta chaleur, ton sens de l’accueil, ton talent pour transformer une maison en cocon.',
      r: 'Remuer ta tasse ou ta casserole dans le sens des aiguilles d’une montre en formulant un vœu pour la maisonnée.',
      o: 'Une cuillère en bois patinée par les années.',
      s: 'Tu prends soin de tout le monde… sauf parfois de toi. Pense à te servir en premier, de temps en temps.' },
    lune: { t: 'La sorcière lunaire', ico: 19,
      p: 'Ta magie suit les cycles. Tu sens les choses avant qu’elles arrivent, tu aimes la nuit, le silence et les grandes questions. Tu sais qu’il y a un temps pour semer, un temps pour récolter et un temps pour ne rien faire du tout, et tu respectes les trois.',
      f: 'Ta sensibilité, ton intuition, ton sens du rythme et des saisons.',
      r: 'À chaque nouvelle lune, écrire une intention. À chaque pleine lune, noter ce qui s’est réalisé.',
      o: 'Un pendentif en pierre de lune et une couverture bien chaude.',
      s: 'Tu as tendance à tout ressentir très fort, y compris l’humeur de la voisine du troisième.' },
    alchi: { t: 'L’alchimiste créative', ico: 15,
      p: 'Ta magie, c’est la transformation. Tu prends trois bouts de ficelle, une idée bizarre et un après-midi pluvieux, et tu en fais quelque chose d’unique. Pour toi, la créativité est une forme de sorcellerie : elle change le plomb des jours ordinaires en or.',
      f: 'Ton imagination, ton audace, ta façon de voir des possibles partout.',
      r: 'Garder un carnet « idées folles » et y noter une idée par jour, sans jamais te censurer.',
      o: 'Un bocal de paillettes et une boîte pleine de « ça pourra servir ».',
      s: 'Ton atelier ressemble parfois à un champ de bataille. Mais c’est un champ de bataille inspiré.' }
  };
  D[19] = {
    hook: 'Six questions, quatre profils, zéro balai obligatoire. Découvre quelle sorcière du quotidien sommeille en toi.',
    render: function (stage, api) {
      function start() {
        quiz(stage, Q19, function (scores, answers) {
          var k = winner(scores, answers, ['bota', 'foyer', 'lune', 'alchi']);
          var r = R19[k];
          stage.innerHTML = '';
          var blk = G.addBlock(stage,
            '<div class="sheet result witch"><div class="center"><div class="big-ico">' + G.art.icon(r.ico) + '</div><p class="kicker">Tu es…</p><h2>' + r.t + '</h2></div>' +
            '<p>' + r.p + '</p>' +
            '<dl class="witch__dl"><dt>Tes forces</dt><dd>' + r.f + '</dd><dt>Ton rituel signature</dt><dd>' + r.r + '</dd><dt>Ton objet fétiche</dt><dd>' + r.o + '</dd><dt>Ta petite ombre</dt><dd>' + r.s + '</dd></dl>' +
            '<p class="small muted">Un quiz pour sourire et se reconnaître un peu : nous avons toutes et tous un peu des quatre en nous.</p>' +
            '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Créer ma carte à partager</button><button class="btn btn--ghost" type="button" data-again>Refaire le quiz</button>' + G.keepButton() + '</div></div>' +
            G.offer('foyer', 'Quelle que soit ta façon de faire de la magie au quotidien, ' + esc(G.C.offers.foyer.name) + ' a été pensé pour t’accompagner chez toi.', { icon: 12 }), '', true);
          G.$('[data-png]', blk).addEventListener('click', function () {
            G.cards.open({ icon: r.ico, kicker: 'Quelle sorcière du quotidien es-tu ?', title: r.t, body: r.p, sections: [{ heading: 'Mon rituel signature', text: r.r }, { heading: 'Mon objet fétiche', text: r.o }], bodySize: 38 }, 'grimoire-ma-sorciere');
          });
          G.$('[data-again]', blk).addEventListener('click', start);
          api.bindKeep(blk, function () { return { id: 'd19-sorciere', kind: 'sorciere', title: 'Ma sorcière du quotidien : ' + r.t, text: r.p + '\n\nMes forces : ' + r.f + '\nMon rituel : ' + r.r, short: r.t }; });
          api.award();
        }, 19);
      }
      start();
    }
  };

  /* =================================================================
     PORTE 20 — Ton langage intuitif
     ================================================================= */
  var Q20 = [
    { q: 'Quand tu repenses à un lieu de vacances, qu’est-ce qui revient en premier ?', a: [
      { t: 'Une image précise : une couleur, un paysage, une lumière.', k: 'img' }, { t: 'Une sensation : la chaleur sur la peau, le vent, le sable.', k: 'sens' },
      { t: 'Des sons, des mots, une chanson entendue là-bas.', k: 'mots' }, { t: 'Une ambiance générale, difficile à expliquer mais très nette.', k: 'evid' }] },
    { q: 'Quand tu rencontres quelqu’un pour la première fois, tu remarques d’abord…', a: [
      { t: 'Son allure, ses couleurs, son regard.', k: 'img' }, { t: 'Ce que tu ressens dans ton corps à son contact.', k: 'sens' },
      { t: 'Sa voix, ses mots, sa façon de parler.', k: 'mots' }, { t: 'Une impression immédiate, sans savoir pourquoi.', k: 'evid' }] },
    { q: 'Face à une décision rapide, comment ça se passe ?', a: [
      { t: 'Je visualise les options, comme des scènes de film.', k: 'img' }, { t: 'J’écoute mon ventre : ça se serre ou ça se détend.', k: 'sens' },
      { t: 'Une petite phrase intérieure tranche pour moi.', k: 'mots' }, { t: 'Je sais, c’est tout. L’explication vient après.', k: 'evid' }] },
    { q: 'Tes rêves sont plutôt…', a: [
      { t: 'Très visuels, en couleurs, presque cinématographiques.', k: 'img' }, { t: 'Chargés d’émotions et de sensations physiques.', k: 'sens' },
      { t: 'Remplis de dialogues et de conversations.', k: 'mots' }, { t: 'Flous, mais je me réveille avec une certitude.', k: 'evid' }] },
    { q: 'Pour apprendre quelque chose de nouveau, tu préfères…', a: [
      { t: 'Des schémas, des images, des vidéos.', k: 'img' }, { t: 'Pratiquer, manipuler, essayer.', k: 'sens' },
      { t: 'Qu’on m’explique à voix haute, ou lire.', k: 'mots' }, { t: 'Comprendre la logique d’ensemble d’un seul coup.', k: 'evid' }] },
    { q: 'Quand « quelque chose cloche », comment le sais-tu ?', a: [
      { t: 'Je remarque un détail visuel qui ne va pas.', k: 'img' }, { t: 'J’ai une boule au ventre ou la gorge serrée.', k: 'sens' },
      { t: 'Une phrase me tourne dans la tête.', k: 'mots' }, { t: 'Je le sais avant de savoir pourquoi.', k: 'evid' }] }
  ];
  var R20 = {
    img: { t: 'Le langage des images', p: 'Tes impressions spontanées passent volontiers par des images : une scène qui s’impose, une couleur, un symbole qui surgit au bon moment. Ton imagination est un outil précieux, à condition de bien distinguer ce que tu perçois de ce que tu inventes.',
      ex: ['Note les images qui te viennent spontanément dans une situation, sans les interpréter tout de suite.', 'Tiens un carnet de rêves pendant deux semaines et repère les symboles qui reviennent.', 'Avant une rencontre, observe quelle image te vient de la personne, puis compare avec la réalité.'] },
    sens: { t: 'Le langage des sensations', p: 'Ton corps est ton premier messager. Un frisson, une détente, un nœud dans l’estomac : tu ressens avant de comprendre. C’est une boussole précieuse, à condition d’apprendre à distinguer une sensation intuitive d’une simple fatigue ou d’un café de trop.',
      ex: ['Plusieurs fois par jour, fais un rapide tour de ton corps : où sens-tu de la tension, où sens-tu de la détente ?', 'Avant de dire oui à une proposition, observe pendant dix secondes la réaction de ton ventre.', 'Pratique une activité qui affine tes sens : marche pieds nus, goûte un aliment les yeux fermés, prends le temps d’un massage des mains.'] },
    mots: { t: 'Le langage des mots', p: 'Chez toi, l’intuition aime parler. Une phrase qui tourne en boucle, un mot qui surgit, un titre de livre qui te saute aux yeux : ton monde intérieur passe beaucoup par le langage. Prête attention à la différence entre cette petite voix et le flot de tes pensées habituelles.',
      ex: ['Pratique l’écriture spontanée : dix minutes sans t’arrêter, puis relis-toi le lendemain.', 'Note les phrases qui te « tombent dessus » dans la journée et regarde ce qu’elles t’apprennent.', 'Pose-toi une question avant de dormir, puis écris les premiers mots qui te viennent au réveil.'] },
    evid: { t: 'Le langage de l’évidence', p: 'Ton intuition fonctionne comme un savoir immédiat : tu sais, tout simplement, sans pouvoir expliquer comment. C’est puissant, et c’est aussi ce qui demande le plus de discernement, car nos certitudes peuvent aussi naître de nos peurs ou de nos désirs.',
      ex: ['Quand une certitude surgit, note-la avec la date, puis vérifie plus tard si elle s’est confirmée.', 'Accorde-toi des moments de silence : l’évidence se manifeste mieux quand le bruit baisse.', 'Interroge chaque certitude : « Est-ce que je le sais, ou est-ce que j’ai envie (ou peur) que ce soit vrai ? »'] }
  };
  D[20] = {
    hook: 'Images, sensations, mots ou évidences : chacun de nous perçoit le monde à sa façon. Six questions pour explorer ton langage intuitif préféré.',
    render: function (stage, api) {
      var order = ['img', 'sens', 'mots', 'evid'];
      function start() {
        quiz(stage, Q20, function (scores, answers) {
          var k = winner(scores, answers, order);
          var r = R20[k];
          stage.innerHTML = '';
          var blk = G.addBlock(stage,
            '<div class="sheet result"><div class="center"><div class="big-ico">' + G.art.icon(20) + '</div><p class="kicker">Ton langage dominant</p><h2>' + r.t + '</h2></div>' +
            '<p>' + r.p + '</p>' +
            '<h3>Ton mélange</h3><div class="bars">' + order.map(function (o) {
              var v = scores[o] || 0;
              return '<div class="bars__row"><span>' + R20[o].t.replace('Le langage ', '').replace(/^de l’|^des |^de /, '') + '</span><i><b style="width:' + (v / 6 * 100) + '%"></b></i><em>' + v + '</em></div>';
            }).join('') + '</div>' +
            '<h3>Pour l’explorer</h3><ul class="stars">' + r.ex.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
            '<h3>Pour garder ton discernement</h3><ul class="stars"><li>Une impression n’est pas une certitude : note-la, puis vérifie-la avec des faits avant de prendre une décision importante.</li><li>Demande-toi toujours si ce que tu perçois ne vient pas plutôt d’une peur, d’un désir ou de la fatigue. Ce tri est la base de toute pratique intuitive sérieuse.</li></ul>' +
            '<div class="note"><p>Ce quiz décrit des préférences de perception, comme on parle de mémoire visuelle ou auditive. Il ne permet ni de diagnostiquer, ni de mesurer des capacités médiumniques.</p></div>' +
            '<div class="row row--center"><button class="btn btn--ghost" type="button" data-again>Refaire le quiz</button>' + G.keepButton() + '</div></div>', '', true);
          G.$('[data-again]', blk).addEventListener('click', start);
          api.bindKeep(blk, function () { return { id: 'd20-langage', kind: 'langage', title: 'Mon langage intuitif : ' + r.t, text: r.p + '\n\nPour l’explorer :\n' + r.ex.map(function (x) { return '• ' + x; }).join('\n'), short: r.t }; });
          api.award();
        }, 20);
      }
      start();
    }
  };

  /* =================================================================
     PORTE 21 — Le retour de la lumière
     ================================================================= */
  var STARS = [
    { x: 14, y: 22, n: 'Ma force', q: 'Un moment de l’année où tu as tenu bon :' },
    { x: 28, y: 12, n: 'Mes proches', q: 'Une personne qui t’a fait du bien cette année :' },
    { x: 41, y: 26, n: 'Mon corps', q: 'Une chose que ton corps te permet de faire et que tu apprécies :' },
    { x: 54, y: 10, n: 'Ma créativité', q: 'Une idée, un projet ou une création qui t’a fait plaisir :' },
    { x: 66, y: 24, n: 'Mes souvenirs heureux', q: 'Un souvenir heureux de 2026 :' },
    { x: 78, y: 13, n: 'Ma douceur', q: 'Une façon dont tu as pris soin de toi ou des autres :' },
    { x: 89, y: 27, n: 'Mon espoir', q: 'Une chose que tu attends avec joie en 2027 :' }
  ];
  D[21] = {
    hook: 'Le 21 décembre, c’est le solstice d’hiver : la nuit la plus longue de l’année. À partir de demain, la lumière revient. Allume les sept étoiles pour faire se lever le soleil.',
    render: function (stage, api) {
      var lit = {};
      var hills = '<path class="hill" d="M0 78 Q14 66 28 74 T56 70 T84 72 T100 68 V100 H0Z" fill="#2b1b12"/><path class="hill" d="M0 86 Q20 76 40 84 T80 80 T100 84 V100 H0Z" fill="#22160F"/>' +
        '<path class="hill-l" d="M4 92h10M22 95h14M60 93h18M84 96h10" />';
      var trees = [[8, 80], [12, 82], [86, 78], [91, 80], [70, 82]].map(function (t) { return '<path class="tree" d="M' + t[0] + ' ' + (t[1] - 10) + 'l3 6h-1.6l2.4 5h-7.6l2.4-5H' + (t[0] - 3) + 'Z"/>'; }).join('');
      var house = '<g class="tree"><path d="M44 84v-7l5-4 5 4v7Z"/><path d="M56 85v-5l3.5-3 3.5 3v5Z"/></g><g class="night__win"><rect x="47.6" y="79" width="1.6" height="1.8"/><rect x="58.8" y="81" width="1.4" height="1.6"/></g>';
      stage.innerHTML =
        '<div class="night">' +
        '<svg class="night__sky" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120c08"/><stop offset="1" stop-color="#2b1b12"/></linearGradient>' +
        '<linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3022"/><stop offset=".55" stop-color="#A87443"/><stop offset="1" stop-color="#E6C79A"/></linearGradient>' +
        '<radialGradient id="sunG"><stop offset="0" stop-color="#FBF6EE"/><stop offset=".45" stop-color="#E6C79A"/><stop offset="1" stop-color="#E6C79A" stop-opacity="0"/></radialGradient></defs>' +
        '<g class="night__orbits"><ellipse cx="50" cy="40" rx="46" ry="34" fill="none" stroke="#D9B47E" stroke-width=".15" stroke-dasharray=".4 1.6"/><ellipse cx="50" cy="40" rx="38" ry="27" fill="none" stroke="#D9B47E" stroke-width=".12"/></g>' +
        '<rect width="100" height="100" fill="url(#skyN)"/><rect class="night__dawn" width="100" height="100" fill="url(#skyD)"/>' +
        '<g class="night__dust">' + Array.apply(null, Array(40)).map(function (_, i) { return '<circle cx="' + ((i * 37) % 100) + '" cy="' + ((i * 53) % 60) + '" r="' + (0.15 + (i % 3) * 0.12) + '" fill="#F5EDE1" opacity="' + (0.3 + (i % 4) * 0.15) + '"/>'; }).join('') + '</g>' +
        '<polyline class="night__line" points="' + STARS.map(function (s) { return s.x + ',' + s.y; }).join(' ') + '" fill="none" stroke="#E6C79A" stroke-width=".3" stroke-dasharray="1 1"/>' +
        '<circle class="night__sun" cx="50" cy="96" r="20" fill="url(#sunG)"/>' +
        hills + trees + house +
        '</svg>' +
        '<div class="night__sunimg" aria-hidden="true">' + G.art.icon(21) + '</div>' + G.dust(10) +
        STARS.map(function (s, i) { return '<button type="button" class="nstar" data-i="' + i + '" style="left:' + s.x + '%;top:' + s.y + '%" aria-label="Allumer l’étoile : ' + s.n + '"><svg class="eng" viewBox="0 0 64 64" aria-hidden="true"><circle class="h nstar__halo" cx="32" cy="32" r="30"/><path class="l nstar__p" d="M32 4l5 22 22 6-22 6-5 22-5-22-22-6 22-6Z"/><circle class="lt" cx="32" cy="32" r="9"/></svg></button>'; }).join('') +
        '<p class="night__count"><b class="d21-c">0</b> / 7 étoiles</p>' +
        '</div>' +
        '<div class="d21-panel"></div><div class="d21-res"></div>';
      var night = G.$('.night', stage), panel = G.$('.d21-panel', stage);
      G.$$('.nstar', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i'), s = STARS[i];
          G.$$('.nstar', stage).forEach(function (x) { x.classList.remove('is-cur'); });
          b.classList.add('is-cur');
          panel.innerHTML = '<div class="sheet starpanel appear"><p class="kicker">Étoile ' + (i + 1) + ' · ' + s.n + '</p><label for="d21i">' + s.q + '</label>' +
            '<div class="row"><input class="field field--script" id="d21i" maxlength="80" value="' + esc(lit[i] || '') + '" placeholder="Quelques mots (facultatif)"><button class="btn btn--gold" type="button" data-light>' + (lit[i] != null ? 'Mettre à jour' : 'Allumer') + '</button></div></div>';
          var inp = G.$('#d21i', panel);
          inp.focus({ preventScroll: true });
          G.$('[data-light]', panel).addEventListener('click', function () {
            lit[i] = inp.value.trim();
            b.classList.add('is-lit'); b.classList.remove('is-cur');
            G.fx.burstAt(b, { count: 14, radius: 50 });
            var c = Object.keys(lit).length;
            G.$('.d21-c', stage).textContent = c;
            panel.innerHTML = '';
            if (c === 7 && !night.classList.contains('is-dawn')) sunrise();
          });
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') G.$('[data-light]', panel).click(); });
        });
      });
      function sunrise() {
        night.classList.add('is-const');
        setTimeout(function () { night.classList.add('is-dawn'); }, G.motionOK() ? 900 : 0);
        setTimeout(function () {
          var words = STARS.map(function (s, i) { return lit[i] ? '<li><b>' + s.n + '</b> : ' + esc(lit[i]) + '</li>' : '<li><b>' + s.n + '</b></li>'; }).join('');
          var out = G.$('.d21-res', stage);
          out.innerHTML = '';
          var blk = G.addBlock(out,
            '<div class="sheet result"><div class="center"><p class="kicker">Le soleil se lève</p><h2>Sept étoiles, et la lumière revient</h2></div>' +
            '<p>' + G.hi() + 'même pendant la nuit la plus longue de l’année, tu portes en toi de quoi éclairer le chemin. Voici ta constellation :</p><ul class="stars">' + words + '</ul>' +
            '<p>Les jours vont rallonger de quelques minutes chaque jour. Pas de grand bouleversement : juste un peu plus de lumière, jour après jour. Et c’est souvent comme ça que les plus belles choses reviennent.</p>' +
            '<div class="row row--center">' + G.keepButton('Conserver ma constellation') + '</div></div>');
          api.bindKeep(blk, function () { return { id: 'd21-etoiles', kind: 'etoiles', title: 'Ma constellation du solstice', text: STARS.map(function (s, i) { return s.n + (lit[i] ? ' : ' + lit[i] : ''); }).join('\n'), short: lit[6] ? 'J’attends avec joie : ' + lit[6] : '' }; });
          api.award();
        }, G.motionOK() ? 3800 : 0);
      }
    }
  };

  /* =================================================================
     PORTE 22 — Les portes de demain
     ================================================================= */
  var DOORS22 = [
    { n: 'Exploration', ico: 4, wood: '#5b3a25',
      m: 'Cette porte s’ouvre sur une année de curiosité. 2027 pourrait être l’année où tu essaies, où tu goûtes, où tu t’autorises à ne pas savoir à l’avance ce que tu aimes. L’exploration n’exige pas de grand voyage : elle commence dès qu’on prend un autre chemin que d’habitude.',
      a: ['Fais la liste de cinq choses que tu n’as jamais essayées et qui te tentent. Choisis-en une pour le premier trimestre.', 'Une fois par mois, découvre un lieu inconnu : un musée, un quartier, un café.', 'Dis « oui » à une invitation que tu aurais spontanément déclinée.'] },
    { n: 'Transformation', ico: 16, wood: '#3a2519',
      m: 'Cette porte s’ouvre sur une année de mue. Quelque chose en toi demande à changer de forme : une habitude, une façon de te voir, une relation à toi-même. La transformation ne se fait pas en un jour, mais elle commence le jour où l’on décide de ne plus faire semblant.',
      a: ['Identifie une habitude qui ne te ressemble plus et remplace-la par une autre, plus douce, pendant 21 jours.', 'Écris la lettre de la personne que tu deviens, et relis-la chaque début de mois.', 'Entoure-toi de ce qui t’aide à grandir : une personne inspirante, un livre, un groupe ou un accompagnement.'] },
    { n: 'Construction', ico: 17, wood: '#6b4429',
      m: 'Cette porte s’ouvre sur une année de fondations. Tu as des projets, des envies, peut-être des rêves qui attendent depuis longtemps. 2027 peut être l’année où tu poses les pierres, une par une, sans te presser mais sans t’arrêter non plus.',
      a: ['Choisis UN projet prioritaire pour 2027, et un seul. Écris-le là où tu le verras chaque jour.', 'Découpe-le en douze petites étapes, une par mois.', 'Bloque deux heures par semaine pour lui, et protège-les comme un rendez-vous.'] }
  ];
  D[22] = {
    hook: 'Trois portes se dressent devant toi, chacune ouvrant sur une façon différente de vivre 2027. Laquelle as-tu envie de pousser ?',
    render: function (stage, api) {
      stage.innerHTML = G.scene('<div class="tdoors">' + DOORS22.map(function (d, i) {
        return '<button type="button" class="tdoor" data-i="' + i + '"><span class="tdoor__frame"><span class="tdoor__in" aria-hidden="true">' + G.art.icon(d.ico) + '</span>' +
          '<span class="tdoor__leaf" aria-hidden="true"><svg class="eng" viewBox="0 0 100 160"><path class="f" style="fill:' + d.wood + '" d="M2 158V50A48 48 0 0 1 98 50V158Z"/><path class="ld" d="M12 158V54A38 38 0 0 1 88 54V158"/><path class="lt" d="M20 158V58A30 30 0 0 1 80 58V158"/>' +
          '<path class="l" d="M50 34l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z"/><circle class="l" cx="78" cy="104" r="3.5"/><path class="lt" d="M24 124h52M24 140h52"/>' + G.spark(26, 92, 3) + G.spark(74, 80, 3) + '</svg></span></span><b>' + d.n + '</b></button>';
      }).join('') + '</div><p class="scene__hint">Pousse une porte. Rien ne t’empêche d’ouvrir les trois.</p>', { cls: 'scene--doors' }) + '<div class="d22-res"></div>';
      var out = G.$('.d22-res', stage);
      G.$$('.tdoor', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var d = DOORS22[+b.getAttribute('data-i')];
          b.classList.add('is-open');
          G.$('.scene', stage).classList.add('is-lit');
          G.fx.burstAt(b, { count: 20, radius: 90 });
          setTimeout(function () {
            out.innerHTML = '';
            var blk = G.addBlock(out,
              '<div class="sheet result"><p class="kicker">La porte de l’' + d.n.toLowerCase() + '</p><h2>Ton fil pour 2027</h2><p>' + d.m + '</p>' +
              '<h3>Trois actions concrètes</h3><ol class="steps">' + d.a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
              '<p class="small muted">Tu peux ouvrir les autres portes aussi : rien ne t’oblige à n’en choisir qu’une.</p>' +
              '<div class="row row--center">' + G.keepButton('Garder cette porte') + '</div></div>');
            api.bindKeep(blk, function () { return { id: 'd22-porte', kind: 'porte', title: 'Ma porte pour 2027 : ' + d.n, text: d.m + '\n\n' + d.a.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n'), short: 'En 2027 : ' + d.n.toLowerCase() }; });
            api.award();
          }, G.motionOK() ? 800 : 0);
        });
      });
    }
  };

  /* =================================================================
     PORTE 23 — Une lettre à mon futur moi
     ================================================================= */
  var PROMPTS23 = ['Aujourd’hui, en décembre 2026, je vis…', 'Ce qui compte le plus pour moi en ce moment, c’est…', 'Ce que j’espère pour toi, c’est…', 'N’oublie jamais que…', 'Je te promets de…'];
  var SEALS = [{ n: 'Étoile', ico: 11 }, { n: 'Lune', ico: 19 }, { n: 'Clé', ico: 1 }, { n: 'Cœur', ico: 24 }];
  D[23] = {
    hook: 'Écris à la personne que tu seras dans quelques mois. Puis scelle ta lettre d’un cachet de cire et laisse le temps faire son œuvre.',
    render: function (stage, api) {
      var seal = 0;
      var y = G.C.calendar.year;
      var dates = [
        { l: 'Dans 6 mois (juin ' + (y + 1) + ')', v: (y + 1) + '-06-21' },
        { l: 'Au prochain Noël (24 décembre ' + (y + 1) + ')', v: (y + 1) + '-12-24' },
        { l: 'Dans 2 ans (décembre ' + (y + 2) + ')', v: (y + 2) + '-12-24' }
      ];
      stage.innerHTML =
        '<div class="sheet letter-sheet">' +
        '<p class="kicker">Atelier d’écriture</p>' +
        '<p class="small">Touche une amorce pour l’ajouter à ta lettre, ou écris librement.</p>' +
        '<div class="chips">' + PROMPTS23.map(function (p) { return '<button type="button" class="chip">' + p + '</button>'; }).join('') + '</div>' +
        '<label class="sr-only" for="d23t">Ta lettre</label>' +
        '<textarea class="field field--script field--lines" id="d23t" rows="12">Cher futur moi,\n\n</textarea>' +
        '<div class="grid2"><div><label class="kicker" for="d23d">À ouvrir</label><select class="field" id="d23d">' + dates.map(function (d, i) { return '<option value="' + d.v + '"' + (i === 1 ? ' selected' : '') + '>' + d.l + '</option>'; }).join('') + '</select></div>' +
        '<div><p class="kicker">Ton cachet</p><div class="seals">' + SEALS.map(function (s, i) { return '<button type="button" class="sealpick' + (i === 0 ? ' is-on' : '') + '" data-s="' + i + '" aria-label="Cachet ' + s.n + '">' + G.art.icon(s.ico) + '</button>'; }).join('') + '</div></div></div>' +
        '<div class="row row--center"><button class="btn btn--gold" type="button" data-seal>Fermer et sceller ma lettre</button></div>' +
        '</div><div class="d23-res"></div>';
      var ta = G.$('#d23t', stage);
      G.$$('.chip', stage).forEach(function (c) { c.addEventListener('click', function () { ta.value = ta.value.replace(/\s*$/, '') + '\n\n' + c.textContent.replace('…', ' '); ta.focus(); ta.scrollTop = ta.scrollHeight; }); });
      G.$$('.sealpick', stage).forEach(function (b) { b.addEventListener('click', function () { seal = +b.getAttribute('data-s'); G.$$('.sealpick', stage).forEach(function (x) { x.classList.toggle('is-on', x === b); }); }); });
      G.$('[data-seal]', stage).addEventListener('click', function () {
        var txt = ta.value.trim();
        if (txt.replace('Cher futur moi,', '').trim().length < 10) { G.toast('Écris encore quelques mots à ton futur moi.'); ta.focus(); return; }
        var openDate = G.$('#d23d', stage).value;
        var openLabel = G.$('#d23d', stage).selectedOptions[0].textContent;
        var s = SEALS[seal];
        var out = G.$('.d23-res', stage);
        out.innerHTML = '';
        var blk = G.addBlock(out,
          G.scene('<div class="waxscene"><div class="waxenv"><svg class="eng" viewBox="0 0 320 210" aria-hidden="true"><circle class="h" cx="160" cy="120" r="110"/><rect class="f" x="4" y="20" width="312" height="186" rx="6"/><rect class="ld" x="12" y="28" width="296" height="170" rx="4"/><path class="l" d="M4 206l124-90M316 206l-124-90"/><path class="f2 waxenv__flap" d="M4 22l156 108 156-108Z"/>' + G.spark(30, 180, 4) + G.spark(290, 180, 4) + '</svg>' +
          '<div class="waxseal"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4c6 0 8 4 13 5s9-1 12 3 1 8 3 12 6 6 6 12-4 8-5 13 1 9-3 12-8 1-12 3-6 6-12 6-8-4-13-5-9 1-12-3-1-8-3-12-6-6-6-12 4-8 5-13-1-9 3-12 8-1 12-3 6-6 12-6Z" fill="url(#gw)"/><circle cx="40" cy="40" r="23" fill="none" stroke="#F5EDE1" stroke-opacity=".35"/></svg><span class="waxseal__ico">' + G.art.icon(s.ico) + '</span></div>' +
          '<div class="waxglass" aria-hidden="true">' + G.art.icon(23, 'float') + '</div></div></div>', { cls: 'scene--wax is-lit' }) +
          '<div class="sheet result center"><p class="kicker">Lettre scellée</p><p>Ta lettre est fermée par un cachet ' + s.n.toLowerCase() + '. Elle sera à ouvrir : <b>' + esc(openLabel.toLowerCase()) + '</b>.</p>' +
          '<p>Choisis où la garder : dans tes pages secrètes (elle y restera scellée jusqu’à la date choisie, sur cet appareil), ou en image, à ranger où tu veux.</p>' +
          '<div class="row row--center"><button class="btn btn--gold" type="button" data-keepl>Conserver dans l’application</button><button class="btn btn--ghost" type="button" data-png>Télécharger ma lettre</button></div>' +
          '<p class="small muted">Astuce : ajoute un rappel dans ton agenda à la date d’ouverture, pour ne pas l’oublier.</p></div>');
        G.$('[data-keepl]', blk).addEventListener('click', function (e) {
          api.save({ id: 'd23-futur', kind: 'futur', title: 'Ma lettre à mon futur moi', text: txt, short: '', meta: { openDate: G.time.parseLocal(openDate).toISOString(), seal: s.n } });
          e.target.textContent = 'Conservée ✓'; e.target.classList.add('is-done');
        });
        G.$('[data-png]', blk).addEventListener('click', function () {
          G.cards.open({ theme: 'parchment', icon: s.ico, iconSize: 140, kicker: 'Lettre à mon futur moi · à ouvrir ' + openLabel.toLowerCase(), title: 'Écrite en décembre ' + y, body: txt, align: 'left', bodySize: 36 }, 'grimoire-lettre-futur-moi');
        });
        api.award();
      });
    }
  };

  /* =================================================================
     PORTE 24 — Le grand coffre de lumière
     ================================================================= */
  D[24] = {
    hook: 'Vingt-quatre portes plus tard, voici le grand coffre. Il t’attendait, que tu aies tout exploré ou seulement quelques pages.',
    render: function (stage, api) {
      var count = G.treasure.count() + (G.treasure.has(24) ? 0 : 1);
      stage.innerHTML = G.scene(
        '<div class="bigchest">' +
        '<div class="bigchest__rays" aria-hidden="true"></div>' +
        '<div class="bigchest__orbit" aria-hidden="true"></div>' +
        '<button type="button" class="bigchest__btn" aria-label="Ouvrir le grand coffre de lumière"><svg class="eng" viewBox="0 0 240 200" aria-hidden="true">' +
        '<g class="bc-body"><rect class="f" x="20" y="92" width="200" height="100" rx="6"/><rect class="ld" x="28" y="100" width="184" height="84" rx="4"/><path class="l" d="M60 92v100M180 92v100M54 92v100M186 92v100"/>' +
        '<rect class="f" x="102" y="88" width="36" height="42" rx="5"/><path class="fd" d="M120 100a5 5 0 0 1 3 9l2 11h-10l2-11a5 5 0 0 1 3-9Z"/>' + G.spark(40, 170, 4) + G.spark(200, 170, 4) + '</g>' +
        '<g class="bc-lid"><path class="f2" d="M20 92V70a40 40 0 0 1 40-40h120a40 40 0 0 1 40 40v22Z"/><path class="ld" d="M28 88V71a33 33 0 0 1 33-33h118a33 33 0 0 1 33 33v17"/><path class="l" d="M60 32v60M180 32v60M54 34v58M186 34v58"/>' +
        '<path class="l" d="M120 46l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z"/></g>' +
        '</svg><span class="bigchest__hint">Touche le coffre</span></button></div>', { cls: 'scene--chest' }) +
        '<div class="d24-res"></div>';
      var chest = G.$('.bigchest', stage), btn = G.$('.bigchest__btn', stage), opened = false;
      btn.addEventListener('click', function () {
        if (opened) return; opened = true;
        chest.classList.add('is-open');
        G.$('.scene', stage).classList.add('is-lit');
        G.fx.burstAt(btn, { count: 60, radius: 220, lift: 120 });
        setTimeout(function () { G.fx.burstAt(btn, { count: 40, radius: 260, lift: 140 }); }, 500);
        // les trésors s'envolent en cercle
        var orbit = G.$('.bigchest__orbit', stage);
        var html = '';
        for (var n = 1; n <= 24; n++) {
          var has = G.treasure.has(n) || n === 24;
          var a = (n - 1) / 24 * Math.PI * 2 - Math.PI / 2;
          html += '<span class="orb' + (has ? '' : ' orb--ghost') + '" style="--x:' + (Math.cos(a) * 100).toFixed(1) + ';--y:' + (Math.sin(a) * 100).toFixed(1) + ';--d:' + (n * 60) + 'ms">' + G.art.treasurePic(n) + '</span>';
        }
        orbit.innerHTML = html;
        setTimeout(function () { reveal(); }, G.motionOK() ? 2400 : 0);
      });
      function gather() {
        var lines = [];
        ['d1-cle', 'd5-intention', 'd13-bulle', 'd17-besoin', 'd22-porte', 'd7-cadeau', 'd14-defi', 'd16-sortileges', 'd6-mots', 'd19-sorciere', 'd21-etoiles'].forEach(function (id) {
          var p = G.pages.get(id);
          if (!p) return;
          var s = (p.short || '').trim();
          if (!s) return;
          if (lines.length < 5 && lines.indexOf(s) === -1) lines.push(s);
        });
        return lines;
      }
      function reveal() {
        var lines = gather();
        var who = G.name();
        var out = G.$('.d24-res', stage);
        var y = G.C.calendar.year;
        var christmas = (who ? esc(who) + ', ' : '') + 'merci d’avoir poussé ces portes avec moi. Que tu en aies ouvert trois ou vingt-quatre, chacune comptait. J’espère que ce grimoire t’a offert quelques respirations, quelques sourires, et peut-être une ou deux idées à emporter en ' + (y + 1) + '.\n\nJe te souhaite un Noël doux, lumineux, et exactement à ton image : bruyant ou paisible, en grande tablée ou en douce solitude choisie.' + '\n\nEt surtout, n’oublie pas : la magie de décembre ne s’arrête pas le 25. Elle continue partout où tu choisis de mettre un peu de lumière.';
        var fo = G.C.finalOffer || {};
        var finalOffer = fo.enabled && (fo.title || fo.text) ? '<aside class="offer appear"><div class="offer__seal" aria-hidden="true">' + G.art.icon(24) + '</div><p class="kicker">Un dernier cadeau</p>' +
          (fo.title ? '<h3 class="offer__name">' + esc(fo.title) + '</h3>' : '') + (fo.text ? G.paras(fo.text) : '') +
          (fo.promoCode ? '<p class="promo">Code : <b class="promo__code">' + esc(fo.promoCode) + '</b></p>' : '') +
          (G.hasUrl(fo.url) ? '<div class="row"><a class="btn btn--gold" href="' + esc(fo.url) + '" target="_blank" rel="noopener">' + esc(fo.buttonLabel || 'Découvrir') + '</a></div>' : '') + '</aside>'
          : (G.preview.active ? '<p class="todo">Emplacement de l’offre finale : à activer dans config.js (finalOffer).</p>' : '');
        var blk = G.addBlock(out,
          '<div class="sheet result center"><p class="kicker">' + count + ' trésor' + (count > 1 ? 's' : '') + ' sur 24</p><h2>Ton coffre de lumière</h2>' +
          '<div class="final-grid">' + Array.apply(null, Array(24)).map(function (_, i) { var n = i + 1, has = G.treasure.has(n) || n === 24; return '<span class="' + (has ? '' : 'ghost') + '" title="' + esc(G.TREASURES[i].name) + '">' + G.art.treasurePic(n) + '</span>'; }).join('') + '</div>' +
          (count < 24 ? '<p class="small muted">Les emplacements pâles t’attendent encore : les portes restent ouvertes, tu peux revenir les explorer quand tu veux.</p>' : '<p class="small">Collection complète. Chapeau bas, et chapeau pointu.</p>') +
          '</div>' +
          '<div class="sheet result"><p class="kicker center">Ta carte de lumière</p>' +
          (lines.length ? '<p class="center">Voici ce que tu as semé au fil des portes :</p><ul class="stars">' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' :
            '<p class="center">Tu n’as pas encore conservé d’intentions dans tes pages secrètes, alors le grimoire en a choisi une pour toi : <i>« Je garde un peu de lumière pour moi, même les jours gris. »</i></p>') +
          '<div class="row row--center"><button class="btn btn--gold" type="button" data-png>Télécharger ma carte de lumière</button></div></div>' +
          '<div class="sheet xmas"><div class="center">' + G.art.icon(24) + '</div><h2 class="center">Joyeux Noël</h2>' + G.paras(christmas) +
          (G.C.brand.signature ? '<p class="sign">' + esc(G.C.brand.signature) + '</p>' : '') + '</div>' +
          finalOffer +
          '<div class="row row--center"><a class="btn btn--ghost" href="#/coffre">Voir mon coffre</a><a class="btn btn--ghost" href="#/pages">Relire mes pages secrètes</a></div>');
        G.$('[data-png]', blk).addEventListener('click', function () {
          G.cards.open({
            icon: 24, kicker: 'Le grand coffre de lumière',
            title: who ? 'La carte de lumière de ' + who : 'Ma carte de lumière',
            subtitle: count + ' trésor' + (count > 1 ? 's' : '') + ' collectionné' + (count > 1 ? 's' : '') + ' en décembre ' + y,
            list: lines.length ? lines : ['Je garde un peu de lumière pour moi, même les jours gris.'],
            closing: 'Que ' + (y + 1) + ' me trouve un peu moins ordinaire, un peu plus magique.'
          }, 'grimoire-ma-carte-de-lumiere');
        });
        api.award();
      }
    }
  };
})();
