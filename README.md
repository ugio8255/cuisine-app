# Cuisine

Application de plats et recettes, pensée pour le téléphone, installable et utilisable hors ligne.

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | développement |
| `npm test` | tests de calcul, de données, de recherche et de courses |
| `npm run test:navigateur` | construit l'application et teste les parcours dans Chromium |
| `SITE=https://…/ npm run test:site` | contrôle le site publié |
| `npm run icones` | régénère les PNG depuis `public/icone.svg` |

Aspect : les couleurs sont en tête de `src/styles.css`. `--accent` sert aux aplats et aux traits, `--lien` au petit texte. `tests/aspect.js` contrôle contraste, zones tactiles de 44 px et débordement, en clair et en sombre.

Chaque envoi sur `master` lance les tests, puis publie sur GitHub Pages.

## Ajouter une catégorie

Une ligne dans `src/donnees/categories.js`. Rayons, unités et allergènes : `src/donnees/referentiels.js`.

## Ajouter une recette

1. Créer `src/donnees/recettes/<identifiant>.js` et l'ajouter à `RECETTES` dans `index.js` du même dossier.
2. Lui donner une ligne dans `FRAIS` (`src/donnees/saisons.js`) : voir « Saison ».
3. Lancer `npm test` : chaque défaut est nommé.

Une recette entre au menu seulement si `statut` vaut `'validee'`, si elle a au moins une source et si le contrôle ne trouve aucun défaut. Un défaut dans une recette fait aussi échouer les tests, donc la publication.

### Recette

| Champ | Contenu |
|---|---|
| `id`, `nom` | identifiant stable en minuscules et tirets, nom affiché |
| `categories` | identifiants, la principale d'abord |
| `etiquettes` | textes libres, lus par la recherche |
| `portions` | portions de référence |
| `temps` | `{ preparation, cuisson, repos }` en minutes ou `[min, max]`, `precision` (« par omelette »), `total` si la source en donne un autre que la somme |
| `difficulte` | `facile`, `moyenne`, `difficile` |
| `regimes` | `{ vegetarien, sansGluten, sansLactose }`, tous obligatoires, `true` ou `false` |
| `ustensiles`, `vigilance`, `erreurs`, `notes` | listes de textes ; `notes` sert aux limites |
| `ingredients`, `etapes` | voir plus bas |
| `substitutions` | `{ ingredient, par, limites, allergenes }`, avec `quantite` et `unite` si le poids change |
| `variantes` | `{ nom, texte }` |
| `conservation` | `{ temperatureAmbiante, refrigerateur, congelation, rechauffage }` |
| `capacites` | `{ nom, type: 'recipient' ou 'fournees', portionsMax, note }`, pour les avertissements, ou `{ nom, type: 'pieces', parPortion, piece, pluriel, environ, note }` pour ce qui cuit une pièce à la fois |
| `moule` | `{ nom, diametre }` ou `{ nom, longueur, largeur }` en cm, et `note` : taille conseillée à épaisseur égale quand les portions changent |
| `temps.selonMoule` | `true` si le temps de cuisson ne vaut que pour le moule rond de référence ; « {moule} » dans `ustensiles` suit alors les portions |
| `conseilsPortions` | `[{ min, max, texte }]`, par exemple deux poulets pour 8 |
| `legumesSecs` | `{ variete, trempage, rincage, cuisson, sel, acides, signes }`, tous remplis si présent |
| `sources` | `{ titre, auteur, url }` en https, ou `reference` pour un livre |
| `statut` | `a-valider` ou `validee` |

### Saison

`FRAIS` donne les ingrédients frais principaux de chaque recette, `[]` pour « toute l'année » : une recette oubliée fait échouer `npm test`. Comptent les légumes présents à 150 g au moins et les herbes qui font le plat ; ni oignon, ni ail, ni citron, ni herbe qui parfume seulement. La saison est faite des mois communs à ces ingrédients. Les mois de `MOIS_PRODUITS` viennent de l'ADEME ou du ministère de l'Agriculture, jamais d'une estimation. `MOIS_FIXES` garde les mois donnés par une mission quand ils s'en écartent.

### Ingrédient

`id`, `nom`, `quantite` (nombre, `[min, max]` ou `null` pour « selon le goût »), `unite`, `preparation`, `groupe`, `rayon`, `allergenes` (liste obligatoire, vide s'il n'y en a pas), `allergenesPossibles` (selon le produit, par exemple un bouillon), `facultatif`, `regle`, `mesure` (texte affiché quand `quantite` vaut `null`, « un filet »), `achat: false` pour l'exclure des courses (eau), `achat: 'facultatif'` pour l'y proposer sans l'imposer.

Le même ingrédient doit porter le même `nom` d'une recette à l'autre pour s'additionner dans les courses. Sinon, donner un nom commun dans `NOMS_COURSES` (`src/donnees/referentiels.js`).

| `regle.type` | Recalcul |
|---|---|
| absent | proportionnel |
| `prudent` | hausse réduite (`part`, 0,75 par défaut), baisse proportionnelle ; `gouter: true` affiche « goûter et ajuster » |
| `agent` | proportionnel, à peser, signalé : levure chimique, gélatine |
| `liquide` | `fixe` : part qui s'évapore quel que soit le nombre ; sinon fourchette `parts`, `[0.7, 1]` par défaut |
| `entier` | arrondi au `pas`, 1 par défaut, jamais sous `min` |
| `fixe` | inchangé |

`regle.note` ajoute une consigne toujours affichée, par exemple « couvrir largement ».

### Étape

`titre`, `texte`, `phase` (`preparation`, `cuisson`, `repos`), `ingredients`, `duree` (minutes ou `[min, max]`), `temperature` (`{ valeur, lieu }` en °C), `minuteur` (`true` ou minutes) ou `minuteurs` (`[{ nom, duree }]` si l'étape enchaîne plusieurs temps), `signe`, `regleTemps`, `fournee: true` si l'étape est refaite à chaque fournée ou pièce (cuisson et total suivent), `recipient: true` pour rappeler à cette étape les conseils de moule et de portions.

Dans `ingredients`, un identifiant reprend la quantité totale. Pour un ingrédient réparti sur plusieurs étapes : `{ id, quantite }` pour une part, `{ id, solde: true }` pour ce qui reste, `{ id, mention }` pour une simple précision.

Ne pas écrire de quantité dans `texte` : elle ne suivrait pas les portions. Écrire `{identifiant}` pour afficher celle d'un ingrédient de l'étape.

`regleTemps` : `{ critere, reference, valeurs: [{ nom, duree }] }`, où `reference` est le rang de la valeur de base. C'est la seule façon de faire varier une durée.

## Tests

Les données génériques de `tests/fixtures` ne servent qu'au mode `essai`. Un test vérifie qu'elles sont absentes de la version publiée.
