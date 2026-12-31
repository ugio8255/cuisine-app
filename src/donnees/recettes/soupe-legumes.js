import { entier, ing, prudent } from './commun.js'

export default {
  id: 'soupe-legumes',
  nom: 'Soupe de légumes',
  categories: ['soupes'],
  etiquettes: ['végétalien'],
  portions: 4,
  temps: { preparation: 15, cuisson: [30, 35], precision: 'après avoir fait revenir les légumes', repos: 0, total: [54, 59] },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Couteau et planche', 'Grande casserole ou cocotte', 'Cuillère en bois', 'Mixeur plongeant, facultatif'],
  ingredients: [
    ing('carottes', 'Carottes', 200, 'g', 'Légumes', 'fruits-legumes'),
    ing('poireau', 'Poireau', 150, 'g', 'Légumes', 'fruits-legumes', { preparation: 'blanc et vert tendre' }),
    ing('pommes-de-terre', 'Pommes de terre farineuses', 250, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en cubes de 2 cm' }),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Légumes', 'fruits-legumes'),
    ing('celeri', 'Céleri branche', 80, 'g', 'Légumes', 'fruits-legumes', { allergenes: ['celeri'] }),
    ing('courgettes', 'Courgettes', 200, 'g', 'Légumes', 'fruits-legumes'),
    ing('liquide', 'Eau ou bouillon de légumes', 1, 'l', 'Cuisson', 'epicerie', { achat: 'facultatif', regle: { type: 'liquide' } }),
    ing('huile', 'Huile d\'olive', 15, 'ml', 'Cuisson', 'epicerie'),
    ing('laurier', 'Laurier', 1, 'feuille', 'Assaisonnement', 'epices', { regle: entier }),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Préparer les légumes', phase: 'preparation', ingredients: ['carottes', 'poireau', 'pommes-de-terre', 'oignon', 'celeri', 'courgettes'],
      texte: 'Rincer le poireau en écartant ses feuilles. Couper tous les légumes en morceaux réguliers, les pommes de terre en cubes de 2 cm.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', duree: 4, minuteur: true, ingredients: ['huile', 'oignon'],
      texte: 'Faire revenir l\'oignon dans l\'huile, sans le brunir.',
    },
    {
      titre: 'Ajouter les légumes fermes', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['carottes', 'celeri', 'poireau'],
      texte: 'Ajouter les carottes, le céleri et le poireau, puis les faire revenir en remuant.',
    },
    {
      titre: 'Mouiller', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['liquide', 'laurier'],
      texte: 'Verser le liquide et ajouter le laurier. Porter à frémissement, puis lancer le minuteur.',
    },
    {
      titre: 'Ajouter les pommes de terre', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['pommes-de-terre'],
      texte: 'Ajouter les pommes de terre et poursuivre à petit frémissement.',
    },
    {
      titre: 'Ajouter les courgettes', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['courgettes'],
      texte: 'Ajouter les courgettes, plus fragiles, et terminer la cuisson.', signe: 'un couteau traverse la carotte sans résistance.',
    },
    {
      titre: 'Mixer et ajuster', phase: 'preparation', ingredients: ['sel', 'poivre'],
      texte: 'Retirer le laurier. Mixer en partie ou laisser les morceaux. Ajuster le sel, le poivre et la quantité de liquide.',
    },
  ],
  vigilance: ['Garder un frémissement : à gros bouillons, les légumes se défont.'],
  substitutions: [
    { ingredient: 'liquide', par: 'bouillon de légumes à la place de l\'eau', limites: 'Goûter avant de saler et lire l\'étiquette : il peut contenir du gluten.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', congelation: 'Possible.', rechauffage: 'À feu doux avec un peu d\'eau si besoin.' },
  sources: [
    { titre: 'Soupe de légumes maison', auteur: 'Lisette Cuisine', url: 'https://lisettecuisine.fr/la-soupe-de-legumes-maison-la-recette-facile-qui-regale' },
    { titre: 'Soupe de légumes maison : recette et variantes', auteur: 'So Cuisine', url: 'https://so-cuisine.fr/soupe-de-legumes-maison-une-methode-facile-et-des-variantes-pour-toute-la-semaine/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Lisette Cuisine déconseille de congeler la soupe si la pomme de terre est mixée.',
  ],
}
