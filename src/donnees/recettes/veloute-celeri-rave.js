import { ing, selPoivre } from './commun.js'

export default {
  id: 'veloute-celeri-rave',
  nom: 'Velouté de céleri-rave',
  categories: ['soupes'],
  etiquettes: ['soupe', 'hiver'],
  portions: 4,
  temps: { preparation: 15, cuisson: 25, repos: 0 },
  difficulte: 'facile',
  // Dépend du bouillon choisi : ni « végétarien » ni « sans gluten » ne sont annoncés.
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Couteau et planche', 'Grande casserole ou cocotte', 'Cuillère en bois', 'Mixeur plongeant'],
  ingredients: [
    ing('celeri-rave', 'Céleri-rave', 600, 'g', 'Velouté', 'fruits-legumes', { allergenes: ['celeri'] }),
    ing('pommes-de-terre', 'Pommes de terre', 300, 'g', 'Velouté', 'fruits-legumes'),
    ing('oignon', 'Oignon', 1, 'piece', 'Velouté', 'fruits-legumes', { preparation: 'émincé' }),
    ing('beurre', 'Beurre', 30, 'g', 'Velouté', 'cremerie', { allergenes: ['lait'] }),
    ing('bouillon', 'Bouillon', 800, 'ml', 'Velouté', 'epicerie', { preparation: 'de légumes ou de volaille', allergenesPossibles: ['gluten', 'celeri'], regle: { type: 'liquide' } }),
    ing('creme', 'Crème liquide', 100, 'ml', 'Velouté', 'cremerie', { allergenes: ['lait'] }),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Préparer les légumes', phase: 'preparation', ingredients: ['celeri-rave', 'pommes-de-terre', 'oignon'],
      texte: 'Éplucher le céleri-rave et les pommes de terre, puis les couper en cubes de même taille. Émincer l\'oignon.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', ingredients: ['beurre', 'oignon'],
      texte: 'Fondre le beurre à feu moyen et y faire suer l\'oignon en remuant.', signe: 'l\'oignon est translucide, sans couleur brune.',
    },
    {
      titre: 'Mouiller et cuire', phase: 'cuisson', duree: 25, minuteur: true, ingredients: ['celeri-rave', 'pommes-de-terre', 'bouillon'],
      texte: 'Ajouter les légumes et le bouillon, puis porter à ébullition. Baisser le feu et lancer le minuteur au premier frémissement.',
      signe: 'une lame traverse le céleri sans résistance.',
    },
    {
      titre: 'Mixer', phase: 'preparation', ingredients: [],
      texte: 'Retirer du feu. Mixer finement, mixeur bien plongé dans la soupe : elle est brûlante.', signe: 'le velouté est lisse, sans morceaux.',
    },
    {
      titre: 'Ajouter la crème', phase: 'preparation', ingredients: ['creme', 'sel', 'poivre'],
      texte: 'Incorporer la crème et réchauffer doucement si besoin. Goûter, saler et poivrer.',
    },
  ],
  vigilance: [
    'Saler à la fin : le bouillon est déjà salé.',
    'Velouté trop épais : ajouter un peu de bouillon chaud ou d\'eau, peu à peu.',
  ],
  erreurs: [
    'Couper des cubes inégaux : les gros restent fermes et le velouté garde des morceaux.',
    'Réchauffer à feu vif : le velouté se sépare.',
  ],
  substitutions: [
    { ingredient: 'beurre', par: 'huile', limites: 'Le goût change, pas la cuisson. La crème contient toujours du lait.', allergenes: [] },
    { ingredient: 'bouillon', par: 'légumes ou volaille, au choix', limites: 'Avec un bouillon de légumes, le velouté ne contient pas de viande.', allergenes: [] },
  ],
  conservation: { refrigerateur: '2 à 3 jours en boîte fermée.', congelation: 'Possible, en petites portions.', rechauffage: 'À feu très doux, pour qu\'il ne se sépare pas.' },
  sources: [
    { titre: 'Velouté de céleri-rave', auteur: 'Cuisine-facile.net', url: 'https://www.cuisine-facile.net/recette-de-Veloute-de-celeri-rave-51/' },
    { titre: 'Velouté de céleri-rave à la pomme de terre et à la crème', auteur: 'Générosité de la nature', url: 'https://www.generositedelanature.com/veloute-de-celeri-recette-creme/' },
  ],
  statut: 'validee',
  notes: [
    'Le temps pour faire suer l\'oignon et atteindre le frémissement n\'est pas compté.',
    'Les deux sources prennent 1 l de bouillon, davantage de crème (15 et 20 cl) et de l\'huile à la place du beurre.',
    'Générosité de la nature met 500 g de céleri-rave et 200 g de pommes de terre.',
  ],
}
