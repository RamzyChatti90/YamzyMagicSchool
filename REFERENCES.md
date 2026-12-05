# Références et crédits de la Yamzy Magic School

Ce fichier est **public et modifiable par tous**. Il liste ce que l’école doit à d’autres : un modèle 3D, une police, une
bibliothèque de code, un programme de leçons. La page d’accueil de l’école le lit et l’affiche tel quel.

**Une référence manque, ou une ligne est fausse ?** Vous êtes l’auteur ou l’autrice d’un élément utilisé ici et vous ne vous
voyez pas dans la liste : ajoutez-vous vous-même.

1. Cliquez sur le crayon « Edit this file » en haut de ce fichier, sur GitHub.
2. Ajoutez une ligne au tableau, ou corrigez celle qui vous concerne. Une ligne = `| quoi | qui | licence | où dans l’école |`.
3. Proposez la modification (« Propose changes ») : elle est relue, puis publiée.

*This file is public and editable. If you are the author of something used here and you are not credited, please add
yourself: edit the table below and propose the change.*

L’école n’a **aucun but commercial**, et toute utilisation commerciale est interdite : voir [LICENCE.md](LICENCE.md).

## Les références

| Ce qui est utilisé | Auteur ou source | Licence | Où dans l’école |
|---|---|---|---|
| Le programme des leçons : quelles notions, dans quel ordre | Fiches de leçons et cahiers du CM1 de « La classe de Mallory », www.laclassedemallory.net | © leur autrice ; documents non redistribués | L’ordre et les titres des notions. Aucun texte ni exercice n’est repris : les leçons, les exemples et les exercices sont écrits par nous |
| Le corps de base animé des avatars | Quaternius, quaternius.com | CC0 1.0 | Tous les personnages : chaque avatar est habillé et modelé pour le jeu sur ce corps |
| Bagheera, le chat de la classe : le corps animé « Cat Walk » | LostBoyz2078, sketchfab.com/3d-models/cat-walk-915680200c064815bba75e008ba9efb5 | CC BY-NC 4.0 (creativecommons.org/licenses/by-nc/4.0 ; usage non commercial) ; modifié : repeint à plat sans texture, le chapeau de mage, le collier et le grelot ajoutés (modelés par nous sous Blender) | Le chat de la classe et des histoires, et le corps de chat que l’enfant peut prendre|
| Le livre de la bibliothèque : « Storybook Challenge - Hansel and Gretel page 6 » | nickheitzman, sketchfab.com/nickheitzman | CC BY 4.0 ; modifié : la scène du conte retirée, les pages remplacées par celles des histoires de l’école | Le livre 3D où l’on lit les histoires, à la bibliothèque de la classe |
| three.js | Les auteurs de three.js, threejs.org | MIT | Toute la 3D : le monde, la classe, les avatars, le jardin, les animaux |
| three-mesh-bvh | Garrett Johnson et les contributeurs, github.com/gkjohnson/three-mesh-bvh | MIT | Les rayons du monde : la vue s’arrête devant les murs, le vol ne les traverse pas |
| Draco, le décodeur des modèles compressés | Google | Apache 2.0 | `assets/draco/`, tel que livré avec three.js |
| MediaPipe Tasks Vision : la bibliothèque qui lit le visage, et son modèle (Face Landmarker) | The MediaPipe Authors (Google), mediapipe.dev | Apache 2.0 (le texte est à côté des fichiers) | Le regard de l’enfant, seulement si le parent l’a permis. Le paquet `@mediapipe/tasks-vision` 0.10.14 est embarqué sans modification dans `assets/magic-school/regard/mediapipe/` (sa provenance et ses empreintes y sont écrites) : rien n’est chargé d’Internet |
| Angular | Google et les contributeurs d’Angular | MIT | L’application |
| RxJS, zone.js, tslib | Leurs auteurs | Apache 2.0, MIT, 0BSD | Dépendances de l’application |
| Tailwind CSS, PostCSS, Autoprefixer | Leurs auteurs | MIT | La construction des feuilles de style |
| Les polices Barlow Condensed, DM Sans, Inter, Poppins, Plus Jakarta Sans, JetBrains Mono | Leurs créateurs, servies par Google Fonts | SIL Open Font License 1.1 | Les titres et les textes de l’école et de cette page |
| Spring Boot | Les contributeurs de Spring | Apache 2.0 | Le petit serveur du foyer, sur le poste du parent |
| H2 Database | Les auteurs de H2 | MPL 2.0 ou EPL 1.0 | La base du foyer, sur le poste du parent |
| Blender | Blender Foundation, blender.org | GNU GPL (un outil : rien de Blender n’est redistribué) | Le modelage du monde, des classes, du jardin, des animaux et des avatars |
| La voix et l’écoute | Le navigateur de l’appareil (interface Web Speech) | Selon le navigateur | Lire les phrases à voix haute (les leçons, les histoires en bande dessinée) ; reconnaître une réponse dite, si le parent l’a permis |
| Le monde de l’école : le château, le lac, la gare, le train | RamzyChatti90 : modelé par scripts sous Blender pour la Yamzy Magic Academy, puis allégé pour l’école | © tous droits réservés | Le monde où l’enfant se promène. Les salles de la Magic Academy, sa forêt et ses souterrains n’y sont pas |
| NeuroEye V1, le suivi des yeux par webcam (logiciel expérimental) | RamzyChatti90 | © tous droits réservés | Les calculs du regard (mesures du visage, calibration en quinze points, lissage)|
| La feuille des bandes dessinées « Yamzy World Comics » | RamzyChatti90 | © tous droits réservés | Les planches des histoires (cases, plaques, bulles)|
| Yamzy World, le jeu d’où vient l’école, et Yamzy World Arcanum, le projet dont elle fait partie | RamzyChatti90 | © tous droits réservés | Les avatars, le tableau à la craie, l’habillage des écrans |
| La musique de fond (quatre morceaux : « Through the Gilded Pass », « Arrival at First Light », « Tracks to the Horizon », « Patient Under Glass ») et la sonnerie de l’école | RamzyChatti90 (les morceaux ont été créés avec l’aide d’une IA) | © tous droits réservés | La musique douce de l’école (le parent règle son volume, de 0 à 100) et la sonnerie : `assets/magic-school/musique/` |
| Les treize chansons de la salle de danse (« Le jardin s’endort », « Wings of the Golden Forest », « Un, Deux, Trois, Saber », « Magic in My Pocket »…) et leurs paroles | RamzyChatti90 | © tous droits réservés | La salle de danse et le karaoké : le parent les choisit pour son enfant, l’école suit le rythme et affiche les paroles : `assets/magic-school/danse/musiques/` |
| Yamétoile, l’ange gardien de l’enfant : le modèle « Luma - Super Mario Galaxy Fan Art » | fogo00, sketchfab.com/fogo00 (sketchfab.com/3d-models/luma-super-mario-galaxy-fan-art-d40d0bfbbc904ed88d85a9d25d0502a4) | CC BY 4.0 (creativecommons.org/licenses/by/4.0/) ; utilisé tel quel. Le personnage représenté appartient à l’éditeur du jeu vidéo dont il est tiré : la licence est celle que l’auteur donne à son modèle | L’ange gardien : il vole à côté de l’enfant et le salue : `assets/agents/YAMETOILE.glb` |
| La police Bangers | The Bangers Project Authors (Vernon Adams), dépôt public google/fonts | SIL Open Font License 1.1 (le texte est à côté du fichier) | Les cartons et les affiches du film |
| La police Comic Neue (400, 700) | The Comic Neue Project Authors (Craig Rozynski), dépôt public google/fonts | SIL Open Font License 1.1 (le texte est à côté du fichier) | Les paroles du film |
| Le corbeau, le Crow du film : « Crow » | Alexei Ostapenko, sketchfab.com/alexanders823 (sketchfab.com/3d-models/crow-d5a9b0df4da3493688b63ce42c8a83e2) | CC BY 4.0 (creativecommons.org/licenses/by/4.0/) ; modifié : animation découpée, compressé pour le web | Le Crow du film « Les sceaux, la saison » (le train, ses perchoirs, ses vols, les bandes-annonces) : `jouer/theatre/assets/games/corbeau-du-film.glb` |
| Volteron, le rat du docteur Fulgurin dans le film : « Lab Mouse » | Just8, sketchfab.com/Just8 (sketchfab.com/3d-models/lab-mouse-b8817926c0c74e43b6664a3fb0f76960) | CC BY 4.0 (creativecommons.org/licenses/by/4.0/) ; modifié : proportions, couleurs, animations, compressé | Le rat du film « Les sceaux, la saison » (sur l’épaule du docteur et dans ses courses) : `jouer/theatre/assets/agents/labo/rat-du-film.glb` |
