import { auGout, ing, selPoivre } from './commun.js'

export default {
  id: 'soupe-butternut',
  nom: 'Soupe de courge butternut',
  categories: ['soupes'],
  etiquettes: ['velouté', 'hiver'],
  portions: 4,
  temps: { preparation: 15, cuisson: 25, repos: 0 },
  difficulte: 'facile',
  // Sans gluten seulement avec un bouillon certifié : non annoncé.
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Couteau et planche', 'Grande casserole ou cocotte avec couvercle', 'Cuillère en bois', 'Mixeur plongeant'],
  ingredients: [
    ing('courge', 'Courge butternut', 800, 'g', 'Soupe', 'fruits-legumes', { preparation: 'poids épluché, en cubes de 2 cm' }),
    ing('oignon', 'Oignon', 1, 'piece', 'Soupe', 'fruits-legumes', { preparation: 'émincé' }),
    ing('beurre', 'Beurre', 30, 'g', 'Soupe', 'cremerie', { allergenes: ['lait'] }),
    ing('bouillon', 'Bouillon de légumes', 800, 'ml', 'Soupe', 'epicerie', { allergenesPossibles: ['gluten', 'celeri'], regle: { type: 'liquide' } }),
    ing('creme', 'Crème liquide', 100, 'ml', 'Soupe', 'cremerie', { allergenes: ['lait'] }),
    ...selPoivre,
    auGout('muscade', 'Muscade râpée', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Préparer les légumes', phase: 'preparation', ingredients: ['courge', 'oignon'],
      texte: 'Retirer la peau, les graines et les filaments de la courge. La couper en cubes réguliers et émincer l\'oignon.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', ingredients: ['beurre', 'oignon', 'courge'],
      texte: 'Fondre le beurre à feu moyen et y faire suer l\'oignon en remuant. Ajouter la courge et l\'enrober de beurre.',
      signe: 'l\'oignon est translucide, sans couleur brune.',
    },
    {
      titre: 'Mouiller et cuire', phase: 'cuisson', duree: 25, minuteur: true, ingredients: ['bouillon'],
      texte: 'Verser le bouillon et porter à ébullition. Baisser le feu, couvrir et lancer le minuteur au premier frémissement.',
      signe: 'un cube de courge s\'écrase sans effort.',
    },
    {
      titre: 'Mixer', phase: 'preparation', ingredients: [],
      texte: 'Retirer du feu. Mixer longuement, mixeur bien plongé dans la soupe : elle est brûlante.',
      signe: 'la soupe est lisse, sans morceaux.',
    },
    {
      titre: 'Ajouter la crème', phase: 'preparation', ingredients: ['creme', 'sel', 'poivre', 'muscade'],
      texte: 'Incorporer la crème et réchauffer doucement si besoin, sans faire bouillir. Goûter, saler, poivrer, et râper la muscade si on en met.',
    },
  ],
  vigilance: [
    'Ne plus faire bouillir après la crème : elle pourrait trancher.',
    'Soupe trop épaisse : ajouter un peu d\'eau chaude, louche par louche.',
  ],
  erreurs: [
    'Couper des cubes inégaux : les gros restent durs et la soupe garde des morceaux.',
    'Colorer l\'oignon : il rend la soupe amère.',
  ],
  substitutions: [
    { ingredient: 'bouillon', par: 'eau', limites: 'Le goût est plus doux : saler un peu plus.', allergenes: [] },
    { ingredient: 'beurre', par: 'huile d\'olive', limites: 'Le goût change, pas la cuisson. La crème contient toujours du lait.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours au plus, en boîte fermée.', congelation: '2 mois, sans la crème, à ajouter après décongélation.', rechauffage: 'À feu doux, sans faire bouillir.' },
  sources: [
    { titre: 'Velouté onctueux à la courge butternut', auteur: 'L\'Ustensile', url: 'https://lustensile.fr/recette/butternut-recette-soupe-veloute-onctueux-a-la-courge-butternut/' },
    { titre: 'Soupe de courge butternut', auteur: 'Food and Cuisine', url: 'https://foodandcuisine.com/soupe-de-courge-butternut-recette-facile-et-rapide' },
  ],
  statut: 'validee',
  notes: [
    'Le temps pour faire suer l\'oignon et atteindre le frémissement n\'est pas compté.',
    'L\'Ustensile ajoute une pomme de terre et remplace le beurre par de l\'huile d\'olive. Food and Cuisine met moins de beurre, de bouillon et de crème, et ajoute de l\'ail.',
  ],
}
