import { ing, prudent } from './commun.js'

export default {
  id: 'chili-con-carne',
  nom: 'Chili con carne',
  categories: ['viandes'],
  etiquettes: ['bœuf', 'cuisine tex-mex'],
  portions: 4,
  temps: { preparation: 15, cuisson: 55, repos: 5 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: true },
  ustensiles: ['Cocotte ou sauteuse large avec couvercle', 'Passoire', 'Cuillère en bois', 'Assiette'],
  ingredients: [
    ing('boeuf', 'Bœuf haché', 500, 'g', 'Viande et haricots', 'boucherie'),
    ing('haricots', 'Haricots rouges en conserve', 480, 'g', 'Viande et haricots', 'conserves', { preparation: 'poids égoutté, rincés' }),
    ing('tomates', 'Tomates concassées avec leur jus', 400, 'g', 'Sauce', 'conserves'),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Sauce', 'fruits-legumes'),
    ing('poivron', 'Poivron rouge', 150, 'g', 'Sauce', 'fruits-legumes'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('concentre', 'Concentré de tomate', 25, 'g', 'Sauce', 'conserves'),
    ing('eau', 'Eau', 200, 'ml', 'Sauce', 'divers', { achat: false, regle: { type: 'liquide' } }),
    ing('huile', 'Huile neutre', 20, 'ml', 'Sauce', 'epicerie'),
    ing('cumin', 'Cumin moulu', 4, 'g', 'Épices', 'epices', { regle: prudent }),
    ing('paprika', 'Paprika doux', 3, 'g', 'Épices', 'epices', { regle: prudent }),
    ing('origan', 'Origan séché', 1, 'g', 'Épices', 'epices', { regle: prudent }),
    ing('piment', 'Piment de Cayenne', 0.5, 'g', 'Épices', 'epices', { regle: prudent }),
    ing('sel', 'Sel fin', 6, 'g', 'Épices', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Épices', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Préparer', phase: 'preparation', ingredients: ['oignon', 'poivron', 'ail', 'haricots'],
      texte: 'Émincer l\'oignon, couper le poivron en dés et hacher l\'ail. Égoutter et rincer les haricots.',
    },
    {
      titre: 'Dorer le bœuf', phase: 'cuisson', duree: 8, minuteur: true, recipient: true, ingredients: [{ id: 'huile', quantite: 10 }, 'boeuf'],
      texte: 'Chauffer la moitié de l\'huile. Dorer la viande en deux fournées, environ 8 min en tout, en l\'émiettant. La réserver sur une assiette.',
    },
    {
      titre: 'Cuire oignon et poivron', phase: 'cuisson', duree: 6, minuteur: true, ingredients: [{ id: 'huile', solde: true }, 'oignon', 'poivron'],
      texte: 'Verser le reste d\'huile, puis faire revenir l\'oignon et le poivron.',
    },
    {
      titre: 'Réveiller les épices', phase: 'cuisson', duree: 1, minuteur: true, ingredients: ['ail', 'concentre', 'cumin', 'paprika', 'origan', 'piment'],
      texte: 'Ajouter l\'ail, le concentré de tomate et les épices. Remuer sans les laisser noircir.',
    },
    {
      titre: 'Mijoter à demi couvert', phase: 'cuisson', duree: 25, minuteur: true, ingredients: ['tomates', 'eau', 'boeuf', 'sel', 'poivre'],
      texte: 'Ajouter les tomates, l\'eau, la viande, le sel et le poivre. Porter à frémissement, couvrir à demi et laisser mijoter en remuant de temps en temps.',
      signe: 'bœuf cuit à cœur, sans partie rosée.',
    },
    {
      titre: 'Ajouter les haricots', phase: 'cuisson', duree: 15, minuteur: true, ingredients: ['haricots'],
      texte: 'Ajouter les haricots et poursuivre à découvert.', signe: 'haricots chauds et entiers, sauce épaissie.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 5, minuteur: true, ingredients: [],
      texte: 'Couper le feu et laisser reposer. Goûter, puis ajuster le sel et le piment.',
    },
  ],
  vigilance: [
    'Le bœuf haché doit être cuit à cœur : au moins 71 °C à la sonde selon Cuisineo.',
    'Commencer par peu de piment : il se rajoute, il ne se retire pas.',
    'Ne pas surcharger la cocotte en dorant la viande : elle rendrait de l\'eau.',
  ],
  conseilsPortions: [{ min: 5, texte: 'Dorer le bœuf en davantage de fournées, sans surcharger la cocotte : cette étape dure alors plus longtemps.' }],
  substitutions: [
    { ingredient: 'piment', par: 'rien', limites: 'Le chili ne pique plus, la cuisson ne change pas.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', congelation: 'Possible.', rechauffage: 'À feu doux, jusqu\'à ce que le plat soit bien chaud à cœur.' },
  sources: [
    { titre: 'Chili con carne', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/chili-con-carne.html' },
    { titre: 'Chili con carne maison', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/chili-con-carne/' },
  ],
  statut: 'validee',
  notes: [
    'Le sel, le poivre et les épices sont des quantités de départ, à ajuster.',
    'Les sources divergent sur la conservation : 3 jours pour Ce qu\'on mange ce soir, 48 heures pour Cuisineo.',
  ],
}
