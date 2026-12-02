/*
  LA PAGE D'ACCUEIL DE LA YAMZY MAGIC SCHOOL — ce qui bouge (1er déc. 2026) et les références.

  Ce qui bouge : le ciel d'étoiles (et ses étoiles filantes), les bougies qui flottent, une légère profondeur quand la souris bouge, la baguette qui laisse des
  étincelles, la lettre dont on brise le sceau, les cartes qui se penchent vers la souris, l'apparition des blocs au défilement, le menu qui se cache et
  revient quand la souris approche du haut. Rien n'est nécessaire pour lire : sans ce fichier, la page est complète et immobile.
  Si l'appareil demande moins de mouvement (prefers-reduced-motion), rien ne bouge : le ciel est dessiné une fois, les blocs sont déjà là.
  Aucune requête, aucune bibliothèque, aucune donnée : tout est dessiné ici, sur l'appareil.

  Puis LES RÉFÉRENCES : la page relit REFERENCES.md, le fichier public que chacun peut compléter, et en refait son tableau. Une référence ajoutée sur GitHub
  paraît donc ici sans qu'on refasse la page. Hors ligne, ou si le fichier ne se lit pas, le tableau écrit dans la page au moment de l'export reste tel quel.
  Ce qui vient du fichier est posé comme du TEXTE, jamais comme du code de page.
*/
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var media = function (q) { return window.matchMedia ? window.matchMedia(q).matches : false; };
  var reduit = media('(prefers-reduced-motion: reduce)');
  var tactile = media('(pointer: coarse)') || !media('(hover: hover)');
  var hasard = function (a, b) { return a + Math.random() * (b - a); };
  var tous = function (sel, de) { return Array.prototype.slice.call((de || doc).querySelectorAll(sel)); };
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
      var n = Math.round(Math.min(220, (L * H) / 7000));
      etoiles = [];
      for (var i = 0; i < n; i++) etoiles.push({ x: Math.random() * L, y: Math.random() * H, r: hasard(.4, 1.6), p: hasard(0, 6.28), v: hasard(.6, 2.2), c: Math.random() < .18 ? '255,226,150' : Math.random() < .3 ? '190,205,255' : '255,255,255' });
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
      dessiner(t);
      window.requestAnimationFrame(boucle);
    }
    poser();
    window.addEventListener('resize', function () { poser(); if (reduit) dessiner(0); });
    if (reduit) dessiner(0); else window.requestAnimationFrame(boucle);
  })();

  // ── les bougies qui flottent dans la grande salle ────────────────────────────────────────────────────────────────────────────────
  (function bougies() {
    var zone = doc.querySelector('[data-bougies]');
    if (!zone) return;
    var n = window.innerWidth < 700 ? 11 : 20;
    for (var i = 0; i < n; i++) {
      var b = doc.createElement('span'), loin = Math.random() < .35, s = loin ? hasard(.55, .8) : hasard(.9, 1.5);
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

  // ── une légère profondeur quand la souris bouge (les bougies, le château) ───────────────────────────────────────────────────────
  (function profondeur() {
    var salle = doc.querySelector('.vt-salle');
    if (!salle || reduit || tactile) return;
    var attente = false, px = 0, py = 0;
    window.addEventListener('pointermove', function (e) {
      px = (e.clientX / window.innerWidth - .5) * 2; py = (e.clientY / window.innerHeight - .5) * 2;
      if (attente) return; attente = true;
      window.requestAnimationFrame(function () { salle.style.setProperty('--px', px.toFixed(3)); salle.style.setProperty('--py', py.toFixed(3)); attente = false; });
    }, { passive: true });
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

  // ── la lettre : on brise le sceau, elle se déplie ─────────────────────────────────────────────────────────────────────────────────
  (function lettre() {
    var l = doc.querySelector('[data-lettre]'), s = doc.querySelector('[data-sceau]');
    if (!l || !s) return;
    function ouvrir() {
      if (l.classList.contains('vt-ouverte')) return;
      l.classList.add('vt-ouverte'); s.setAttribute('aria-expanded', 'true');
      var papier = l.querySelector('.vt-papier'); if (papier) papier.removeAttribute('inert');
    }
    var papier = l.querySelector('.vt-papier'); if (papier) papier.setAttribute('inert', '');
    s.addEventListener('click', ouvrir);
    // la lettre s'ouvre aussi toute seule quand on arrive devant elle, pour qui n'aurait pas vu le sceau
    if (!reduit && 'IntersectionObserver' in window) {
      var vu = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && e.intersectionRatio > .85) { window.setTimeout(ouvrir, 3800); vu.disconnect(); } }); }, { threshold: [.85] });
      vu.observe(l);
    }
  })();

  // ── les cartes des cercles se penchent vers la souris, et leur lueur la suit ─────────────────────────────────────────────────────
  (function inclinaison() {
    if (reduit || tactile) return;
    tous('.vt-cercle').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); c.style.setProperty('--mx', '50%'); c.style.setProperty('--my', '0%'); });
    });
  })();

  // ── les blocs apparaissent au défilement ─────────────────────────────────────────────────────────────────────────────────────────
  (function apparition() {
    var cibles = tous('.yz-section, .vt-carte, .vt-image, .vt-cercle, .vt-lettre-zone, .vt-pied');
    if (reduit || !('IntersectionObserver' in window)) return;
    var vu = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vt-vu'); vu.unobserve(e.target); } }); }, { threshold: .08, rootMargin: '0px 0px -6% 0px' });
    cibles.forEach(function (el, i) {
      // les blocs d'une même grille se suivent à quelques dixièmes de seconde, pas tous ensemble
      var rang = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--i', String(Math.min(rang, 8)));
      el.classList.add('vt-revele'); vu.observe(el);
    });
  })();

  // ── le menu : il se cache, et revient dès que la souris approche du haut ──────────────────────────────────────────────────────────
  (function menu() {
    var nav = doc.querySelector('.vt-sommaire'), appel = doc.querySelector('.vt-appel');
    if (!nav) return;
    var attente = 0, dessus = false;
    function cacher() { if (nav.contains(doc.activeElement) && nav.matches(':focus-within')) return; if (dessus) return; nav.classList.add('vt-cache'); }
    function montrer() { window.clearTimeout(attente); nav.classList.remove('vt-cache'); }
    function programmer(ms) { window.clearTimeout(attente); attente = window.setTimeout(cacher, ms); }
    nav.addEventListener('pointerenter', function () { dessus = true; montrer(); });
    nav.addEventListener('pointerleave', function () { dessus = false; programmer(900); });
    nav.addEventListener('focusin', montrer);
    nav.addEventListener('focusout', function () { programmer(1200); });
    if (!tactile) {
      // souris : le haut de la fenêtre le fait venir (90 pixels), l'éloigner le fait partir
      window.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; if (e.clientY < 90) montrer(); else if (!nav.classList.contains('vt-cache') && !dessus) programmer(700); }, { passive: true });
      doc.addEventListener('mouseleave', function (e) { if (e.clientY <= 0) montrer(); });
      programmer(3500);   // au chargement on le laisse un instant, pour qu'on sache qu'il est là
    } else {
      // écran tactile : il se cache en descendant, revient en remontant
      var dernier = window.scrollY;
      window.addEventListener('scroll', function () { var y = window.scrollY; if (y < 40 || y < dernier - 6) montrer(); else if (y > dernier + 6) nav.classList.add('vt-cache'); dernier = y; }, { passive: true });
    }
    // la section en cours est marquée dans le menu
    if ('IntersectionObserver' in window) {
      var liens = tous('a[href^="#"]', nav), parId = {};
      liens.forEach(function (a) { parId[a.getAttribute('href').slice(1)] = a; });
      var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; liens.forEach(function (a) { a.removeAttribute('aria-current'); }); var a = parId[e.target.id]; if (a) a.setAttribute('aria-current', 'true'); }); }, { rootMargin: '-35% 0px -55% 0px' });
      Object.keys(parId).forEach(function (id) { var s = doc.getElementById(id); if (s) obs.observe(s); });
    }
    if (appel) appel.classList.add('vt-visible');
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
