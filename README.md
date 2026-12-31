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

Chaque envoi sur `master` lance les tests, puis publie sur GitHub Pages.

## Ajouter une catégorie

Une ligne dans `src/donnees/categories.js`. Rayons, unités et allergènes : `src/donnees/referentiels.js`.

## Ajouter une recette

1. Créer `src/donnees/recettes/<identifiant>.js` et l'ajouter à `RECETTES` dans `index.js` du même dossier.
2. Lancer `npm test` : chaque défaut est nommé.

Une recette entre au menu seulement si `statut` vaut `'validee'`, si elle a au moins une source et si le contrôle ne trouve aucun défaut. Un défaut dans une recette fait aussi échouer les tests, donc la publication.

### Recette

| Champ | Contenu |
|---|---|
| `id`, `nom` | identifiant stable en minuscules et tirets, nom affiché |
| `categories` | identifiants, la principale d'abord |
| `etiquettes` | textes libres, lus par la recherche |
| `portions` | portions de référence |
| `temps` | `{ preparation, cuisson, repos }` en minutes, `total` si la source en donne un autre que la somme |
| `difficulte` | `facile`, `moyenne`, `difficile` |
| `regimes` | `{ vegetarien, sansGluten, sansLactose }`, tous obligatoires, `true` ou `false` |
| `ustensiles`, `erreurs`, `notes` | listes de textes ; `notes` sert aux limites |
| `ingredients`, `etapes` | voir plus bas |
| `substitutions` | `{ ingredient, par, limites, allergenes }` |
| `conservation` | `{ refrigerateur, congelation, rechauffage }` |
| `capacites` | `{ nom, type: 'recipient' ou 'fournees', portionsMax, note }`, pour les avertissements |
| `legumesSecs` | `{ variete, trempage, rincage, cuisson, sel, acides, signes }`, tous remplis si présent |
| `sources` | `{ titre, auteur, url }` en https, ou `reference` pour un livre |
| `statut` | `a-valider` ou `validee` |

### Ingrédient

`id`, `nom`, `quantite` (nombre, `[min, max]` ou `null` pour « selon le goût »), `unite`, `preparation`, `groupe`, `rayon`, `allergenes` (liste obligatoire, vide s'il n'y en a pas), `facultatif`, `regle`.

Le même ingrédient doit porter le même `nom` d'une recette à l'autre pour s'additionner dans les courses.

| `regle.type` | Recalcul |
|---|---|
| absent | proportionnel |
| `prudent` | hausse réduite (`part`, 0,75 par défaut), baisse proportionnelle ; `gouter: true` affiche « goûter et ajuster » |
| `agent` | proportionnel, à peser, signalé : levure chimique, gélatine |
| `liquide` | `fixe` : part qui s'évapore quel que soit le nombre ; sinon fourchette `parts`, `[0.7, 1]` par défaut |
| `entier` | arrondi au `pas`, 1 par défaut |
| `fixe` | inchangé |

### Étape

`titre`, `texte`, `phase` (`preparation`, `cuisson`, `repos`), `ingredients` (identifiants), `duree` (minutes ou `[min, max]`), `temperature` (`{ valeur, lieu }` en °C), `minuteur` (`true` ou minutes), `signe`, `regleTemps`.

Ne pas écrire de quantité dans `texte` : elle ne suivrait pas les portions.

`regleTemps` : `{ critere, reference, valeurs: [{ nom, duree }] }`, où `reference` est le rang de la valeur de base. C'est la seule façon de faire varier une durée.

## Tests

Les données génériques de `tests/fixtures` ne servent qu'au mode `essai`. Un test vérifie qu'elles sont absentes de la version publiée.
