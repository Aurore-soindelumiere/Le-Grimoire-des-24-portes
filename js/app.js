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
    document.body.classList.add('in-intro');
    var COVER = 'assets/illustre/couverture.webp';
    el.innerHTML =
      '<div class="cover" style="--cover:url(' + G.art.abs(COVER) + ')">' +
      '<div class="cover__backdrop" aria-hidden="true"></div>' +
      '<div class="cover__stage">' +
      '<div class="cover__frame">' +
      '<img class="cover__img" src="' + COVER + '" width="424" height="760" alt="Le Grimoire des 24 portes. Un décembre un peu moins ordinaire, un peu plus magique." fetchpriority="high">' +
      '<span class="cover__glow cover__glow--lantern" aria-hidden="true"></span>' +
      '<span class="cover__glow cover__glow--book" aria-hidden="true"></span>' +
      '<span class="cover__shine" aria-hidden="true"></span>' +
      '<span class="cover__tw" style="left:55.5%;top:10.4%" aria-hidden="true"></span>' +
      '<span class="cover__tw" style="left:86.5%;top:9.6%;--d:-1.3s" aria-hidden="true"></span>' +
      '<span class="cover__tw" style="left:38%;top:5%;--d:-.6s;--s:.6" aria-hidden="true"></span>' +
      '<span class="cover__tw" style="left:72%;top:54%;--d:-2s;--s:.7" aria-hidden="true"></span>' +
      '</div>' +
      '<button type="button" class="btn btn--gold btn--big cover__cta">Ouvrir le grimoire</button>' +
      '</div>' +
      '<div class="cover__flash" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="welcome" hidden>' +
      '<div class="welcome__page">' +
      '<h1 class="sr-only">Le Grimoire des 24 portes</h1>' +
      '<p class="kicker">Calendrier de l’Avent ' + G.C.calendar.year + '</p>' +
      '<p class="welcome__title">Bienvenue dans<br>le grimoire</p>' +
      G.art.divider() +
      '<p class="intro__txt">Du 1er au 24 décembre, une nouvelle porte s’ouvre chaque jour. Derrière chacune : un jeu, un rituel ou une petite expérience pour réfléchir, sourire et prendre soin de toi. Chaque porte explorée dépose un trésor dans ton coffre.</p>' +
      '<form class="intro__form" autocomplete="on">' +
      '<label for="intro-name">Comment souhaites-tu que je t’appelle ? <span>(facultatif)</span></label>' +
      '<input class="field" id="intro-name" maxlength="40" autocomplete="given-name" placeholder="Ton prénom" value="' + esc(s.name) + '">' +
      '<button class="btn btn--gold btn--big" type="submit">Entrer dans le grimoire</button>' +
      '</form>' +
      '<p class="intro__note">Gratuit, sans compte ni inscription. Tout reste sur ton appareil.</p>' +
      '</div></div>';
    var cover = G.$('.cover', el), welcome = G.$('.welcome', el), cta = G.$('.cover__cta', el);
    var img = G.$('.cover__img', el);
    function ready() { cover.classList.add('is-ready'); }
    if (img.complete) ready(); else { img.addEventListener('load', ready); img.addEventListener('error', ready); setTimeout(ready, 2500); }
    var opened = false;
    function open() {
      if (opened) return; opened = true;
      cover.classList.add('is-opening');
      setTimeout(function () { G.fx.burst(window.innerWidth / 2, window.innerHeight * 0.66, { count: 60, radius: 260, lift: 120 }); }, 350);
      setTimeout(function () {
        welcome.hidden = false;
        requestAnimationFrame(function () { welcome.classList.add('is-on'); });
        cover.classList.add('is-gone');
        var f = G.$('#intro-name', el);
        if (f && window.innerWidth > 700) f.focus({ preventScroll: true });
      }, G.motionOK() ? 1150 : 0);
    }
    cta.addEventListener('click', open);
    G.$('.cover__frame', el).addEventListener('click', open);
    G.$('form', el).addEventListener('submit', function (e) {
      e.preventDefault();
      s.name = G.$('#intro-name', el).value.trim().slice(0, 40);
      s.entered = true;
      G.store.persist();
      el.classList.add('is-leaving');
      setTimeout(function () {
        el.hidden = true; el.classList.remove('is-leaving'); el.innerHTML = '';
        document.body.classList.remove('in-intro');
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
    document.body.classList.remove('in-intro');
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
     Application installable (écran d'accueil)
     --------------------------------------------------------------- */
  var ua = navigator.userAgent || '';
  G.install = {
    prompt: null,
    standalone: (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true,
    ios: /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  };
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    G.install.prompt = e;
  });
  window.addEventListener('appinstalled', function () {
    G.install.standalone = true;
    var c = document.querySelector('.install'); if (c) c.remove();
    G.toast('Le grimoire est installé sur ton écran d’accueil.');
  });
  G.doInstall = function () {
    if (G.install.standalone) { G.toast('Le grimoire est déjà installé sur cet appareil.'); return; }
    if (G.install.prompt) {
      var p = G.install.prompt; G.install.prompt = null;
      p.prompt();
      return;
    }
    var how = G.install.ios
      ? '<ol class="steps"><li>Ouvre le grimoire dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>« Sur l’écran d’accueil »</b>, puis <b>Ajouter</b>.</li></ol>'
      : '<ol class="steps"><li>Ouvre le menu de ton navigateur (les trois points, en haut à droite).</li><li>Choisis <b>« Installer l’application »</b> ou <b>« Ajouter à l’écran d’accueil »</b>.</li><li>Confirme : l’icône du grimoire apparaît avec tes autres applications.</li></ol>';
    G.modal({ title: 'Installer le grimoire', html: '<p>En deux gestes, le grimoire rejoint tes applications et s’ouvre en plein écran.</p>' + how + '<p class="small muted">Tes trésors et tes pages secrètes restent les mêmes : ils sont gardés sur ce téléphone.</p>', actions: [{ label: 'Compris', primary: true }] });
  };
  G.installCard = function (slot) {
    if (!slot || G.install.standalone) return;
    try { if (localStorage.getItem('grimoire24:install-hide')) return; } catch (e) {}
    slot.innerHTML = '<div class="install appear"><img src="icons/icon-192.png" alt="" width="52" height="52">' +
      '<div class="install__txt"><b>Garde le grimoire sur ton téléphone</b><span>Une icône sur ton écran d’accueil, et il s’ouvre en plein écran.</span></div>' +
      '<button class="btn btn--gold" type="button" data-install>Installer</button>' +
      '<button class="install__x" type="button" aria-label="Masquer ce message">×</button></div>';
    G.$('[data-install]', slot).addEventListener('click', G.doInstall);
    G.$('.install__x', slot).addEventListener('click', function () {
      try { localStorage.setItem('grimoire24:install-hide', '1'); } catch (e) {}
      slot.innerHTML = '';
    });
  };
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  /* ---------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------- */
  function boot() {
    G.store.load();
    G.$$('[data-ico]').forEach(function (s) { s.innerHTML = G.art.nav[s.getAttribute('data-ico')] || ''; });
    if (G.orn) G.orn.init();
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
