# Les pièces posées par leur fiche

Un fichier 3D et une fiche par pièce (`<cle>.fiche.json`) ; `index.json` dit lesquelles sont posées. Déplacer une pièce : changer `ancre`
(x, y, z du jeu) et `cap_deg` dans sa fiche. La retirer : l'ôter de l'index. Ni le château ni sa carte ne sont refaits.

- Les jardins : `scripts/glb/magic-school/jardins_du_chateau.py` (les modèles) et `fiches_des_jardins.py` (les places).
- `tour-fermee.glb` : `scripts/glb/magic-school/tour_fermee_du_film.py` (session du film), version 2.
- `porte-des-marques.glb` : `scripts/glb/magic-school/porte_des_quatre_marques.py` (session du film), version 2.
- `fenetre-verte-de-la-tour.glb` : `scripts/glb/magic-school/fenetre_verte_de_la_tour.py` (session du film). Elle se pose
  sur la face **dehors** du fût de t2, à 55 de haut. ⚠ Son verre est **éteint** : un seul nœud, `deco_fenetre_verte_de_la_tour_verre`,
  s'allume à la fin de l'épisode un du film — au début, « il y a une tour sans fenêtre éclairée ».

- `chambre-de-l-enfant.glb` : `scripts/glb/magic-school/chambre_de_l_enfant.py`. La chambre d'un enfant dans la
  résidence : deux niveaux (le jour en bas, la nuit sur la mezzanine), 18,0 × 19,0 × 13,15 à l'intérieur, soit
  exactement un étage de résidence. Elle est **autoportante** (son sol, ses murs, son plafond), parce que les
  résidences de l'école n'ont plus ni sol ni cloison. Quatre nœuds comptent pour le jeu :
  `deco_chambre_de_l_enfant_toile` (où l'on peint), `…_cadre_1` à `…_cadre_4` (où l'on accroche),
  `…_rayonnage_livres`, et ses trois `sol_`. ⚠ La toile est **blanche** et les cadres **vides** : le dessin est celui
  de l'enfant, rien n'est peint d'avance.

Tout est modelé par nos scripts Blender : aucune image, aucune pièce d'un tiers.
