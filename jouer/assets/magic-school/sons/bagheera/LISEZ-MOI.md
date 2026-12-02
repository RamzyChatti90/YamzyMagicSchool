# Les sons de Bagheera

Demande du créateur, 2 déc. 2026 : « le son de Bagheera marche pas, enlève les sons que t'as faits, ça fait mal à l'oreille, et mets le son déjà existant de Bagheera ».

**Origine : ces deux miaulements sont ceux de la Magic Academy** (`frontend/src/assets/sounds/bagheera/meow-1.mp3` et `meow_jEHtSyd.mp3`, « existant, fourni pour Bagheera »,
`docs/chantiers/ambiance-sonore/SONS.md`), copiés tels quels. L'école est un projet seul : elle ne lit pas les fichiers de l'Academy, elle a les siens.

- `meow-1.mp3` : le miaou de tous les jours (il vient près de l'enfant, répond à un clic, rapporte la balle, finit son repas) ;
- `meow_jEHtSyd.mp3` : le miaou qui réclame (un petit creux, l'ennui, la réponse de Yamétoile quand il a faim).

Le troisième son de l'Academy (`cats-arguing`, deux chats qui se disputent) n'est pas repris. Le câlin, le grignotage et le refus se font **sans bruit** (il se frotte, des cœurs montent).

**Les quinze sons que Claude avait fabriqués par script (1er déc.) et le ronron synthétisé sont retirés** (ils restent dans l'historique git, commit `d8163aa00`). Plus aucun son de Bagheera n'est fabriqué.
Les règles de lecture (quand, à quel volume, jamais deux sons en rafale, silence en « moins de mouvements » et quand le son est coupé) : `src/wt/app/core/magic-school/compagnon/sons-de-bagheera.ts`.

Ces fichiers sont ignorés par le `.gitignore` (`*.mp3`) : les enregistrer avec `git add -f`, sans quoi l'export public (qui ne publie que les fichiers enregistrés) les laisserait de côté.
