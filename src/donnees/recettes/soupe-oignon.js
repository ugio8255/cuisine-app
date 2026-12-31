import { ing, prudent } from './commun.js'

export default {
  id: 'soupe-oignon',
  nom: 'Soupe à l\'oignon gratinée',
  categories: ['soupes'],
  etiquettes: ['cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 20, cuisson: [62, 67], repos: 0 },
  difficulte: 'facile',
  // Dépend du bouillon choisi : « végétarien » n'est pas annoncé.
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande casserole ou cocotte', 'Cuillère en bois', 'Bols allant au four'],
  ingredients: [
    ing('oignons', 'Oignon jaune', 800, 'g', 'Soupe', 'fruits-legumes', { preparation: 'émincé' }),
    ing('beurre', 'Beurre', 50, 'g', 'Soupe', 'cremerie', { allergenes: ['lait'] }),
    ing('huile', 'Huile neutre', 15, 'ml', 'Soupe', 'epicerie'),
    ing('sucre', 'Sucre', 5, 'g', 'Soupe', 'epicerie'),
    ing('farine', 'Farine', 15, 'g', 'Soupe', 'epicerie', { allergenes: ['gluten'] }),
    ing('bouillon', 'Bouillon de bœuf ou de légumes', 1.2, 'l', 'Soupe', 'epicerie', { allergenesPossibles: ['celeri'], regle: { type: 'liquide' } }),
    ing('vin', 'Vin blanc sec', 100, 'ml', 'Soupe', 'boissons', { facultatif: true, allergenes: ['sulfites'] }),
    ing('pain', 'Pain rassis', 4, 'tranche', 'Gratin', 'boulangerie', { allergenes: ['gluten'] }),
    ing('fromage', 'Gruyère ou emmental râpé', 120, 'g', 'Gratin', 'cremerie', { allergenes: ['lait'] }),
    ing('thym', 'Thym', null, null, 'Assaisonnement', 'fruits-legumes', { mesure: 'au goût' }),
    ing('laurier', 'Laurier', null, null, 'Assaisonnement', 'epices', { mesure: 'au goût' }),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { preparation: 'après avoir goûté le bouillon', regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Caraméliser les oignons', phase: 'cuisson', duree: [35, 40], minuteur: true, ingredients: ['beurre', 'huile', 'oignons', 'sucre'],
      texte: 'Fondre le beurre avec l\'huile et ajouter les oignons. Les cuire à feu doux en remuant régulièrement, plus souvent vers la fin. Ajouter le sucre dans les dernières minutes.',
      signe: 'oignons fondants, brun doré, jamais noirs.',
    },
    {
      titre: 'Ajouter la farine', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['farine'],
      texte: 'Saupoudrer de farine et remuer pour enrober les oignons.',
    },
    {
      titre: 'Mouiller et mijoter', phase: 'cuisson', duree: 20, minuteur: true, ingredients: ['vin', 'bouillon', 'thym', 'laurier', 'sel', 'poivre'],
      texte: 'Verser le vin, si on en met, en grattant le fond. Ajouter le bouillon et les herbes, puis laisser mijoter. Retirer le laurier, goûter, puis saler et poivrer.',
    },
    {
      titre: 'Gratiner', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['pain', 'fromage'], 
      texte: 'Chauffer le gril du four. Répartir la soupe dans les bols, poser le pain, couvrir de fromage et passer sous le gril en surveillant.', signe: 'fromage fondu et doré.',
    },
  ],
  vigilance: [
    'Caraméliser lentement : un oignon brûlé rend la soupe amère.',
    'Utiliser des bols qui supportent le gril et les sortir avec des gants : ils sont brûlants.',
    'Le bouillon et le fromage sont déjà salés : goûter avant de saler.',
  ],
  substitutions: [
    { ingredient: 'vin', par: 'rien, il est facultatif', limites: 'La soupe est un peu plus douce.', allergenes: [] },
    { ingredient: 'bouillon', par: 'bœuf ou légumes, au choix', limites: 'Avec un bouillon de légumes, la soupe ne contient plus de viande.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée, sans le pain ni le fromage.', rechauffage: 'Jusqu\'au frémissement, puis gratiner au moment de servir.' },
  sources: [
    { titre: 'Soupe à l\'oignon gratinée', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/soupe-oignon.html' },
    { titre: 'Soupe à l\'oignon gratinée', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/soupe-a-l-oignon/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Ce qu\'on mange ce soir conseille 2 jours de conservation pour la soupe seule.',
  ],
}
