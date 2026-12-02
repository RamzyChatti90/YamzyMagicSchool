# L'écoute sur place : comprendre la voix de l'enfant sans internet

Embarqué le 29 nov. 2026 (le créateur : « B. Avec micro, sans internet », puis « Oui, télécharge »). La voix de l'enfant est
comprise **dans le navigateur** ; elle ne quitte jamais l'appareil et n'est pas enregistrée. Le code qui s'en sert :
`frontend/src/wt/app/core/magic-school-ecoute/`.

| Fichier | Ce que c'est | Auteur | Licence | Source |
|---|---|---|---|---|
| `vosk.js` (5,8 Mo) | vosk-browser 0.0.8 : le moteur Vosk en WebAssembly, pour navigateur, en un seul fichier | Ciaran O'Reilly ; le moteur Vosk est d'Alpha Cephei | Apache 2.0 | le paquet `vosk-browser` du registre npm (`dist/vosk.js`), tel quel |
| `vosk-model-small-en-us-0.15.tar.gz` (41 Mo) | le petit modèle d'anglais de Vosk | Alpha Cephei Inc., 2020 | Apache 2.0 | `alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip`, remballé sans rien changer en archive `.tar.gz` dont le dossier s'appelle `model` (ce que le moteur attend) |
| `vosk-model-small-fr-0.22.tar.gz` (42 Mo) | le petit modèle de français de Vosk | Alpha Cephei Inc., 2022 | Apache 2.0 (la page des modèles de Vosk ; l'archive ne porte pas de fichier de licence) | `alphacephei.com/vosk/models/vosk-model-small-fr-0.22.zip`, remballé sans rien changer, dossier `model` |

## Les téléchargements, vérifiés (29 nov. 2026)

| Fichier reçu | Adresse exacte | Taille | Contrôle |
|---|---|---|---|
| `vosk-browser-0.0.8.tgz` | `https://registry.npmjs.org/vosk-browser/-/vosk-browser-0.0.8.tgz` (le registre npm, où le projet publie son paquet) | 2 366 480 octets | la somme sha512 reçue est **celle que le registre annonce** (`sha512-df9MuChi…XZIJA==`) ; sha256 `fd16fc7e64c935d7a79cf07c8f67d84232b6485376a59144af8a234979a9a4b4` |
| `vosk-model-small-en-us-0.15.zip` | `https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip` (le site du projet Vosk) | 41 205 931 octets, la taille que le site annonce | le site ne publie pas de somme de contrôle ; sha256 du fichier reçu : `30f26242c4eb449f948e42cb302dd7a686cb29a3423a8367f99ff41780942498` (daté par le site du 8 déc. 2020) |
| `vosk-model-small-fr-0.22.zip` (30 nov. 2026 ; le créateur, à « je télécharge le modèle d'écoute français ? » : « Oui ») | `https://alphacephei.com/vosk/models/vosk-model-small-fr-0.22.zip` | 42 233 323 octets, la taille que le site annonce | pas de somme publiée ; sha256 du zip reçu : `cabf6180e177eb9b3a9a9d43a437bd5e549f3a7d09525e5d69a3fed787be12ad` ; de l'archive remballée (42 303 277 octets) : `5358c2ceaa7818721531c5a3214a4d9bd2bd028a207f9aae0964b93236b2d3e6` |

Rien n'a été installé dans Windows et aucun installateur n'a été lancé : ce sont des fichiers que l'école sert.

- **Le modèle d'anglais (41 Mo) est dans le dépôt** depuis le 29 nov. 2026 : le créateur, à « je mets le modèle d'anglais de 41 Mo dans le dépôt ? », a répondu « Oui, mets-le ». Chaque langue de plus pèsera environ 40 Mo de la même façon : à lui demander à chaque fois. Sans ce fichier, l'école marche : le bouton « répondre en parlant » ne comprend rien et l'enfant touche sa réponse.
- **Le modèle de français (42 Mo) est dans le dépôt** depuis le 30 nov. 2026 : le créateur, à « je le mets dans ton dépôt GitHub privé ? », a répondu « A oui ». Essayé ce jour-là dans le navigateur, en dictée LIBRE (sans liste de mots), avec quatre questions dites par une voix de synthèse d'adulte : modèle chargé en 4,4 s, texte rendu en 4,6 à 5,6 s ; une exacte (« pourquoi le ciel est bleu »), trois avec une petite faute (« fond » pour « font », « es ce que », « de fractions »). Jamais essayé au micro ni avec une voix d'enfant.
- **`vosk.js` est retouché** (une ligne, notée en tête du fichier, comme sa licence le demande) par
  `scripts/dev/magic-school/poser_le_moteur_d_ecoute.mjs` : un échec de la garde du modèle dans le stockage du navigateur
  n'arrête plus le chargement.
- Le moteur **garde le modèle dans le stockage du navigateur** (IndexedDB, sur l'appareil) pour ne pas le recharger à chaque fois.
- Le moteur date de décembre 2022 et n'est plus mis à jour depuis.
- Entraîné sur des voix d'adultes : sur une voix d'enfant, il se trompera plus souvent.
- À reporter dans `REFERENCES.md` du dépôt public au prochain export.
