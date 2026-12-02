# Le modèle du corps (MediaPipe Pose), pour le jeu de danse

Téléchargé le 30 nov. 2026, sur l'accord du créateur (« Oui, télécharge »). L'école le sert : rien n'est demandé à internet quand on joue.

| Fichier | Ce que c'est | Auteur | Licence | Source |
|---|---|---|---|---|
| `pose_landmarker_lite.task` (5 777 746 octets) | MediaPipe Pose Landmarker, version légère (float16, version 1) | The MediaPipe Authors (Google LLC) | Apache 2.0 (texte : `../../regard/mediapipe/LICENCE-APACHE-2.0.txt`) | `storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task` |

- sha256 : `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`. La source ne publie pas de somme de contrôle à côté du fichier.
- Non modifié. Il contient `pose_detector.tflite` et `pose_landmarks_detector.tflite`.
- Essayé avec le moteur déjà embarqué (`../../regard/mediapipe/`, tasks-vision 0.10.14) sur une image unie : chargé en 0,65 s, détection 0,4 s au premier appel,
  aucun corps trouvé (c'est juste), aucune demande hors de la machine. **Jamais essayé avec une vraie caméra ni un enfant.**
- L'image de la caméra est analysée dans la page ; elle n'est ni gardée ni envoyée.
