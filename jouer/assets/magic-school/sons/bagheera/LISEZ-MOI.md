# Les sons de Bagheera

Demande du créateur, 1er déc. 2026 : « il manque le son MP3 de miaulement de Bagheera ».

**Origine : ces quinze sons sont fabriqués par un script, rien n'est téléchargé ni enregistré ni repris d'une œuvre.**
`scripts/audio/bagheera/fabriquer_sons.py` (modèle source-filtre : un train d'impulsions glottiques à hauteur glissante, filtré par des formants qui glissent
comme « m-i-a-ou », un peu de souffle et de vibrato ; ronron périodique sur 3 s ; grignotage et lapement faits de bruit filtré). RamzyChatti90, CC BY-NC 4.0.

Mono, 44,1 kHz, MP3 96 kbit/s, environ -16 LUFS, jamais écrêtés ; les mesures relues dans les MP3 sont dans `scripts/audio/bagheera/rapport.txt`.
Les règles de lecture (quand, à quel volume, jamais deux fois de suite, silence en « moins de mouvements » et quand le son est coupé) :
`src/wt/app/core/magic-school/compagnon/sons-de-bagheera.ts`.

Ces fichiers sont ignorés par le `.gitignore` (`*.mp3`) : les enregistrer avec `git add -f`, sans quoi l'export public (qui ne publie que les fichiers enregistrés) les laisserait de côté.
