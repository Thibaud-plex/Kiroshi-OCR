# Kiroshi::OCR

Scanner et solveur pour le mini-jeu Breach Protocol (Protocole d'intrusion) de Cyberpunk 2077.
Prends la grille en photo, la page lit les codes et te montre le chemin à suivre, case par case.

## Mettre la page en ligne avec GitHub Pages

1. Sur GitHub, crée un nouveau dépôt (par exemple `kiroshi-ocr`), en **public**.
2. Clique sur **« uploading an existing file »** et glisse **tous les fichiers** de ce dossier (pas le dossier lui-même).
3. Valide avec **« Commit changes »**.
4. Va dans **Settings → Pages**. Dans « Branch », choisis `main` et `/ (root)`, puis **Save**.
5. Attends une à deux minutes. L'adresse de ta page s'affiche en haut de cette même page :
   `https://<ton-compte>.github.io/kiroshi-ocr/`
6. Ouvre-la sur ton téléphone, puis « Ajouter à l'écran d'accueil » depuis le menu du navigateur.

## Important

- Garde tous les fichiers ensemble, au même endroit : la page en a besoin pour lire les codes.
- Ouvrir `index.html` directement depuis ton téléphone ou ton PC (double-clic) ne marchera pas pour la lecture des photos : il faut passer par une adresse web (GitHub Pages).

## Contenu

- `index.html` : la page (interface, repérage de la grille, lecture des codes, calcul du chemin)
- `tesseract.min.js`, `worker.min.js`, `worker-wrap.js`, `tesseract-core-*.wasm.js` : le module qui lit le texte sur la photo (Tesseract.js, licence Apache 2.0)
- `eng-traineddata-b64.txt` : les données de lecture du module
