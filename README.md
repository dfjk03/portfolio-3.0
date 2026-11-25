# Portfolio de Céline Ly

Portfolio en React avec quatre rubriques accessibles depuis le menu principal.

## Développement

Avec Node.js 22, exécuter `npm ci`, puis `npm start`.

## Vérification et publication

`npm test -- --watchAll=false --runInBand` lance les tests du configurateur et du cas interactif.
`npm run build` génère le site statique dans `build/`.

Le workflow GitHub Pages publie ce dossier après un push sur `main` lorsque GitHub Actions est sélectionné comme source dans Settings → Pages. Le contenu principal est livré en HTML. Les anciens liens vers le profil, les projets et le CV renvoient aux rubriques correspondantes.
