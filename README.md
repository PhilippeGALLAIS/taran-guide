# Guide TARAN+

Site-guide de l'application Android TARAN+ en 13 langues. Pages statiques publiées avec GitHub Pages.

- `index.html` : page française (adresse principale). `guide.js` : le contenu français et le fonctionnement. `guide.css` : l'apparence.
- `lang/xx.js` : les textes d'une autre langue. `img/xx/` : ses captures. Un texte ou une image absents s'affichent en anglais.
- `xx/index.html` et `sitemap.xml` : l'adresse de chaque langue et le plan du site pour les moteurs de recherche. Ces fichiers sont créés par `node outils/pages.mjs` : ne pas les modifier à la main, relancer la commande après un changement de titre, de description ou de langue.
- `doc/` : le diagramme en français et en anglais. Le diagramme anglais est créé par `node outils/diagramme.mjs` à partir du français et de `outils/diagramme-en.json`.
- `?lang=xx` ouvre le guide dans une langue.
- Ne pas supprimer `google66dbcf5e70d064db.html` : c'est la preuve de propriété demandée par Google.
