import { ing, prudent } from './commun.js'

export default {
  id: 'taboule-semoule',
  nom: 'Taboulé de semoule aux herbes',
  categories: ['entrees-salades'],
  etiquettes: ['végétalien', 'sans cuisson'],
  portions: 4,
  temps: { preparation: 20, cuisson: 0, repos: 35 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: true },
  ustensiles: ['Grand saladier avec couvercle', 'Bouilloire ou casserole', 'Fourchette', 'Couteau et planche', 'Passoire'],
  ingredients: [
    ing('semoule', 'Semoule de blé fine', 250, 'g', 'Semoule', 'epicerie', { allergenes: ['gluten'] }),
    ing('eau', 'Eau bouillante', 250, 'ml', 'Semoule', 'divers', { achat: false }),
    ing('huile', 'Huile d\'olive', 75, 'ml', 'Semoule', 'epicerie'),
    ing('tomates', 'Tomates', 300, 'g', 'Légumes et herbes', 'fruits-legumes'),
    ing('concombre', 'Concombre', 200, 'g', 'Légumes et herbes', 'fruits-legumes'),
    ing('oignon', 'Oignon rouge', 60, 'g', 'Légumes et herbes', 'fruits-legumes', { preparation: 'ou oignon nouveau' }),
    ing('persil', 'Persil plat', 30, 'g', 'Légumes et herbes', 'fruits-legumes'),
    ing('menthe', 'Menthe fraîche', 15, 'g', 'Légumes et herbes', 'fruits-legumes'),
    ing('citron', 'Jus de citron', 60, 'ml', 'Assaisonnement', 'fruits-legumes'),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Gonfler la semoule', phase: 'repos', duree: 5, minuteur: true, ingredients: ['semoule', 'eau', 'huile'],
      texte: 'Verser la semoule dans le saladier avec l\'huile et l\'eau bouillante. Mélanger une fois, couvrir et laisser gonfler.',
      signe: 'eau entièrement absorbée.',
    },
    {
      titre: 'Égrener', phase: 'preparation', ingredients: [],
      texte: 'Séparer les grains à la fourchette, sans écraser la semoule, et la laisser refroidir.',
    },
    {
      titre: 'Couper légumes et herbes', phase: 'preparation', ingredients: ['tomates', 'concombre', 'oignon', 'persil', 'menthe'],
      texte: 'Couper les tomates, le concombre et l\'oignon en petits dés. Égoutter les tomates si elles sont très juteuses. Ciseler le persil et la menthe.',
    },
    {
      titre: 'Mélanger et réfrigérer', phase: 'repos', duree: 30, minuteur: true, ingredients: ['citron', 'sel', 'poivre'],
      texte: 'Mélanger la semoule, les légumes, les herbes, le jus de citron, le sel et le poivre. Couvrir et laisser au réfrigérateur au moins 30 min. Goûter à nouveau avant de servir.',
    },
  ],
  vigilance: [
    'Égoutter les tomates très juteuses : leur jus détrempe la semoule.',
    'Respecter la quantité d\'eau : trop d\'eau rend la semoule pâteuse.',
  ],
  substitutions: [
    { ingredient: 'oignon', par: 'oignon nouveau ou oignon rouge, au choix', limites: 'L\'oignon rouge est plus piquant.', allergenes: [] },
  ],
  conservation: { refrigerateur: '48 heures en boîte fermée.' },
  sources: [
    { titre: 'Taboulé traditionnel', auteur: 'Stéphane Larue', url: 'https://stephanelarue.com/ce-taboule-traditionnel-se-prepare-en-seulement-25-minutes/' },
    { titre: 'Taboulé', auteur: '100g', url: 'https://100g.fr/recettes/taboule/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les sources divergent sur la semoule : eau chaude pour Stéphane Larue, jus de citron et eau froide pendant 2 heures pour 100g.',
  ],
}
