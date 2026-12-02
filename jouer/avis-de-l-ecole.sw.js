/*
  L'AGENT DE SERVICE DES NOUVELLES DE L'ÉCOLE — il ne sert qu'à montrer une notification sur un téléphone, et à ouvrir l'école quand on la touche.

  IL NE MET RIEN EN CACHE et n'écoute AUCUNE demande de la page (pas de « fetch ») : chaque publication se voit tout de suite, comme sans lui. Il ne fait
  aucun appel, n'écoute aucun message venu d'un serveur (pas de « push »), n'importe rien. Il n'ouvre QUE l'école : l'adresse vient de sa propre portée,
  jamais de la notification ; celle-ci ne donne qu'un identifiant, relu ici.
*/
'use strict';

const IDENTIFIANT = /^[a-z_]{4,20}:[a-z0-9-]{1,40}:e\d{1,9}$/;

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const donne = e.notification.data && e.notification.data.id, id = typeof donne === 'string' && IDENTIFIANT.test(donne) ? donne : '';
  e.waitUntil((async () => {
    const ecole = self.registration.scope, pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    // le même site peut porter autre chose que l'école : seulement les pages de son dossier
    const page = pages.filter((p) => p.url.startsWith(ecole)).sort((a, b) => Number(b.focused) - Number(a.focused))[0];
    if (page) {
      page.postMessage({ type: 'avis-de-l-ecole:ouvrir', id });
      try { await page.focus(); return; } catch (x) { /* le navigateur ne veut pas : on ouvre */ }
    }
    await self.clients.openWindow(ecole + (id ? '?avis=' + encodeURIComponent(id) : ''));
  })());
});
