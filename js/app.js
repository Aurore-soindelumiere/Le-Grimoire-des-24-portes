/* =====================================================================
   APP — introduction, navigation, démarrage
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G, esc = G.esc;

  /* ---------------------------------------------------------------
     Introduction : ouverture du grimoire
     --------------------------------------------------------------- */
  function intro() {
    var el = document.getElementById('intro');
    var s = G.store.state;
    G.$('#topbar').hidden = true; G.$('#nav').hidden = true;
    document.getElementById('main').innerHTML = '';
    el.hidden = false;
    el.innerHTML =
      '<div class="intro__stage">' +
      '<div class="tome">' +
      '<div class="tome__page">' +
      '<p class="kicker">Calendrier de l’Avent ' + G.C.calendar.year + '</p>' +
      '<h1 class="intro__title">Le Grimoire<br><em>des</em> 24 portes</h1>' +
      '<p class="intro__sub">Un décembre un peu moins ordinaire, un peu plus magique.</p>' +
      G.art.divider() +
      '<p class="intro__txt">Du 1er au 24 décembre, une nouvelle porte s’ouvre chaque jour. Derrière chacune : un jeu, un rituel ou une petite expérience pour réfléchir, sourire et prendre soin de toi. Chaque porte explorée dépose un trésor dans ton coffre.</p>' +
      '<form class="intro__form" autocomplete="on">' +
      '<label for="intro-name">Comment souhaites-tu que je t’appelle ? <span>(facultatif)</span></label>' +
      '<input class="field" id="intro-name" maxlength="40" autocomplete="given-name" placeholder="Ton prénom" value="' + esc(s.name) + '">' +
      '<button class="btn btn--gold btn--big" type="submit">Entrer dans le grimoire</button>' +
      '</form>' +
      '<p class="intro__note">Gratuit, sans compte ni inscription. Tout reste sur ton appareil.</p>' +
      '</div>' +
      '<button type="button" class="tome__cover" aria-label="Ouvrir le grimoire">' +
      '<span class="tome__coverin">' +
      '<span class="tome__orn">' + G.art.icon(11) + '</span>' +
      '<span class="tome__ctitle">Le Grimoire<br><em>des</em> 24 portes</span>' +
      '<span class="tome__hint">Toucher pour ouvrir</span>' +
      '</span></button>' +
      '</div></div>';
    var tome = G.$('.tome', el), cover = G.$('.tome__cover', el);
    var opened = false;
    function open() {
      if (opened) return; opened = true;
      tome.classList.add('is-open');
      setTimeout(function () { G.fx.burstAt(G.$('.tome__page', el), { count: 46, radius: 220, lift: 80 }); }, 500);
      setTimeout(function () { var f = G.$('#intro-name', el); if (f && window.innerWidth > 700) f.focus({ preventScroll: true }); }, 1400);
    }
    cover.addEventListener('click', open);
    setTimeout(open, G.motionOK() ? 1600 : 0);
    G.$('form', el).addEventListener('submit', function (e) {
      e.preventDefault();
      s.name = G.$('#intro-name', el).value.trim().slice(0, 40);
      s.entered = true;
      G.store.persist();
      el.classList.add('is-leaving');
      setTimeout(function () {
        el.hidden = true; el.classList.remove('is-leaving'); el.innerHTML = '';
        if (!G.store.isPersistent()) G.toast('Attention : ton navigateur ne permet pas de sauvegarder ta progression.');
        if (location.hash === '#/portes') G.router(); else location.hash = '#/portes';
      }, G.motionOK() ? 600 : 0);
    });
  }

  /* ---------------------------------------------------------------
     Routeur
     --------------------------------------------------------------- */
  var TITLES = { portes: 'Les 24 portes', coffre: 'Mon coffre magique', pages: 'Mes pages secrètes', boutique: 'La boutique enchantée', foyer: 'Le Grimoire de mon foyer', donnees: 'Mes données' };
  G.router = function () {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/');
    var route = parts[0] || 'portes';
    var s = G.store.state;
    G.stopCountdowns(); G.stopFoyer();
    if (route === 'intro' || !s.entered) { intro(); return; }
    var introEl = document.getElementById('intro');
    if (!introEl.hidden) { introEl.hidden = true; introEl.innerHTML = ''; }
    G.$('#topbar').hidden = false; G.$('#nav').hidden = false;
    var main = document.getElementById('main');
    var navKey = route === 'porte' ? 'portes' : route;
    G.$$('#nav a').forEach(function (a) {
      var on = a.getAttribute('data-nav') === navKey;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (route === 'porte') {
      var n = parseInt(parts[1], 10);
      document.title = 'Porte ' + n + ' · Le Grimoire des 24 portes';
      G.views.porte(main, n);
    } else if (G.views[route]) {
      document.title = TITLES[route] + ' · Le Grimoire des 24 portes';
      G.views[route](main);
    } else {
      location.replace('#/portes'); return;
    }
    window.scrollTo(0, 0);
    try { main.focus({ preventScroll: true }); } catch (e) {}
  };

  G.updateNav = function () {
    var c = G.treasure.count();
    var b = document.getElementById('nav-count');
    if (b) { b.textContent = c ? c : ''; b.hidden = !c; }
  };

  /* ---------------------------------------------------------------
     Barre de prévisualisation (uniquement en local)
     --------------------------------------------------------------- */
  function previewBar() {
    if (!G.preview.active) return;
    var bar = document.getElementById('preview-bar');
    var q = new URLSearchParams(location.search);
    bar.hidden = false;
    document.body.classList.add('has-preview');
    bar.innerHTML =
      '<strong>Prévisualisation locale</strong>' +
      '<span>' + (G.preview.unlockAll ? 'Toutes les portes sont débloquées' : 'Date simulée : ' + esc(G.preview.simulated)) + '</span>' +
      '<form><label class="sr-only" for="pv-d">Date simulée</label><input type="date" id="pv-d" min="' + G.C.calendar.year + '-11-01" max="' + (G.C.calendar.year + 1) + '-01-31" value="' + esc((q.get('date') || '').slice(0, 10)) + '">' +
      '<button type="submit">Simuler cette date</button>' +
      '<button type="button" data-all>Tout débloquer</button>' +
      '<button type="button" data-out>Quitter</button></form>';
    G.$('form', bar).addEventListener('submit', function (e) {
      e.preventDefault();
      var d = G.$('#pv-d', bar).value;
      if (!d) return;
      location.href = location.pathname + '?preview=1&date=' + d + location.hash;
    });
    G.$('[data-all]', bar).addEventListener('click', function () { location.href = location.pathname + '?preview=1' + location.hash; });
    G.$('[data-out]', bar).addEventListener('click', function () { location.href = location.pathname + location.hash; });
  }

  /* ---------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------- */
  function boot() {
    G.store.load();
    G.$$('[data-ico]').forEach(function (s) { s.innerHTML = G.art.nav[s.getAttribute('data-ico')] || ''; });
    G.ambient.init();
    G.applyMotion();
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.addEventListener) mq.addEventListener('change', G.applyMotion);
    }
    previewBar();
    G.updateNav();
    window.addEventListener('hashchange', G.router);
    // rafraîchit le calendrier à minuit (si la page reste ouverte)
    var lastKey = G.time.key();
    setInterval(function () {
      var k = G.time.key();
      if (k !== lastKey) { lastKey = k; var h = location.hash; if (!h || h === '#/portes' || h === '#/') G.router(); }
    }, 30000);
    G.router();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
