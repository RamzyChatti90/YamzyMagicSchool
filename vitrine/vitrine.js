/*
  LA PAGE D'ACCUEIL DE LA YAMZY MAGIC SCHOOL — ce qui bouge (2 déc. 2026) et les références.

  Les diapositives : chacune est un écran. Ce fichier sait laquelle est à l'écran (.vt-actif joue son entrée, .vt-vue montre ses calques pour de bon), pose la profondeur
  (--mx, --my avec la souris ou l'inclinaison du téléphone, --sy avec le défilement : chaque calque les multiplie par son --z, en CSS), fait compter les chiffres, pose les petits points
  de navigation, les flèches du clavier, les bougies, les lucioles, les notes et les flocons. UNE seule boucle d'image (requestAnimationFrame), qui ne tourne que lorsqu'il y a
  quelque chose à bouger et que la page est visible. Le ciel d'étoiles et les étincelles de la baguette sont dessinés comme avant.
  Rien n'est nécessaire pour lire : sans ce fichier, la page est complète et immobile. Si l'appareil demande moins de mouvement (prefers-reduced-motion), rien ne bouge.
  Aucune requête hors de ce site, aucune bibliothèque, aucune donnée : tout est dessiné ici, sur l'appareil. (Les objets 3D sont dans vitrine3d.js.)

  Puis LES RÉFÉRENCES : la page relit REFERENCES.md, le fichier public, et en refait son tableau ; hors ligne, ou si le fichier ne se lit pas, le tableau écrit dans la page au
  moment de l'export reste tel quel. Ce qui vient du fichier est posé comme du TEXTE, jamais comme du code de page.
*/
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var media = function (q) { return window.matchMedia ? window.matchMedia(q).matches : false; };
  var reduit = media('(prefers-reduced-motion: reduce)');
  var tactile = media('(pointer: coarse)') || !media('(hover: hover)');
  var petit = media('(max-width: 55.99rem)');
  var hasard = function (a, b) { return a + Math.random() * (b - a); };
  var tous = function (sel, de) { return Array.prototype.slice.call((de || doc).querySelectorAll(sel)); };
  var borne = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  root.classList.add('vt-js');

  // ── le ciel d'étoiles, derrière tout ─────────────────────────────────────────────────────────────────────────────────────────────
  (function ciel() {
    var toile = doc.querySelector('[data-ciel]');
    if (!toile || !toile.getContext) return;
    var ctx = toile.getContext('2d'), etoiles = [], filantes = [], L = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), tPrec = 0, prochaine = 3;
    function poser() {
      L = window.innerWidth; H = window.innerHeight;
      toile.width = Math.round(L * dpr); toile.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(160, (L * H) / 9000));
      etoiles = [];
      for (var i = 0; i < n; i++) etoiles.push({ x: Math.random() * L, y: Math.random() * H, r: hasard(.4, 1.5), p: hasard(0, 6.28), v: hasard(.6, 2.2), c: Math.random() < .18 ? '255,226,150' : Math.random() < .3 ? '190,205,255' : '255,255,255' });
    }
    function dessiner(t) {
      ctx.clearRect(0, 0, L, H);
      for (var i = 0; i < etoiles.length; i++) {
        var e = etoiles[i], a = reduit ? .75 : .45 + .55 * Math.abs(Math.sin(e.p + t * e.v * .001));
        ctx.fillStyle = 'rgba(' + e.c + ',' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 6.2832); ctx.fill();
      }
      for (var j = filantes.length - 1; j >= 0; j--) {
        var f = filantes[j];
        var g = ctx.createLinearGradient(f.x, f.y, f.x - f.dx * 90, f.y - f.dy * 90);
        g.addColorStop(0, 'rgba(255,245,200,' + f.vie.toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,245,200,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x - f.dx * 90, f.y - f.dy * 90); ctx.stroke();
        f.x += f.dx * 9; f.y += f.dy * 9; f.vie -= .018;
        if (f.vie <= 0) filantes.splice(j, 1);
      }
    }
    function boucle(t) {
      var dt = (t - tPrec) / 1000; tPrec = t;
      prochaine -= dt;
      if (prochaine <= 0 && !doc.hidden) { filantes.push({ x: hasard(L * .15, L * .95), y: hasard(0, H * .35), dx: -hasard(.7, 1), dy: hasard(.25, .5), vie: 1 }); prochaine = hasard(5, 12); }
      if (!doc.hidden) dessiner(t);
      window.requestAnimationFrame(boucle);
    }
    poser();
    window.addEventListener('resize', function () { poser(); if (reduit) dessiner(0); });
    if (reduit) dessiner(0); else window.requestAnimationFrame(boucle);
  })();

  // ── les bougies qui flottent dans l'école du premier écran ───────────────────────────────────────────────────────────────────────
  (function bougies() {
    var zone = doc.querySelector('[data-bougies]');
    if (!zone || reduit) return;
    var n = petit ? 8 : 16;
    for (var i = 0; i < n; i++) {
      var b = doc.createElement('span'), loin = Math.random() < .35, s = loin ? hasard(.55, .8) : hasard(.9, 1.4);
      b.className = 'vt-bougie';
      b.style.setProperty('--x', (3 + (94 * i) / n + hasard(-3, 3)).toFixed(1) + '%');
      b.style.setProperty('--y', hasard(2, 70).toFixed(1) + '%');
      b.style.setProperty('--s', s.toFixed(2));
      b.style.setProperty('--t', hasard(5, 10).toFixed(1) + 's');
      b.style.setProperty('--d', (-hasard(0, 8)).toFixed(1) + 's');
      b.style.setProperty('--o', loin ? '.6' : '1');
      b.style.setProperty('--f', loin ? '1.2px' : '0px');
      b.appendChild(doc.createElement('i'));
      zone.appendChild(b);
    }
  })();

  // ── les lucioles du jardin, les notes de la danse, la neige de Noël ──────────────────────────────────────────────────────────────
  (function particules() {
    if (reduit) return;
    var z = doc.querySelector('[data-lucioles]');
    if (z) for (var i = 0; i < (petit ? 8 : 16); i++) {
      var l = doc.createElement('i'); l.className = 'vt-luciole';
      l.style.setProperty('--x', hasard(4, 96).toFixed(1) + '%'); l.style.setProperty('--y', hasard(30, 92).toFixed(1) + '%');
      l.style.setProperty('--t', hasard(6, 12).toFixed(1) + 's'); l.style.setProperty('--d', (-hasard(0, 10)).toFixed(1) + 's');
      z.appendChild(l);
    }
    var n = doc.querySelector('[data-notes]');
    if (n) for (var j = 0; j < (petit ? 5 : 9); j++) {
      var s = doc.createElement('span'); s.className = 'vt-note'; s.textContent = ['♪', '♫', '♬'][j % 3];
      s.style.setProperty('--x', hasard(30, 94).toFixed(1) + '%'); s.style.setProperty('--t', hasard(6, 10).toFixed(1) + 's');
      s.style.setProperty('--d', (-hasard(0, 9)).toFixed(1) + 's'); s.style.setProperty('--dx', hasard(-60, 60).toFixed(0) + 'px');
      n.appendChild(s);
    }
    var f = doc.querySelector('[data-neige]');
    if (f) for (var k = 0; k < (petit ? 22 : 44); k++) {
      var c = doc.createElement('i'); c.className = 'vt-flocon';
      c.style.setProperty('--x', hasard(0, 100).toFixed(1) + '%'); c.style.setProperty('--s', hasard(3, 8).toFixed(1) + 'px');
      c.style.setProperty('--t', hasard(9, 18).toFixed(1) + 's'); c.style.setProperty('--d', (-hasard(0, 16)).toFixed(1) + 's'); c.style.setProperty('--dx', hasard(-50, 50).toFixed(0) + 'px');
      f.appendChild(c);
    }
  })();

  // ── les diapositives : laquelle est à l'écran, la profondeur, les points, le clavier, les chiffres ──────────────────────────────────────
  (function diapositives() {
    var slides = tous('[data-slide]'), points = doc.querySelector('[data-points]');
    if (!slides.length) return;
    var ratios = slides.map(function () { return 0; }), actif = -1, vu = [];
    var tx = 0, ty = 0, cx = 0, cy = 0, enMarche = false, dernierDefil = 0;

    // les rangs d'apparition : les éléments du texte se suivent
    slides.forEach(function (s) {
      tous('.vt-texte > *', s).forEach(function (e, i) { e.style.setProperty('--r', String(i)); });
      tous('.vt-c', s).forEach(function (e, i) { e.style.setProperty('--i', String(i % 8)); });
    });

    // les petits points, à droite : un par écran
    var liens = [];
    if (points) slides.forEach(function (s, i) {
      var a = doc.createElement('a'); a.href = '#' + s.id; a.setAttribute('data-titre', s.getAttribute('data-titre') || ('écran ' + (i + 1)));
      a.setAttribute('aria-label', 'écran ' + (i + 1) + ' sur ' + slides.length + ' : ' + (s.getAttribute('data-titre') || ''));
      points.appendChild(a); liens.push(a);
    });

    function activer(i) {
      if (i === actif) return;
      if (actif >= 0) slides[actif].classList.remove('vt-actif');
      actif = i; slides[i].classList.add('vt-actif'); slides[i].classList.add('vt-vue');
      liens.forEach(function (a, j) { if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      compter(slides[i]); demarrer();
      try { doc.dispatchEvent(new CustomEvent('vt-diapositive', { detail: { index: i, id: slides[i].id } })); } catch (e) { /* vieux navigateur */ }
    }
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var i = slides.indexOf(e.target); ratios[i] = e.intersectionRatio;
          if (e.intersectionRatio > .12 && !vu[i]) { vu[i] = true; e.target.classList.add('vt-vue'); }
        });
        var meilleur = 0; ratios.forEach(function (r, i) { if (r > ratios[meilleur]) meilleur = i; });
        if (ratios[meilleur] > 0) activer(meilleur);
      }, { threshold: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1] });
      slides.forEach(function (s) { obs.observe(s); });
    } else {
      slides.forEach(function (s) { s.classList.add('vt-vue'); }); activer(0);
    }

    // les chiffres qui comptent, une seule fois, quand leur écran arrive
    var comptes = new WeakSet();
    function compter(s) {
      if (reduit) return;
      tous('[data-compte]', s).forEach(function (el) {
        if (comptes.has(el)) return; comptes.add(el);
        var fin = parseInt(el.textContent, 10); if (!isFinite(fin) || fin <= 0) return;
        var t0 = null, duree = 1100;
        function pas(t) {
          if (t0 === null) t0 = t;
          var p = borne((t - t0) / duree, 0, 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(fin * e));
          if (p < 1) window.requestAnimationFrame(pas);
        }
        el.textContent = '0'; window.requestAnimationFrame(pas);
      });
    }

    // la profondeur : la souris (ou l'inclinaison du téléphone) et le défilement, lissés ; une seule boucle, qui s'arrête quand plus rien ne bouge
    function poser(s, mx, my, sy) {
      s.style.setProperty('--mx', mx.toFixed(3)); s.style.setProperty('--my', my.toFixed(3)); s.style.setProperty('--sy', sy.toFixed(3));
    }
    function boucle() {
      enMarche = false;
      if (doc.hidden || actif < 0) return;
      cx += (tx - cx) * .09; cy += (ty - cy) * .09;
      var s = slides[actif], r = s.getBoundingClientRect(), sy = borne((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight, -1, 1);
      poser(s, cx, cy, sy);
      var encore = Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002 || performance.now() - dernierDefil < 220;
      if (encore) demarrer();
    }
    function demarrer() { if (reduit || enMarche) return; enMarche = true; window.requestAnimationFrame(boucle); }
    if (!reduit) {
      window.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; tx = (e.clientX / window.innerWidth - .5) * 2; ty = (e.clientY / window.innerHeight - .5) * 2; demarrer(); }, { passive: true });
      window.addEventListener('scroll', function () { dernierDefil = performance.now(); demarrer(); }, { passive: true });
      window.addEventListener('resize', demarrer);
      doc.addEventListener('visibilitychange', function () { if (!doc.hidden) demarrer(); });
      // téléphone : l'inclinaison (sans demander de permission : là où le navigateur en exige une, on s'en passe)
      if (tactile && window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
        window.addEventListener('deviceorientation', function (e) {
          if (e.gamma == null || e.beta == null) return;
          tx = borne(e.gamma / 28, -1, 1); ty = borne((e.beta - 55) / 28, -1, 1); demarrer();
        }, { passive: true });
      }
    }

    // le clavier : flèches et pages passent d'un écran à l'autre ; dans les informations (dernier écran), le défilement reste libre
    var enChamp = function (t) { return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); };
    window.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || enChamp(e.target) || actif < 0) return;
      var dernier = slides.length - 1, vers = -1;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') vers = actif < dernier ? actif + 1 : -1;
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') { var haut = slides[actif].getBoundingClientRect().top; vers = actif > 0 && (actif < dernier || haut > -4) ? actif - 1 : -1; }
      else if (e.key === 'Home') vers = 0;
      else if (e.key === 'End') vers = dernier;
      else return;
      if (vers < 0 || vers === actif && e.key !== 'Home') return;
      e.preventDefault();
      slides[vers].scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' });
    });
    demarrer();
  })();

  // ── la baguette : des étincelles dorées suivent la souris, une gerbe au clic ─────────────────────────────────────────────────────
  (function baguette() {
    var toile = doc.querySelector('[data-baguette]');
    if (!toile || !toile.getContext || reduit || tactile) return;
    var ctx = toile.getContext('2d'), P = [], L = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), actif = false;
    function poser() { L = window.innerWidth; H = window.innerHeight; toile.width = Math.round(L * dpr); toile.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function semer(x, y, n, fort) {
      for (var i = 0; i < n; i++) {
        var a = hasard(0, 6.2832), v = hasard(.2, fort ? 4.2 : 1.1);
        P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (fort ? 0 : .35), vie: 1, d: hasard(.012, .03), r: hasard(1, fort ? 3.4 : 2.4), c: Math.random() < .25 ? '255,255,255' : '255,214,102' });
      }
      if (!actif) { actif = true; window.requestAnimationFrame(boucle); }
    }
    function boucle() {
      ctx.clearRect(0, 0, L, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i]; p.x += p.vx; p.y += p.vy; p.vy += .03; p.vie -= p.d;
        if (p.vie <= 0) { P.splice(i, 1); continue; }
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, 'rgba(' + p.c + ',' + p.vie.toFixed(2) + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.2832); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      if (P.length) window.requestAnimationFrame(boucle); else { actif = false; ctx.clearRect(0, 0, L, H); }
    }
    poser(); window.addEventListener('resize', poser);
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') semer(e.clientX, e.clientY, 2, false); }, { passive: true });
    window.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') semer(e.clientX, e.clientY, 26, true); }, { passive: true });
  })();

  // ── les références ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
  (function references() {
    var corps = doc.querySelector('[data-references] tbody');
    var etat = doc.querySelector('[data-etat-des-references]');
    if (!corps || !window.fetch) return;
    var propre = function (t) { return t.replace(/\*\*|`/g, '').trim(); };
    fetch('REFERENCES.md', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('illisible')); })
      .then(function (md) {
        // les lignes du tableau : « | quoi | qui | licence | où | » ; la première est l'en-tête, celle des tirets son filet
        var lignes = md.split(/\r?\n/).filter(function (l) { return /^\s*\|/.test(l); })
          .map(function (l) { return l.trim().replace(/^\||\|$/g, '').split('|').map(propre); })
          .filter(function (c) { return c.length >= 4 && !/^:?-{2,}/.test(c[0]); })
          .slice(1);
        if (!lignes.length) return;
        corps.textContent = '';
        lignes.forEach(function (cases) {
          var rang = doc.createElement('tr');
          cases.slice(0, 4).forEach(function (texte, i) {
            var c = doc.createElement(i === 0 ? 'th' : 'td');
            if (i === 0) c.setAttribute('scope', 'row');
            c.textContent = texte;
            rang.appendChild(c);
          });
          corps.appendChild(rang);
        });
        if (etat) etat.textContent = lignes.length + ' références, relues à l’instant dans le fichier public.';
      })
      .catch(function () { /* le tableau écrit dans la page reste */ });
  })();
})();
