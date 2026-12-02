# Les chansons de la salle de danse

Les treize chansons du créateur (30 nov. 2026 : « voici la liste des musique et un exemple au html », « Paroles et dance »), avec les paroles que le code
connaît (`wt/app/core/magic-school/danse/chansons-de-l-ecole.ts`). Le nom de chaque fichier est la `cle` de sa chanson.

**1er déc. 2026 : le créateur les publie** (« Republier avec chansons », après « se sont mes musique a moi » pour ses autres musiques). Elles sont donc dans git et sur
le site public, avec leur ligne dans `REFERENCES.md` du dépôt public.

**2 déc. 2026 : le créateur les veut importées PAR DÉFAUT** : la première fois qu'un enfant ouvre la salle de danse, l'école va chercher toutes les chansons proposées, une par une, en arrière-plan, et les permet à cet enfant (tiroir-des-musiques.service.ts `importerParDefaut`) ; pas sur une connexion qui compte (économie de données, 2G/3G, mobile) : le parent les prend alors à la main. Coupable par `localStorage yamzy_danse_import_defaut = non`.

Avant, et toujours possible : l'espace du parent les PROPOSE (il les « prend » en un geste, l'école mesure leur rythme sur l'appareil), puis le parent choisit
pour quel enfant. Aucune n'est jouée d'office. Sans elles, la salle de danse danse « au compte de Cadence » et le parent peut choisir ses propres fichiers.
Les originaux restent dans `assets/audio/ecole-danse/` (hors de git).
