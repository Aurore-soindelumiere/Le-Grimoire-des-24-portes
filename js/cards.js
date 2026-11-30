/* =====================================================================
   CARTES PNG — génération d'images partageables avec Canvas
   ===================================================================== */
(function () {
  'use strict';
  var G = window.G;
  var W = 1080, PAD = 120;
  var SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
  var SANS = '"Jost", "Helvetica Neue", Arial, sans-serif';

  var THEMES = {
    night: { bg: '#22160F', text: '#F5EDE1', soft: '#E6C79A', accent: '#D9B47E', title: '#E6C79A', line: 'rgba(217,180,126,' },
    parchment: { bg: '#FBF6EE', text: '#4A3022', soft: '#7a5536', accent: '#A87443', title: '#4A3022', line: 'rgba(168,116,67,' }
  };

  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var all = Promise.all([
      document.fonts.load('600 72px "Cormorant Garamond"'),
      document.fonts.load('500 40px "Cormorant Garamond"'),
      document.fonts.load('italic 400 40px "Cormorant Garamond"'),
      document.fonts.load('500 26px "Jost"')
    ]).catch(function () {});
    return Promise.race([all, new Promise(function (r) { setTimeout(r, 2500); })]);
  }

  function loadImg(svg) {
    return new Promise(function (res) {
      if (!svg) return res(null);
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { res(null); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  function wrap(ctx, text, maxW) {
    var out = [];
    String(text || '').split('\n').forEach(function (para) {
      var words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(''); return; }
      var line = '';
      words.forEach(function (w) {
        var test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) { out.push(line); line = w; }
        else line = test;
        // mot trop long : on le coupe
        while (ctx.measureText(line).width > maxW && line.length > 4) {
          var cut = line.length - 1;
          while (cut > 1 && ctx.measureText(line.slice(0, cut) + '-').width > maxW) cut--;
          out.push(line.slice(0, cut) + '-'); line = line.slice(cut);
        }
      });
      if (line) out.push(line);
    });
    return out;
  }

  function spaced(ctx, text, x, y, sp, align) {
    var chars = String(text).split('');
    var w = chars.reduce(function (s, c) { return s + ctx.measureText(c).width + sp; }, -sp);
    var cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    var prev = ctx.textAlign; ctx.textAlign = 'left';
    chars.forEach(function (c) { ctx.fillText(c, cx, y); cx += ctx.measureText(c).width + sp; });
    ctx.textAlign = prev;
  }

  function star(ctx, x, y, r, color) {
    var k = r * 0.22;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + k, y - k); ctx.lineTo(x + r, y); ctx.lineTo(x + k, y + k);
    ctx.lineTo(x, y + r); ctx.lineTo(x - k, y + k); ctx.lineTo(x - r, y); ctx.lineTo(x - k, y - k);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  }

  function divider(ctx, y, t, w) {
    w = w || 360;
    var x = W / 2;
    ctx.strokeStyle = t.line + '.9)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - 26, y); ctx.moveTo(x + 26, y); ctx.lineTo(x + w / 2, y); ctx.stroke();
    star(ctx, x, y, 14, t.accent);
    ctx.beginPath(); ctx.arc(x - w / 2, y, 3, 0, 7); ctx.arc(x + w / 2, y, 3, 0, 7); ctx.fillStyle = t.accent; ctx.fill();
  }

  /* Mise en page : on mesure puis on dessine */
  function layout(ctx, o, t) {
    var ops = [], y = 0, maxW = W - PAD * 2, align = o.align || 'center';
    function push(op) { ops.push(op); }
    y += 150;
    if (o.iconImg) {
      var s0 = o.iconSize || 210, ratio = o.iconRatio || (o.iconSvg ? 1 : 180 / 160);
      push({ k: 'img', img: o.iconImg, y: y, s: s0, h: s0 * ratio });
      y += s0 * ratio + 46;
    }
    if (o.kicker) { push({ k: 'kicker', text: o.kicker.toUpperCase(), y: y + 26 }); y += 70; }
    if (o.title) {
      ctx.font = '600 ' + (o.titleSize || 76) + 'px ' + SERIF;
      var tl = wrap(ctx, o.title, maxW);
      var lh = (o.titleSize || 76) * 1.08;
      push({ k: 'text', font: ctx.font, color: t.title, lines: tl, y: y + lh * 0.8, lh: lh, align: 'center' });
      y += tl.length * lh + 26;
    }
    if (o.subtitle) {
      ctx.font = 'italic 400 44px ' + SERIF;
      var sl = wrap(ctx, o.subtitle, maxW);
      push({ k: 'text', font: ctx.font, color: t.soft, lines: sl, y: y + 40, lh: 54, align: 'center' });
      y += sl.length * 54 + 20;
    }
    push({ k: 'divider', y: y + 30 }); y += 90;
    var bodySize = o.bodySize || 42;
    if (o.body) {
      ctx.font = '500 ' + bodySize + 'px ' + SERIF;
      String(o.body).split(/\n\s*\n/).forEach(function (p) {
        var bl = wrap(ctx, p.trim(), maxW);
        push({ k: 'text', font: ctx.font, color: t.text, lines: bl, y: y + bodySize, lh: bodySize * 1.32, align: align });
        y += bl.length * bodySize * 1.32 + 26;
      });
    }
    (o.sections || []).forEach(function (s) {
      if (!s || !String(s.text || '').trim()) return;
      ctx.font = '500 26px ' + SANS;
      push({ k: 'kicker', text: String(s.heading).toUpperCase(), y: y + 30, align: align });
      y += 56;
      ctx.font = '500 ' + bodySize + 'px ' + SERIF;
      var l = wrap(ctx, String(s.text).trim(), maxW);
      push({ k: 'text', font: ctx.font, color: t.text, lines: l, y: y + bodySize, lh: bodySize * 1.3, align: align });
      y += l.length * bodySize * 1.3 + 40;
    });
    if (o.list && o.list.length) {
      ctx.font = '500 ' + bodySize + 'px ' + SERIF;
      o.list.forEach(function (it) {
        var l = wrap(ctx, it, maxW - 60);
        push({ k: 'bullet', font: ctx.font, color: t.text, lines: l, y: y + bodySize, lh: bodySize * 1.3 });
        y += l.length * bodySize * 1.3 + 20;
      });
      y += 10;
    }
    if (o.closing) {
      ctx.font = 'italic 400 44px ' + SERIF;
      var cl = wrap(ctx, o.closing, maxW);
      push({ k: 'text', font: ctx.font, color: t.soft, lines: cl, y: y + 50, lh: 56, align: 'center' });
      y += cl.length * 56 + 40;
    }
    y += 230; // pied de carte
    return { ops: ops, height: Math.max(o.minHeight || 1350, Math.ceil(y)) };
  }

  function background(ctx, H, t, themeName) {
    ctx.fillStyle = t.bg; ctx.fillRect(0, 0, W, H);
    var g;
    if (themeName === 'night') {
      g = ctx.createRadialGradient(W / 2, 260, 40, W / 2, 260, 900);
      g.addColorStop(0, 'rgba(217,180,126,.22)'); g.addColorStop(1, 'rgba(34,22,15,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, 'rgba(74,48,34,0)'); g.addColorStop(1, 'rgba(74,48,34,.55)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // étoiles discrètes (toujours les mêmes)
      var seed = 7;
      function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      for (var i = 0; i < 70; i++) {
        ctx.globalAlpha = 0.15 + rnd() * 0.45;
        star(ctx, 70 + rnd() * (W - 140), 70 + rnd() * (H - 140), 2 + rnd() * 5, '#E6C79A');
      }
      ctx.globalAlpha = 1;
    } else {
      g = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, Math.max(W, H));
      g.addColorStop(0, '#FBF6EE'); g.addColorStop(1, '#EFE2CC');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    // doubles bordures
    ctx.strokeStyle = t.line + '.95)'; ctx.lineWidth = 3;
    ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.strokeStyle = t.line + '.5)'; ctx.lineWidth = 1.2;
    ctx.strokeRect(60, 60, W - 120, H - 120);
    // coins
    [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]].forEach(function (p) {
      ctx.fillStyle = t.bg; ctx.beginPath(); ctx.arc(p[0], p[1], 22, 0, 7); ctx.fill();
      ctx.strokeStyle = t.line + '.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p[0], p[1], 16, 0, 7); ctx.stroke();
      star(ctx, p[0], p[1], 11, t.accent);
    });
  }

  function footer(ctx, H, t) {
    var y = H - 150;
    divider(ctx, y, t, 220);
    ctx.fillStyle = t.soft; ctx.font = '500 24px ' + SANS;
    spaced(ctx, 'LE GRIMOIRE DES 24 PORTES', W / 2, y + 58, 5, 'center');
    var b = G.C.brand || {}, s = G.C.share || {};
    var line = [b.instagramHandle ? '@' + b.instagramHandle.replace(/^@/, '') : '', s.hashtag || ''].filter(Boolean).join('   ·   ');
    if (line) { ctx.font = 'italic 400 30px ' + SERIF; ctx.textAlign = 'center'; ctx.fillText(line, W / 2, y + 98); }
  }

  G.cards = {
    render: function (o) {
      return fontsReady().then(function () {
        if (o.iconSvg) return loadImg(o.iconSvg);
        if (!o.icon) return null;
        var url = G.art.objUrl(o.icon);
        return fetch(url).then(function (r) { return r.text(); }).then(function (txt) {
          // dimensions explicites : indispensable pour certains navigateurs
          return loadImg(txt.replace('<svg ', '<svg width="480" height="540" '));
        }).catch(function () {
          return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = url; });
        });
      }).then(function (img) {
        o.iconImg = img;
        var themeName = o.theme || 'night';
        var t = THEMES[themeName];
        var cv = document.createElement('canvas');
        var ctx = cv.getContext('2d');
        cv.width = W; cv.height = 10;
        var L = layout(ctx, o, t);
        cv.height = L.height;
        ctx = cv.getContext('2d');
        ctx.textBaseline = 'alphabetic';
        background(ctx, L.height, t, themeName);
        L.ops.forEach(function (op) {
          if (op.k === 'img') {
            ctx.save();
            if (themeName === 'parchment') {
              // médaillon espresso : les gravures dorées sont faites pour un fond sombre
              var cx = W / 2, cy = op.y + op.h / 2, rr = Math.max(op.s, op.h) * 0.56;
              var gm = ctx.createRadialGradient(cx, cy - rr * 0.3, rr * 0.1, cx, cy, rr);
              gm.addColorStop(0, '#4A3022'); gm.addColorStop(1, '#22160F');
              ctx.fillStyle = gm; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill();
              ctx.strokeStyle = '#A87443'; ctx.lineWidth = 2; ctx.stroke();
            }
            ctx.shadowColor = 'rgba(230,199,154,.55)'; ctx.shadowBlur = 50;
            ctx.drawImage(op.img, W / 2 - op.s / 2, op.y, op.s, op.h);
            ctx.restore();
          } else if (op.k === 'kicker') {
            ctx.fillStyle = t.accent; ctx.font = '500 26px ' + SANS;
            spaced(ctx, op.text, op.align === 'left' ? PAD : W / 2, op.y, 6, op.align === 'left' ? 'left' : 'center');
          } else if (op.k === 'divider') {
            divider(ctx, op.y, t);
          } else if (op.k === 'text') {
            ctx.font = op.font; ctx.fillStyle = op.color;
            ctx.textAlign = op.align === 'left' ? 'left' : 'center';
            op.lines.forEach(function (l, i) { ctx.fillText(l, op.align === 'left' ? PAD : W / 2, op.y + i * op.lh); });
          } else if (op.k === 'bullet') {
            ctx.font = op.font; ctx.fillStyle = op.color; ctx.textAlign = 'left';
            star(ctx, PAD + 14, op.y - 13, 12, t.accent);
            op.lines.forEach(function (l, i) { ctx.fillText(l, PAD + 50, op.y + i * op.lh); });
          }
        });
        ctx.textAlign = 'center';
        footer(ctx, L.height, t);
        return cv;
      });
    },

    toBlob: function (cv) {
      return new Promise(function (res) {
        if (cv.toBlob) cv.toBlob(function (b) { res(b); }, 'image/png');
        else {
          var bin = atob(cv.toDataURL('image/png').split(',')[1]), arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          res(new Blob([arr], { type: 'image/png' }));
        }
      });
    },

    /* Ouvre l'aperçu avec téléchargement et partage */
    open: function (o, filename) {
      filename = (filename || 'grimoire-carte') + '.png';
      var m = G.modal({
        title: o.modalTitle || 'Ta carte est prête',
        className: 'modal--card',
        html: '<div class="cardprev"><p class="muted">Préparation de ta carte…</p></div>'
      });
      G.cards.render(o).then(function (cv) {
        return G.cards.toBlob(cv).then(function (blob) {
          var url = URL.createObjectURL(blob);
          var box = m.el.querySelector('.cardprev');
          var file = null;
          try { file = new File([blob], filename, { type: 'image/png' }); } catch (e) {}
          var canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
          var handle = (G.C.brand || {}).instagramHandle;
          box.innerHTML =
            '<img src="' + url + '" alt="Aperçu de ta carte">' +
            '<div class="row row--center">' +
            '<button class="btn btn--gold" type="button" data-dl>Télécharger en PNG</button>' +
            (canShare ? '<button class="btn btn--ghost" type="button" data-share>Partager</button>' : '') +
            '</div>' +
            '<p class="small muted center">Pour Instagram : télécharge l’image puis ajoute-la à ta story' +
            (handle ? ' en mentionnant <b>@' + G.esc(handle.replace(/^@/, '')) + '</b>' : '') + '. ' +
            'Sur téléphone, tu peux aussi appuyer longuement sur l’image pour l’enregistrer.</p>';
          box.querySelector('[data-dl]').addEventListener('click', function () { G.download(blob, filename); });
          var sh = box.querySelector('[data-share]');
          if (sh) sh.addEventListener('click', function () {
            navigator.share({ files: [file], title: 'Le Grimoire des 24 portes' }).catch(function () {});
          });
        });
      }).catch(function () {
        var box = m.el.querySelector('.cardprev');
        if (box) box.innerHTML = '<p>La carte n’a pas pu être générée sur cet appareil. Essaie depuis un autre navigateur.</p>';
      });
    }
  };
})();
