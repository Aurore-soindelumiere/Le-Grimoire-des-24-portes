/* =====================================================================
   ORNEMENTS — houx, laurier, triple lune, lanternes, coins dorés
   Dessinés en SVG pour rester nets à toutes les tailles, dans l'esprit
   de la planche de direction artistique.
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G;

  var GOLD = '<linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE7B8"/><stop offset=".5" stop-color="#D9B47E"/><stop offset="1" stop-color="#9C6A3A"/></linearGradient>';
  function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }

  /* Feuille de houx (pointes), centrée sur 0,0, longueur ~18 */
  var HOLLY = 'M0 0C3-3 5-2 7-5C8-2 11-2 13-4C13-1 15 1 18 0C15 1 13 3 13 4C11 2 8 2 7 5C5 2 3 3 0 0Z';

  function sprig(x, y, rot, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="' + HOLLY + '" fill="#3f5a3c" stroke="#26391f" stroke-width=".5"/>' +
      '<path d="M1 0H16" stroke="#9fb48a" stroke-width=".45" opacity=".8"/></g>';
  }
  function needles(x1, y1, x2, y2, n, len) {
    var s = '';
    for (var i = 0; i <= n; i++) {
      var t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      var a = Math.atan2(y2 - y1, x2 - x1);
      [-1, 1].forEach(function (k) {
        var b = a + k * 0.9;
        s += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (Math.cos(b) * len).toFixed(1) + ' ' + (Math.sin(b) * len).toFixed(1) + '"/>';
      });
    }
    return '<g stroke="#2f4a33" stroke-width="1.1" stroke-linecap="round">' + s + '</g>';
  }
  function berries(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#a2261f"/><circle cx="' + (x + 4) + '" cy="' + (y + 1.5) + '" r="2.4" fill="#8c1d18"/><circle cx="' + (x + 1.5) + '" cy="' + (y + 4) + '" r="2.3" fill="#b3342a"/>' +
      '<circle cx="' + (x - .8) + '" cy="' + (y - .9) + '" r=".8" fill="#fff" opacity=".7"/>';
  }

  /* Guirlande répétable (tuile 160 × 44) */
  function garlandTile() {
    var w = 160;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="44" viewBox="0 0 ' + w + ' 44"><defs>' + GOLD + '</defs>' +
      '<path d="M0 8Q40 30 80 22T160 8" fill="none" stroke="#3a2a18" stroke-width="2"/>' +
      needles(0, 9, 80, 22, 22, 7) + needles(80, 22, 160, 9, 22, 7) +
      sprig(20, 18, 20) + sprig(52, 24, -25, .95) + sprig(96, 23, 205, .95) + sprig(130, 16, 160) +
      sprig(70, 22, 70, .9) + sprig(110, 20, 110, .9) +
      berries(76, 21) + berries(30, 18) + berries(138, 13) +
      '<circle cx="80" cy="31" r="4.2" fill="url(#og)"/><path d="M80 26.5v-3" stroke="#9C6A3A" stroke-width="1"/><circle cx="78.6" cy="29.6" r="1.2" fill="#fff" opacity=".7"/>' +
      '</svg>';
    return uri(svg);
  }

  /* Coin doré (fleuron) — 4 orientations */
  function corner(rot) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 70 70"><defs>' + GOLD + '</defs><g transform="rotate(' + rot + ' 35 35)" fill="none" stroke="url(#og)" stroke-width="1.3" stroke-linecap="round">' +
      '<path d="M6 64V20Q6 6 20 6H64"/><path d="M12 64V24Q12 12 24 12H64" stroke-width=".6" opacity=".7"/>' +
      '<path d="M18 18c8 0 12 4 12 12M18 18c0 8 4 12 12 12" />' +
      '<path d="M30 6c3 4 3 7 0 10-3-3-3-6 0-10ZM6 30c4 3 7 3 10 0-3-3-6-3-10 0Z" fill="url(#og)" stroke="none"/>' +
      '<circle cx="18" cy="18" r="2.4" fill="url(#og)" stroke="none"/>' +
      '<path d="M44 6c0 3 2 5 5 5M6 44c3 0 5 2 5 5" opacity=".8"/></g></svg>';
    return uri(svg);
  }

  /* Rameau de laurier doré + triple lune (séparateur des titres) */
  function laurel(dir) {
    var LEAF = 'M0 0Q6.5-4.6 14 0Q6.5 4.6 0 0Z';
    var g = '<g transform="' + (dir < 0 ? 'translate(260 0) scale(-1 1)' : '') + '">' +
      '<path d="M8 21Q50 17 100 21" fill="none" stroke="url(#og)" stroke-width="1.3" stroke-linecap="round"/>';
    for (var i = 0; i < 6; i++) {
      var x = 16 + i * 13.5, y = 20.6 - i * .25;
      g += '<path d="' + LEAF + '" transform="translate(' + x + ' ' + y + ') rotate(-32)" fill="url(#og)"/>' +
        '<path d="' + LEAF + '" transform="translate(' + (x + 5) + ' ' + (y + .6) + ') rotate(30)" fill="url(#og)"/>';
    }
    g += '<path d="' + LEAF + '" transform="translate(96 20.5) rotate(-4)" fill="url(#og)"/>';
    return g + '<circle cx="7" cy="21" r="2.2" fill="url(#og)"/></g>';
  }
  var MOONS = '<path d="M123 10A11 11 0 1 0 123 32A14.5 14.5 0 0 1 123 10Z" fill="url(#og)"/>' +
    '<circle cx="130" cy="21" r="8" fill="url(#og)"/><circle cx="130" cy="21" r="5.4" fill="none" stroke="#FBE7B8" stroke-width=".7" opacity=".8"/>' +
    '<path d="M137 10A11 11 0 1 1 137 32A14.5 14.5 0 0 0 137 10Z" fill="url(#og)"/>';

  /* Lanterne (style planche) */
  function lanternSVG() {
    return '<svg class="lantern__svg" viewBox="0 0 40 78" aria-hidden="true"><defs>' + GOLD.replace('id="og"', 'id="lg"') + '<radialGradient id="lglow"><stop offset="0" stop-color="#FFF4D2"/><stop offset=".5" stop-color="#F6C46A" stop-opacity=".8"/><stop offset="1" stop-color="#F6C46A" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="20" cy="6" r="4.2" fill="none" stroke="url(#lg)" stroke-width="1.6"/>' +
      '<path d="M12 18L20 10L28 18Z" fill="url(#lg)"/><rect x="9" y="18" width="22" height="4" rx="1.5" fill="url(#lg)"/>' +
      '<rect x="11" y="22" width="18" height="34" rx="2" fill="#3a2414" stroke="url(#lg)" stroke-width="1.4"/>' +
      '<rect x="13" y="24" width="14" height="30" rx="1" fill="#ffe3a3" opacity=".22"/>' +
      '<ellipse class="lantern__glow" cx="20" cy="40" rx="11" ry="14" fill="url(#lglow)"/>' +
      '<path class="lantern__flame" d="M20 33c3 4 3 7 0 9-3-2-3-5 0-9Z" fill="#FFF1C4"/>' +
      '<rect x="18" y="42" width="4" height="9" rx="1" fill="#F5EDE1"/>' +
      '<path d="M15 22v34M25 22v34" stroke="url(#lg)" stroke-width="1"/>' +
      '<path d="M8 56h24l-3 6H11Z" fill="url(#lg)"/><path d="M14 62h12l-2 8h-8Z" fill="url(#lg)"/>' +
      '</svg>';
  }

  G.orn = {
    divider: function () {
      return '<svg class="laurel" viewBox="0 0 260 42" aria-hidden="true"><defs>' + GOLD + '</defs>' + laurel(1) + MOONS + laurel(-1) + '</svg>';
    },
    lantern: function (cls) { return '<span class="lantern ' + (cls || '') + '" aria-hidden="true">' + lanternSVG() + '</span>'; },
    init: function () {
      var r = document.documentElement.style;
      r.setProperty('--garland', garlandTile());
      r.setProperty('--noise', uri('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .28  0 0 0 0 .16  0 0 0 .11 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>'));
      r.setProperty('--snowcap', uri('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="26" viewBox="0 0 120 26"><path d="M0 26V14C6 8 12 12 18 9S30 4 36 10 46 13 54 8 66 5 72 11 84 12 90 7 104 6 110 11 118 10 120 9V26Z" fill="#fffdf8"/><path d="M0 18C10 15 20 19 30 16S50 13 60 17 80 19 92 15 112 14 120 16" fill="none" stroke="#e3e8ef" stroke-width="1.2" opacity=".8"/></svg>'));
      r.setProperty('--c-tl', corner(0));
      r.setProperty('--c-tr', corner(90));
      r.setProperty('--c-br', corner(180));
      r.setProperty('--c-bl', corner(270));
    }
  };
  /* Le séparateur des titres devient le laurier à triple lune */
  G.art.divider = G.orn.divider;
})();
