import { entier, ing, selPoivre } from './commun.js'

export default {
  id: 'cabillaud-poireaux',
  nom: 'Cabillaud au four, fondue de poireaux',
  categories: ['poissons'],
  etiquettes: ['hiver'],
  portions: 4,
  temps: { preparation: 15, cuisson: [27, 30], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: false },
  ustensiles: ['Couteau et planche', 'Sauteuse avec couvercle', 'Plat à four', 'Papier absorbant'],
  ingredients: [
    ing('cabillaud', 'Dos de cabillaud', 4, 'piece', 'Poisson', 'poissonnerie', { preparation: '150 g chacun', allergenes: ['poissons'], regle: entier }),
    ing('citron', 'Citron', 0.5, 'piece', 'Poisson', 'fruits-legumes', { preparation: 'le jus', regle: { type: 'entier', pas: 0.25 } }),
    ing('poireaux', 'Poireaux', 600, 'g', 'Fondue de poireaux', 'fruits-legumes', { preparation: 'blanc et vert tendre, émincés' }),
    ing('beurre', 'Beurre', 30, 'g', 'Fondue de poireaux', 'cremerie', { allergenes: ['lait'] }),
    ing('creme', 'Crème liquide', 100, 'ml', 'Fondue de poireaux', 'cremerie', { allergenes: ['lait'] }),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Préparer', phase: 'preparation', ingredients: ['poireaux', 'cabillaud'],
      texte: 'Préchauffer le four à 180 °C. Émincer finement les poireaux, puis bien les rincer et les égoutter. Sécher le poisson avec du papier absorbant et retirer les arêtes.',
    },
    {
      titre: 'Fondre les poireaux', phase: 'cuisson', duree: 15, minuteur: true, ingredients: ['beurre', 'poireaux'],
      texte: 'Fondre le beurre à feu doux, ajouter les poireaux et une pincée de sel. Couvrir au début, puis remuer régulièrement.',
      signe: 'les poireaux sont tendres, sans couleur.',
    },
    {
      titre: 'Ajouter la crème', phase: 'preparation', recipient: true, ingredients: ['creme', 'sel', 'poivre'],
      texte: 'Hors du feu, mélanger la crème aux poireaux. Goûter, saler et poivrer. Étaler la fondue dans le plat.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [12, 15], minuteur: true, ingredients: ['cabillaud'], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Poser les dos de cabillaud sur la fondue, les saler légèrement et enfourner.',
      signe: 'la chair est opaque et se sépare en lamelles.',
    },
    {
      titre: 'Finir et servir', phase: 'preparation', ingredients: ['citron'],
      texte: 'Arroser de jus de citron et servir aussitôt.',
    },
  ],
  vigilance: [
    'L\'épaisseur des dos fixe le temps : vérifier le centre et prolonger s\'il n\'est pas opaque.',
    'Pour une personne fragile, cuire le poisson à cœur : 63 °C au centre.',
  ],
  erreurs: [
    'Cuire les poireaux à feu vif : ils colorent au lieu de fondre.',
    'Trop cuire le poisson : il sèche et s\'effrite.',
  ],
  conseilsPortions: [{ min: 5, texte: 'Prendre un plat plus grand, ou deux plats : les dos doivent tenir en une seule couche.' }],
  substitutions: [
    { ingredient: 'cabillaud', par: 'filets de cabillaud', limites: 'Plus fins, ils cuisent plus vite : vérifier plus tôt.', allergenes: ['poissons'] },
    { ingredient: 'creme', par: 'crème fraîche', limites: 'La fondue est plus épaisse.', allergenes: ['lait'] },
  ],
  conservation: { refrigerateur: '24 heures en boîte fermée.' },
  sources: [
    { titre: 'Dos de cabillaud au four à la crème et aux poireaux', auteur: 'Niceland Seafood', url: 'https://nicelandseafood.fr/blogs/recipes/dos-de-cabillaud-au-four-a-la-creme' },
    { titre: 'Fondue de poireaux et son cabillaud', auteur: 'Basilic et Mirabelle', url: 'https://basilicetmirabelle.fr/fondue-de-poireaux-et-son-cabillaud/' },
  ],
  statut: 'validee',
  notes: [
    'Au four à 180 °C, Niceland Seafood compte 15 à 18 min pour des dos de 150 à 180 g, Basilic et Mirabelle 10 à 15 min pour des filets.',
    'Les deux sources ajoutent du vin blanc et mettent plus de crème (20 et 25 cl). Aucune ne met de citron : il est ajouté ici au service.',
    'Basilic et Mirabelle cuit la fondue 20 min.',
  ],
}
