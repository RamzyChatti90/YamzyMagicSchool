# MediaPipe Tasks Vision, embarqué par l'école

Ce dossier contient la bibliothèque qui lit les points du visage pour **le regard de l'enfant** (NeuroEye V1, au choix du parent).
Elle est embarquée pour que l'école ne charge rien d'Internet : le regard marche hors connexion.

- **Paquet** : `@mediapipe/tasks-vision`, version **0.10.14** (la version de NeuroEye V1), pris au registre npm le 28 nov. 2026.
  Empreinte du paquet (celle du registre) : `sha512-vOifgZhkndgybdvoRITzRkIueWWSiCKuEUXXK6Q4FaJsFvRJuwgg++vqFUMlL0Uox62U5aEXFhHxlhV7Ja5e3Q==`.
- **Auteur** : The MediaPipe Authors (Google LLC), mediapipe.dev.
- **Licence** : Apache License 2.0, dont le texte est à côté (`LICENCE-APACHE-2.0.txt`).
- **Les fichiers ne sont pas modifiés.** Un seul est renommé : `vision_bundle.mjs` s'appelle ici `vision_bundle.js`, pour que tout
  serveur le serve comme du JavaScript.
- **Ce qui n'est pas embarqué** : la variante sans SIMD (`vision_wasm_nosimd_internal.*`, 9 Mo de plus). Les navigateurs d'aujourd'hui
  ont tous le SIMD de WebAssembly ; sur un navigateur ancien, le regard dit qu'il n'a pas pu s'allumer.
- Le modèle du visage (`../face_landmarker.task`) vient de MediaPipe aussi, sous la même licence.

| fichier ici | fichier du paquet | octets | sha256 |
|---|---|---|---|
| `vision_bundle.js` | `vision_bundle.mjs` | 136870 | `e77f281f9619150d937023c355bae170e9120e3b9e43f1e23a2a7bee07197669` |
| `wasm/vision_wasm_internal.js` | `wasm/vision_wasm_internal.js` | 209826 | `9440cf0cc0cea21800e31581ec32aeedcc5fbf9df4509796bbc7d3f99e52ab9c` |
| `wasm/vision_wasm_internal.wasm` | `wasm/vision_wasm_internal.wasm` | 9423986 | `f82a8e6c05e08a44cc9f9e7ec5f845935bcbb1b1500ebe8c2f4812fb4e2917dc` |
