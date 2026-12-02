# Les polices de l'école

Embarquées dans l'école le 29 nov. 2026 (le créateur, devant l'écran d'ouverture : « il manque le font utilisé dans yamzy magic
academy, le féerique »). L'école ne demande rien à un autre site : ces fichiers sont servis avec elle.

| Fichier | Police | Auteur | Licence | Où elle sert |
|---|---|---|---|---|
| `HennyPenny-Regular.ttf` | Henny Penny | BrownFox (Olga Umpeleva), 2011 | SIL Open Font License 1.1 (`HennyPenny-OFL.txt`) | les titres de l'ouverture : la police féerique de la Magic Academy |
| `SairaCondensed-ExtraBold.ttf` | Saira Condensed (graisse 800) | The Saira Project Authors (Omnibus-Type), 2016 | SIL Open Font License 1.1 (`SairaCondensed-OFL.txt`) | le bouton « Commencer » |
| `BarlowCondensed-SemiBold.ttf`, `-Bold.ttf`, `-ExtraBold.ttf` | Barlow Condensed (600, 700, 800) | The Barlow Project Authors, 2017 | SIL Open Font License 1.1 (`BarlowCondensed-OFL.txt`) | les titres des panneaux |
| `DMSans-Variable.ttf` | DM Sans (variable) | The DM Sans Project Authors, 2014 | SIL Open Font License 1.1 (`DMSans-OFL.txt`) | le texte des panneaux et des boutons |

Les deux dernières : ajoutées le 30 nov. 2026 (le créateur : « il manque le font de texte », puis, à la question de les télécharger et de
les ajouter, « Oui, ajoute-les »), depuis `ofl/barlowcondensed` et `ofl/dmsans`. Empreintes sha256 : SemiBold `7b619d14…5499d2d9`,
Bold `e476562e…0eeb5b65`, ExtraBold `724c9c25…d3551c260`, DM Sans `8cd08d97…2f0c1c0d`.

Source des fichiers : le dépôt public `github.com/google/fonts` (`ofl/hennypenny`, `ofl/sairacondensed`), téléchargés tels quels,
sans modification. La licence OFL permet de les embarquer et de les redistribuer avec un logiciel, à condition de garder le texte
de la licence à côté d'elles (c'est fait) et de ne pas les vendre seules.

La police du texte courant de l'Académie (Tinos) n'est **pas** embarquée : son dossier dans ce dépôt ne portait pas de fichier de
licence le jour du téléchargement, et elle pèse 520 Ko. Le texte prend la police à empattements du navigateur.

À reporter dans `REFERENCES.md` du dépôt public au prochain export.
