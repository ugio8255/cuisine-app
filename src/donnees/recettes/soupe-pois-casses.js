import { entier, ing, prudent } from './commun.js'

export default {
  id: 'soupe-pois-casses',
  nom: 'Soupe de pois cassés',
  categories: ['soupes'],
  etiquettes: ['pois cassés', 'soupe', 'légumineuse', 'végétalien'],
  portions: 4,
  temps: { preparation: 15, cuisson: [50, 65], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Passoire fine', 'Grande casserole ou cocotte', 'Cuillère en bois', 'Mixeur plongeant'],
  ingredients: [
    ing('pois', 'Pois cassés secs', 250, 'g', 'Base', 'epicerie'),
    ing('liquide', 'Eau ou bouillon de légumes peu salé', 1.25, 'l', 'Base', 'divers', { achat: false, regle: { type: 'liquide' } }),
    ing('eau-chaude', 'Eau chaude', null, null, 'Base', 'divers', { achat: false, mesure: 'au besoin', preparation: 'pour ajuster la texture' }),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en petits dés' }),
    ing('carottes', 'Carottes', 200, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en petits dés' }),
    ing('celeri', 'Céleri branche', 80, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en petits dés', facultatif: true, allergenes: ['celeri'] }),
    ing('ail', 'Ail', 1, 'gousse', 'Légumes', 'fruits-legumes', { regle: entier }),
    ing('huile', 'Huile d\'olive', 30, 'ml', 'Assaisonnement', 'epicerie'),
    ing('laurier', 'Laurier', 1, 'feuille', 'Assaisonnement', 'epices', { regle: entier }),
    ing('thym', 'Thym', 2, 'brin', 'Assaisonnement', 'fruits-legumes'),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Trier et rincer', phase: 'preparation', ingredients: ['pois'],
      texte: 'Retirer les pois abîmés, puis rincer les autres dans une passoire. Aucun trempage n\'est nécessaire.',
    },
    {
      titre: 'Faire revenir les légumes', phase: 'cuisson', duree: 6,
      minuteurs: [{ nom: 'Légumes', duree: 5 }, { nom: 'Ail', duree: 1 }],
      ingredients: ['huile', 'oignon', 'carottes', 'celeri', 'ail'],
      texte: 'Faire revenir l\'oignon, les carottes et le céleri dans l\'huile 5 min, sans les brunir. Ajouter l\'ail et remuer 1 min.',
    },
    {
      titre: 'Mouiller et écumer', phase: 'cuisson', ingredients: ['pois', 'liquide', 'laurier', 'thym'],
      texte: 'Ajouter les pois, le liquide, le laurier et le thym. Porter à frémissement et retirer l\'écume.',
    },
    {
      titre: 'Mijoter', phase: 'cuisson', duree: [45, 60], minuteur: true, ingredients: [],
      texte: 'Laisser mijoter à feu doux, couvercle entrouvert. Remuer régulièrement, surtout vers la fin : la soupe attache facilement.',
      signe: 'les pois s\'écrasent facilement et la soupe est épaisse.',
    },
    {
      titre: 'Mixer et ajuster', phase: 'repos', duree: 5, minuteur: true, ingredients: ['eau-chaude', 'sel', 'poivre'],
      texte: 'Retirer le laurier et le thym. Mixer en partie ou entièrement, selon la texture voulue. Détendre à l\'eau chaude, saler, poivrer et laisser reposer 5 min.',
    },
  ],
  vigilance: [
    'La soupe attache facilement en fin de cuisson : remuer jusqu\'au fond.',
    'Elle épaissit en refroidissant : la détendre avec un peu d\'eau.',
  ],
  substitutions: [
    { ingredient: 'celeri', par: 'rien, il est facultatif', limites: 'Le goût est un peu moins aromatique.', allergenes: [] },
  ],
  legumesSecs: {
    variete: 'Pois cassés', trempage: 'Aucun', rincage: 'Avant la cuisson', cuisson: '45 min à 1 h de mijotage',
    sel: 'À la fin', acides: 'Aucun dans cette recette', signes: 'Les pois s\'écrasent facilement',
  },
  conservation: { refrigerateur: '3 jours au plus, en boîte fermée.', congelation: 'Possible.', rechauffage: 'À feu doux avec un peu d\'eau, en remuant.' },
  sources: [
    { titre: 'Soupe pois cassés', auteur: 'Académie Culinaire de France', url: 'https://academieculinairedefrance.com/soupe-pois-casses' },
    { titre: 'Soupe de pois cassés', auteur: '3B Nutrition', url: 'https://3bnutrition.fr/recettes-du-quotidien/soupe-pois-casses/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ. Avec du bouillon, goûter avant de saler.',
    'Avec du bouillon, l\'ajouter soi-même aux courses et lire son étiquette : il peut contenir du gluten ou du céleri.',
  ],
}
