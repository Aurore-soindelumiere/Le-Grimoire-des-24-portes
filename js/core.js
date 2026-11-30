/* =====================================================================
   CORE — utilitaires, sauvegarde locale, dates, effets, fenêtres
   ===================================================================== */
(function () {
  'use strict';
  var G = (window.G = window.G || {});
  var C = (G.C = window.GRIMOIRE_CONFIG || {});
  C.calendar = C.calendar || { year: 2026, month: 12, timeZone: 'Europe/Paris' };
  C.offers = C.offers || {};
  C.brand = C.brand || {};

  /* ---------------------------------------------------------------
     Petits outils
     --------------------------------------------------------------- */
  G.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  G.nl2br = function (s) { return G.esc(s).replace(/\n/g, '<br>'); };
  G.paras = function (s) {
    return String(s || '').split(/\n\s*\n/).filter(Boolean).map(function (p) { return '<p>' + G.nl2br(p.trim()) + '</p>'; }).join('');
  };
  G.$ = function (sel, root) { return (root || document).querySelector(sel); };
  G.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  G.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  G.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  G.hasUrl = function (u) { return typeof u === 'string' && /^(https?:|mailto:|tel:)/i.test(u.trim()); };
  G.motionOK = function () { return !document.documentElement.classList.contains('rm'); };
  G.wait = function (ms) { return new Promise(function (r) { setTimeout(r, G.motionOK() ? ms : Math.min(ms, 40)); }); };
  G.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  G.name = function () { return (G.store.state.name || '').trim(); };
  /* « Prénom, » ou rien */
  G.hi = function (sep) { var n = G.name(); return n ? G.esc(n) + (sep == null ? ', ' : sep) : ''; };
  G.cap = function (s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
  G.fmtDate = function (iso) {
    try { return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: C.calendar.timeZone }); }
    catch (e) { return ''; }
  };

  /* ---------------------------------------------------------------
     Sauvegarde locale (localStorage)
     --------------------------------------------------------------- */
  var KEY = 'grimoire24:v1';
  var S = null;
  var persistent = true;
  function fresh() {
    return { v: 1, name: '', entered: false, visited: {}, treasures: {}, pages: {}, settings: { motion: 'auto' }, firstVisit: new Date().toISOString() };
  }
  function normalize(d) {
    var s = fresh();
    if (d && typeof d === 'object') {
      if (typeof d.name === 'string') s.name = d.name.slice(0, 40);
      s.entered = !!d.entered;
      ['visited', 'treasures', 'pages', 'settings'].forEach(function (k) {
        if (d[k] && typeof d[k] === 'object') s[k] = d[k];
      });
      if (d.firstVisit) s.firstVisit = d.firstVisit;
    }
    if (!s.settings.motion) s.settings.motion = 'auto';
    return s;
  }
  G.store = {
    load: function () {
      try {
        var raw = window.localStorage.getItem(KEY);
        S = normalize(raw ? JSON.parse(raw) : null);
        window.localStorage.setItem(KEY + ':test', '1');
        window.localStorage.removeItem(KEY + ':test');
      } catch (e) { persistent = false; S = S || fresh(); }
      return S;
    },
    get state() { return S || this.load(); },
    persist: function () {
      try { window.localStorage.setItem(KEY, JSON.stringify(S)); persistent = true; }
      catch (e) { persistent = false; }
    },
    isPersistent: function () { return persistent; },
    reset: function () {
      try { window.localStorage.removeItem(KEY); } catch (e) {}
      S = fresh();
    },
    exportJSON: function () {
      var data = JSON.parse(JSON.stringify(S));
      data.exportedAt = new Date().toISOString();
      data.app = 'Le Grimoire des 24 portes';
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      G.download(blob, 'grimoire-24-portes-mes-donnees.json');
    },
    importJSON: function (text) {
      var d = JSON.parse(text);
      if (!d || typeof d !== 'object' || !d.treasures) throw new Error('format');
      S = normalize(d);
      this.persist();
    }
  };

  /* ---------------------------------------------------------------
     Pages secrètes
     --------------------------------------------------------------- */
  G.pages = {
    all: function () {
      var p = G.store.state.pages;
      return Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) {
        return (a.day - b.day) || String(a.createdAt).localeCompare(String(b.createdAt));
      });
    },
    get: function (id) { return G.store.state.pages[id] || null; },
    save: function (o, silent) {
      var p = G.store.state.pages;
      var now = new Date().toISOString();
      var prev = p[o.id];
      p[o.id] = {
        id: o.id, day: o.day || 0, kind: o.kind || 'note', title: o.title || 'Page',
        text: String(o.text || ''), short: o.short || '', meta: o.meta || {},
        createdAt: prev ? prev.createdAt : now, updatedAt: now
      };
      G.store.persist();
      if (!silent) G.toast('Conservé dans tes pages secrètes.');
      return p[o.id];
    },
    update: function (id, text) {
      var it = G.store.state.pages[id];
      if (!it) return;
      it.text = String(text || '');
      it.updatedAt = new Date().toISOString();
      G.store.persist();
    },
    remove: function (id) { delete G.store.state.pages[id]; G.store.persist(); }
  };

  /* ---------------------------------------------------------------
     Dates — heure de Paris
     --------------------------------------------------------------- */
  var TZ = C.calendar.timeZone || 'Europe/Paris';
  var fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  function parts(date) {
    var o = {};
    fmt.formatToParts(date).forEach(function (p) { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
    if (o.hour === 24) o.hour = 0;
    return o;
  }
  /* Heure « murale » de Paris -> instant réel */
  function zoned(y, m, d, h, mi) {
    var target = Date.UTC(y, m - 1, d, h || 0, mi || 0, 0);
    var guess = target;
    for (var i = 0; i < 3; i++) {
      var p = parts(new Date(guess));
      var asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      guess += target - asUTC;
    }
    return new Date(guess);
  }
  function parseLocal(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(String(str || ''));
    if (!m) return null;
    return zoned(+m[1], +m[2], +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0);
  }
  var simOffset = 0;
  G.time = {
    parts: parts, zoned: zoned, parseLocal: parseLocal,
    now: function () { return new Date(Date.now() + simOffset); },
    simulate: function (date) { simOffset = date ? date.getTime() - Date.now() : 0; },
    key: function (date) { var p = parts(date || G.time.now()); return p.year * 10000 + p.month * 100 + p.day; },
    doorKey: function (n) { return C.calendar.year * 10000 + C.calendar.month * 100 + n; },
    doorDate: function (n) { return zoned(C.calendar.year, C.calendar.month, n, 0, 0); },
    isOpen: function (n) {
      if (G.preview.unlockAll) return true;
      return G.time.key() >= G.time.doorKey(n);
    },
    openCount: function () { var c = 0; for (var i = 1; i <= 24; i++) if (G.time.isOpen(i)) c++; return c; },
    /* numéro de la porte du jour (1-24) ou null */
    today: function () {
      var k = G.time.key();
      for (var i = 1; i <= 24; i++) if (k === G.time.doorKey(i)) return i;
      return null;
    },
    phase: function () {
      var k = G.time.key();
      if (k < G.time.doorKey(1)) return 'before';
      if (k > G.time.doorKey(24)) return 'after';
      return 'during';
    },
    countdown: function (target) {
      var ms = Math.max(0, target.getTime() - G.time.now().getTime());
      var s = Math.floor(ms / 1000);
      return { ms: ms, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    },
    doorLabel: function (n) { return (n === 1 ? '1er' : n) + ' décembre'; }
  };

  /* ---------------------------------------------------------------
     Mode prévisualisation (local uniquement)
     --------------------------------------------------------------- */
  G.preview = { active: false, unlockAll: false, simulated: null };
  (function () {
    var cfg = C.preview || {};
    if (!cfg.enabled) return;
    var local = location.protocol === 'file:' || (cfg.allowedHosts || []).indexOf(location.hostname) !== -1;
    if (!local) return;
    var q = new URLSearchParams(location.search);
    if (!q.has('preview') || q.get('preview') === '0') return;
    G.preview.active = true;
    var d = q.get('date');
    if (d) {
      var date = parseLocal(d.length === 10 ? d + 'T09:00' : d);
      if (date) { G.time.simulate(date); G.preview.simulated = d; }
    } else {
      G.preview.unlockAll = true;
    }
    if (q.get('unlock') === '1') G.preview.unlockAll = true;
  })();

  /* ---------------------------------------------------------------
     Mouvement réduit
     --------------------------------------------------------------- */
  G.applyMotion = function () {
    var pref = G.store.state.settings.motion;
    var sys = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var reduce = pref === 'off' || (pref === 'auto' && sys);
    document.documentElement.classList.toggle('rm', reduce);
    if (G.ambient) G.ambient.toggle(!reduce);
  };

  /* ---------------------------------------------------------------
     Téléchargement
     --------------------------------------------------------------- */
  G.download = function (blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  };

  /* ---------------------------------------------------------------
     Toast
     --------------------------------------------------------------- */
  var toastTimer = null;
  G.toast = function (msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 3200);
  };

  /* ---------------------------------------------------------------
     Fenêtre modale
     --------------------------------------------------------------- */
  G.modal = function (o) {
    var root = document.getElementById('overlay-root');
    var wrap = document.createElement('div');
    wrap.className = 'modal' + (o.className ? ' ' + o.className : '');
    wrap.innerHTML =
      '<div class="modal__backdrop" data-close></div>' +
      '<div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="mt-' + (o.id || 'x') + '">' +
      '<button class="modal__x" type="button" data-close aria-label="Fermer">×</button>' +
      (o.title ? '<h2 class="modal__title" id="mt-' + (o.id || 'x') + '">' + o.title + '</h2>' : '') +
      '<div class="modal__body">' + (o.html || '') + '</div>' +
      '<div class="modal__actions"></div></div>';
    var actions = wrap.querySelector('.modal__actions');
    var lastFocus = document.activeElement;
    function close() {
      wrap.classList.remove('is-on');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { wrap.remove(); }, 250);
      if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
      if (o.onClose) o.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    (o.actions || []).forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (a.primary ? 'btn--gold' : a.danger ? 'btn--danger' : 'btn--ghost');
      b.textContent = a.label;
      b.addEventListener('click', function () { var r = a.onClick ? a.onClick(wrap) : null; if (r !== false) close(); });
      actions.appendChild(b);
    });
    if (!(o.actions || []).length) actions.remove();
    G.$$('[data-close]', wrap).forEach(function (el) { el.addEventListener('click', close); });
    document.addEventListener('keydown', onKey);
    root.appendChild(wrap);
    requestAnimationFrame(function () { wrap.classList.add('is-on'); var f = wrap.querySelector('.modal__x'); if (f) f.focus(); });
    return { el: wrap, close: close };
  };

  G.confirm = function (title, html, okLabel, danger) {
    return new Promise(function (res) {
      var done = false;
      G.modal({
        title: title, html: html,
        actions: [
          { label: 'Annuler', onClick: function () { done = true; res(false); } },
          { label: okLabel || 'Confirmer', primary: !danger, danger: !!danger, onClick: function () { done = true; res(true); } }
        ],
        onClose: function () { if (!done) res(false); }
      });
    });
  };

  /* ---------------------------------------------------------------
     Effets : éclats de poussière dorée
     --------------------------------------------------------------- */
  G.fx = {
    burst: function (x, y, opts) {
      if (!G.motionOK()) return;
      opts = opts || {};
      var n = opts.count || 26;
      var layer = document.createElement('div');
      layer.className = 'burst';
      layer.style.left = x + 'px'; layer.style.top = y + 'px';
      for (var i = 0; i < n; i++) {
        var p = document.createElement('i');
        var a = Math.random() * Math.PI * 2;
        var r = (opts.radius || 120) * (0.35 + Math.random() * 0.75);
        p.style.setProperty('--x', Math.cos(a) * r + 'px');
        p.style.setProperty('--y', (Math.sin(a) * r - (opts.lift || 30)) + 'px');
        p.style.setProperty('--d', (600 + Math.random() * 700) + 'ms');
        p.style.setProperty('--s', (0.5 + Math.random() * 1.2).toFixed(2));
        layer.appendChild(p);
      }
      document.body.appendChild(layer);
      setTimeout(function () { layer.remove(); }, 1600);
    },
    burstAt: function (el, opts) {
      if (!el) return;
      var r = el.getBoundingClientRect();
      G.fx.burst(r.left + r.width / 2, r.top + r.height / 2, opts);
    }
  };

  /* ---------------------------------------------------------------
     Particules d'ambiance (canvas plein écran, très léger)
     --------------------------------------------------------------- */
  G.ambient = (function () {
    /* Neige qui tombe doucement + quelques poussières d'or qui montent */
    var cv, ctx, flakes = [], raf = null, on = false, w = 0, h = 0, dpr = 1, t = 0;
    function resize() {
      if (!cv) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(110, (w * h) / 7000));
      flakes = [];
      for (var i = 0; i < count; i++) flakes.push(make(true, i));
    }
    function make(rand, i) {
      var gold = (i || 0) % 9 === 0;
      var depth = Math.random();
      return {
        gold: gold, x: Math.random() * w, y: rand ? Math.random() * h : (gold ? h + 10 : -10),
        r: gold ? 0.6 + Math.random() * 1.2 : 0.6 + depth * 2.6,
        v: gold ? -(0.15 + Math.random() * 0.3) : 0.25 + depth * 0.9,
        sway: 0.3 + Math.random() * 0.9, ph: Math.random() * 6.28,
        o: gold ? 0.3 + Math.random() * 0.5 : 0.35 + depth * 0.55
      };
    }
    function tick() {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v; f.x += Math.sin(t * 2 + f.ph) * f.sway * 0.35 + 0.08;
        if (f.y > h + 12 || f.y < -14 || f.x > w + 12) { flakes[i] = f = make(false, f.gold ? 0 : 1); if (!f.gold) f.x = Math.random() * w; }
        ctx.beginPath();
        if (f.gold) {
          ctx.fillStyle = 'rgba(246,215,154,' + (f.o * (0.6 + 0.4 * Math.sin(t * 5 + f.ph))).toFixed(3) + ')';
        } else {
          ctx.fillStyle = 'rgba(255,252,246,' + f.o.toFixed(3) + ')';
        }
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (raf || !on || document.hidden) return; raf = requestAnimationFrame(tick); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    return {
      init: function () {
        cv = document.getElementById('ambient');
        if (!cv || !cv.getContext) return;
        ctx = cv.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      },
      toggle: function (v) {
        on = v;
        if (!ctx) return;
        if (v) start(); else { stop(); ctx.clearRect(0, 0, w, h); }
      }
    };
  })();

  /* ---------------------------------------------------------------
     Trésors
     --------------------------------------------------------------- */
  G.treasure = {
    has: function (n) { return !!G.store.state.treasures[n]; },
    count: function () { return Object.keys(G.store.state.treasures).filter(function (k) { return +k >= 1 && +k <= 24; }).length; },
    award: function (n) {
      if (G.treasure.has(n)) return Promise.resolve(false);
      G.store.state.treasures[n] = new Date().toISOString();
      G.store.persist();
      if (G.updateNav) G.updateNav();
      return G.treasure.show(n, true);
    },
    show: function (n, isNew) {
      return new Promise(function (resolve) {
        var t = G.TREASURES[n - 1];
        var root = document.getElementById('overlay-root');
        var el = document.createElement('div');
        el.className = 'gain';
        el.innerHTML =
          '<div class="gain__rays" aria-hidden="true"></div>' +
          '<div class="gain__box" role="dialog" aria-modal="true" aria-labelledby="gain-t">' +
          '<p class="kicker">' + (isNew ? 'Nouveau trésor' : 'Trésor de la porte ' + n) + '</p>' +
          '<div class="gain__icon"><span class="gain__halo"></span>' + G.art.treasurePic(n) + '</div>' +
          '<h2 id="gain-t">' + G.esc(t.name) + '</h2>' +
          '<p class="gain__meaning">' + G.esc(t.meaning) + '</p>' +
          '<button class="btn btn--gold" type="button">' + (isNew ? 'Le ranger dans mon coffre' : 'Fermer') + '</button>' +
          '</div>';
        root.appendChild(el);
        requestAnimationFrame(function () { el.classList.add('is-on'); });
        var icon = el.querySelector('.gain__icon');
        setTimeout(function () { G.fx.burstAt(icon, { count: 40, radius: 170 }); }, 350);
        var btn = el.querySelector('button');
        setTimeout(function () { btn.focus(); }, 400);
        btn.addEventListener('click', function () {
          var target = document.querySelector('[data-nav="coffre"] .nav__ico');
          var nav = document.getElementById('nav');
          if (isNew && target && G.motionOK() && nav && !nav.hidden) {
            var a = icon.getBoundingClientRect(), b = target.getBoundingClientRect();
            var fly = icon.cloneNode(true);
            fly.className = 'gain__fly';
            fly.style.left = a.left + 'px'; fly.style.top = a.top + 'px';
            fly.style.width = a.width + 'px'; fly.style.height = a.height + 'px';
            document.body.appendChild(fly);
            el.classList.add('is-leaving');
            requestAnimationFrame(function () {
              fly.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,' + (b.top + b.height / 2 - a.top - a.height / 2) + 'px) scale(.18)';
              fly.style.opacity = '.4';
            });
            setTimeout(function () {
              fly.remove();
              target.parentNode.classList.add('is-ping');
              setTimeout(function () { target.parentNode.classList.remove('is-ping'); }, 900);
            }, 820);
          }
          el.classList.remove('is-on');
          setTimeout(function () { el.remove(); resolve(true); }, 300);
        });
      });
    }
  };
})();
