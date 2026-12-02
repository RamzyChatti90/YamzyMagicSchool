/*
  LES OBJETS 3D ANIMÉS DE LA PAGE D'ACCUEIL (2 déc. 2026, créateur : « pourquoi pas des objets 3D animés »).
  Trois diapositives (le jardin : Bagheera ; la danse : Yamzy ; l'espace parent : Yamétoile) jouent le VRAI modèle du jeu, tiré de jouer/assets/ (déjà publié avec l'école), avec ses
  propres animations, dans un petit canevas three.js (copie locale, licence MIT, dans vitrine/three/ : la page ne demande rien à un autre site).
  Règles, parce que le créateur a mesuré ~3 images par seconde avec une scène lourde sur son téléphone :
   • rien ne charge tant que la diapositive n'est pas à l'écran, et UN SEUL canevas vit à la fois (celui d'avant est détruit) ;
   • rien du tout (l'image découpée reste) si l'appareil est modeste (peu de cœurs ou de mémoire), si la connexion est lente ou en économie de données, si WebGL manque,
     si l'appareil demande moins de mouvement ;
   • pixelRatio ≤ 1,5, aucune ombre, une seule boucle d'image, arrêtée quand la page est cachée ;
   • les images par seconde sont mesurées pendant les premières secondes : sous ~20, le canevas est retiré et l'image découpée reprend sa place ;
   • tout échec (réseau, modèle, WebGL) laisse l'image : la page n'a jamais besoin de ce fichier.
*/
const doc = document;
const media = (q) => (window.matchMedia ? window.matchMedia(q).matches : false);

function webglPossible() {
  try { const c = doc.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
function appareilFaible() {
  const co = navigator.connection || {};
  return media('(prefers-reduced-motion: reduce)') || !!co.saveData || /(^|-)(2g|3g)$/.test(co.effectiveType || '')
    || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2 || !webglPossible();
}

const elements = Array.from(doc.querySelectorAll('[data-3d]'));
if (elements.length && !appareilFaible()) demarrer();

function demarrer() {
  const visibles = new Map();   // élément -> part visible
  let courant = null;
  const livre = async (el) => {
    // un seul canevas à la fois : on détruit celui d'avant
    if (courant && courant !== el) arreter(courant);
    if (el._vie) return;
    courant = el; const vie = el._vie = { arret: false, image: 0, frames: 0, t0: performance.now(), mx: 0, my: 0 };
    try {
      const [T, { GLTFLoader }] = await Promise.all([import('three'), import('three/addons/loaders/GLTFLoader.js')]);
      if (vie.arret) return;
      const rendu = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      vie.rendu = rendu; rendu.setClearColor(0x000000, 0); rendu.outputColorSpace = T.SRGBColorSpace;
      rendu.toneMapping = T.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05;
      rendu.domElement.setAttribute('aria-hidden', 'true'); el.appendChild(rendu.domElement);
      const scene = new T.Scene();
      scene.add(new T.HemisphereLight(0xdfe8ff, 0x6a5a48, 1.25));
      const cle = new T.DirectionalLight(0xfff0d8, 2.6); cle.position.set(-3, 5, 6); scene.add(cle);
      const rem = new T.DirectionalLight(0x9db8ff, 1.5); rem.position.set(4, 3, -5); scene.add(rem);
      const bas = new T.DirectionalLight(0xffc98a, .6); bas.position.set(2, -2, 4); scene.add(bas);
      const adresse = './jouer/assets/' + el.getAttribute('data-3d');
      const g = await new Promise((ok, ko) => new GLTFLoader().load(adresse, ok, undefined, ko));
      if (vie.arret) { rendu.dispose(); return; }
      const modele = g.scene, base = parseFloat(el.getAttribute('data-lacet') || '0');
      const pivot = new T.Group(); pivot.add(modele); scene.add(pivot);
      let mixeur = null;
      if (g.animations.length) {
        const nom = el.getAttribute('data-clip') || '';
        const clip = (nom && g.animations.find((a) => a.name.split('|').pop() === nom)) || g.animations[0];
        mixeur = new T.AnimationMixer(modele); mixeur.clipAction(clip).play();
        if (nom) mixeur.setTime(0.3);
      }
      // le cadrage : les os pour un personnage (el data-cadre="os"), sinon le volume
      pivot.updateMatrixWorld(true);
      const boite = new T.Box3(), v = new T.Vector3();
      if (el.getAttribute('data-cadre') === 'os') modele.traverse((n) => { if (n.isBone) { n.getWorldPosition(v); boite.expandByPoint(v); } });
      if (boite.isEmpty()) boite.setFromObject(modele);
      const centre = boite.getCenter(new T.Vector3()), taille = boite.getSize(new T.Vector3());
      const cam = new T.PerspectiveCamera(28, 1, 0.05, 500);
      const cadrer = () => {
        const L = Math.max(1, el.clientWidth), H = Math.max(1, el.clientHeight);
        rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); rendu.setSize(L, H, false);
        cam.aspect = L / H; const marge = el.getAttribute('data-cadre') === 'os' ? 1.45 : 1.25;
        const tan = Math.tan((cam.fov * Math.PI) / 360);
        const d = Math.max((taille.y * marge) / 2 / tan, (taille.x * marge) / 2 / tan / cam.aspect, taille.z * 0.9) + taille.z / 2;
        cam.position.set(centre.x, centre.y, centre.z + d); cam.lookAt(centre); cam.updateProjectionMatrix();
      };
      cadrer();
      const suivi = new ResizeObserver(() => cadrer()); suivi.observe(el); vie.suivi = suivi;
      const souris = (e) => { vie.mx = (e.clientX / window.innerWidth - .5) * 2; vie.my = (e.clientY / window.innerHeight - .5) * 2; };
      window.addEventListener('pointermove', souris, { passive: true }); vie.souris = souris;
      const horloge = new T.Clock(); let lisse = 0, lisseY = 0;
      const boucle = () => {
        if (vie.arret) return;
        vie.image = requestAnimationFrame(boucle);
        if (doc.hidden) { horloge.getDelta(); return; }
        const dt = Math.min(horloge.getDelta(), 0.1);
        if (mixeur) mixeur.update(dt);
        lisse += (vie.mx - lisse) * Math.min(1, dt * 5); lisseY += (vie.my - lisseY) * Math.min(1, dt * 5);
        pivot.rotation.y = base + lisse * 0.45; pivot.rotation.x = lisseY * 0.12;
        rendu.render(scene, cam);
        if (!vie.pret) { vie.pret = true; el.classList.add('vt-pret'); }
        // la mesure : sur les premières secondes, sous ~20 images par seconde on rend la main à l'image
        vie.frames++;
        const ecoule = performance.now() - vie.t0;
        if (!vie.juge && ecoule > 2200 && vie.frames > 0) {
          vie.juge = true;
          if ((vie.frames * 1000) / ecoule < 20) { el._etat = 'lent'; arreter(el); }
        }
      };
      vie.t0 = performance.now(); boucle();
    } catch (e) { el._etat = 'echec'; arreter(el); }
  };
  function arreter(el) {
    const vie = el._vie; if (!vie) return;
    vie.arret = true; cancelAnimationFrame(vie.image);
    if (vie.souris) window.removeEventListener('pointermove', vie.souris);
    if (vie.suivi) vie.suivi.disconnect();
    if (vie.rendu) { try { vie.rendu.dispose(); vie.rendu.forceContextLoss(); } catch { /* rien */ } vie.rendu.domElement.remove(); }
    el.classList.remove('vt-pret'); el._vie = null;
    if (courant === el) courant = null;
  }
  const obs = new IntersectionObserver((es) => {
    es.forEach((e) => { visibles.set(e.target, e.intersectionRatio); });
    // le plus visible vit ; les autres sont détruits ; rien de visible : plus rien
    let meilleur = null, part = 0.34;
    visibles.forEach((r, el) => { if (r > part) { part = r; meilleur = el; } });
    elements.forEach((el) => { if (el !== meilleur && el._vie) arreter(el); });
    if (meilleur && el_ok(meilleur)) livre(meilleur);
  }, { threshold: [0, .2, .34, .5, .7, 1] });
  const el_ok = (el) => el._etat !== 'echec' && el._etat !== 'lent';
  elements.forEach((el) => obs.observe(el));
}
