/*
  L'AFFICHE de la page d'accueil, en plateforme de films : une grande image en tête et des rangées de vignettes ; la vignette choisie met la tête à jour. Au clavier : flèches, Début, Fin.
  Les dates des épisodes sont celles de core/magic-school/theatre/feuilleton.ts (la seule source : un vendredi sur deux, à partir du 11 décembre 2026). Rien n'est envoyé ni retenu.
*/
(function () {
  'use strict';
  var affiche = document.querySelector('[data-affiche]');
  if (!affiche) return;
  var hero = affiche.querySelector('[data-hero]');
  var image = hero.querySelector('[data-hero-image]'), etiquette = hero.querySelector('[data-hero-etiquette]'), texte = hero.querySelector('[data-hero-texte]');
  var principal = hero.querySelector('[data-hero-principal]'), second = hero.querySelector('[data-hero-second]'), suite = hero.querySelector('[data-hero-suite]');
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // un épisode de plus chaque vendredi : le deuxième le 11 décembre 2026 à 00:00, heure de l'appareil
  var maintenant = Date.now();
  Array.prototype.forEach.call(affiche.querySelectorAll('[data-episode]'), function (v) {
    var n = +v.getAttribute('data-episode');
    var ouvert = n === 1 || maintenant >= new Date(2026, 11, 11 + 7 * (n - 2)).getTime();
    v.classList.toggle('vt-nf-ferme', !ouvert);
    var nom = v.querySelector('.vt-nf-nom'), quand = v.querySelector('.vt-nf-quand');
    if (ouvert) { nom.textContent = v.getAttribute('data-nom'); quand.textContent = 'À voir maintenant'; }
    v.setAttribute('data-titre-hero', ouvert ? 'Épisode ' + n + ' — ' + v.getAttribute('data-nom') : 'Épisode ' + n + ' : ' + v.getAttribute('data-date'));
    v.setAttribute('data-texte-hero', ouvert ? 'À regarder au théâtre de l’école, dès maintenant.' : 'Il s’ouvre le ' + v.getAttribute('data-date') + '. Sa bande-annonce est déjà là.');
    v.setAttribute('data-bouton', ouvert ? '▶ Regarder' : '▶ Bande-annonce de l’épisode');
    v.setAttribute('data-lien', ouvert ? 'jouer/theatre/' : 'jouer/theatre/?annonce=' + n);
    v.setAttribute('data-image', 'jouer/theatre/images/episode-' + n + '.webp');
  });

  function choisir(v, montrer) {
    var rangee = v.closest('[role="tablist"]');
    Array.prototype.forEach.call(affiche.querySelectorAll('[role="tab"]'), function (x) {
      x.setAttribute('aria-selected', x === v ? 'true' : 'false');
      if (x.closest('[role="tablist"]') === rangee) x.tabIndex = x === v ? 0 : -1;
    });
    image.src = v.getAttribute('data-image');
    image.classList.toggle('vt-nf-entiere', v.hasAttribute('data-decoupe'));
    etiquette.textContent = v.getAttribute('data-titre-hero');
    texte.textContent = v.getAttribute('data-texte-hero');
    principal.textContent = v.getAttribute('data-bouton') || '▶ Entrer dans l’école';
    principal.href = v.getAttribute('data-lien') || 'jouer/';
    var ancre = v.getAttribute('data-ancre');
    suite.hidden = !ancre; if (ancre) suite.href = ancre;
    second.hidden = principal.getAttribute('href') !== 'jouer/' && /annonce/.test(principal.getAttribute('href'));
    if (montrer && hero.getBoundingClientRect().top < -40) hero.scrollIntoView({ block: 'start', behavior: calme ? 'auto' : 'smooth' });
  }

  affiche.addEventListener('click', function (e) {
    var v = e.target.closest('[role="tab"]');
    if (v) choisir(v, true);
  });
  affiche.addEventListener('keydown', function (e) {
    var v = e.target.closest && e.target.closest('[role="tab"]');
    if (!v || !/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    var tous = Array.prototype.slice.call(v.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
    var i = tous.indexOf(v);
    var n = e.key === 'Home' ? 0 : e.key === 'End' ? tous.length - 1 : Math.max(0, Math.min(tous.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)));
    tous[n].focus();
    tous[n].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    choisir(tous[n], false);
  });
})();
