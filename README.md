# Portfolio de Céline Ly

Portfolio en React avec quatre rubriques accessibles depuis le menu principal.

## Développement

Avec Node.js 22, exécuter `npm ci`, puis `npm start`.

## Vérification et publication

`npm test -- --watchAll=false --runInBand` lance le test de navigation.
`npm run build` génère le site statique dans `build/`.

Le workflow GitHub Pages publie ce dossier après un push sur `main` lorsque GitHub Actions est sélectionné comme source dans Settings → Pages. Les liens internes utilisent un fragment (par exemple `#/project`) pour pouvoir ouvrir ou actualiser chaque rubrique directement.
