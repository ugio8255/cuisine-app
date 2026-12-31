import { ing, prudent } from './commun.js'

export default {
  id: 'curry-legumes-coco',
  nom: 'Curry de légumes au lait de coco',
  categories: ['currys-wok'],
  etiquettes: ['végétalien selon la pâte de curry'],
  portions: 4,
  temps: { preparation: 20, cuisson: [24, 26], repos: 5 },
  difficulte: 'facile',
  // Le gluten dépend de la pâte de curry : « sans gluten » n'est pas annoncé.
  regimes: { vegetarien: true, sansGluten: false, sansLactose: true },
  ustensiles: ['Couteau et planche', 'Sauteuse ou cocotte avec couvercle', 'Cuillère en bois', 'Râpe'],
  ingredients: [
    ing('patate-douce', 'Patate douce', 300, 'g', 'Légumes', 'fruits-legumes', { preparation: 'poids épluché, en dés de 2 cm' }),
    ing('carottes', 'Carottes', 200, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en dés de 2 cm' }),
    ing('courgettes', 'Courgettes', 200, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en demi-lunes épaisses' }),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Légumes', 'fruits-legumes'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('gingembre', 'Gingembre frais', 10, 'g', 'Sauce', 'fruits-legumes'),
    ing('pate-curry', 'Pâte de curry jaune ou rouge', 15, 'g', 'Sauce', 'epicerie', {
      preparation: 'sans poisson ni crevettes', regle: prudent, allergenesPossibles: ['gluten', 'crustaces', 'poissons', 'soja'],
    }),
    ing('lait-coco', 'Lait de coco entier', 400, 'ml', 'Sauce', 'conserves'),
    ing('eau', 'Eau', 100, 'ml', 'Sauce', 'divers', { achat: false, regle: { type: 'liquide' } }),
    ing('huile', 'Huile neutre', 30, 'ml', 'Sauce', 'epicerie'),
    ing('sel', 'Sel fin', 5, 'g', 'Pour finir', 'epices', { preparation: 'seulement après avoir goûté', regle: prudent }),
    ing('citron-vert', 'Jus de citron vert', 15, 'ml', 'Pour finir', 'fruits-legumes'),
    ing('coriandre-fraiche', 'Coriandre fraîche', 10, 'g', 'Pour finir', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Tout préparer d\'avance', phase: 'preparation', ingredients: ['patate-douce', 'carottes', 'courgettes', 'oignon', 'ail', 'gingembre'],
      texte: 'Couper la patate douce et les carottes en dés de 2 cm, les courgettes en demi-lunes épaisses. Émincer l\'oignon, hacher l\'ail et râper le gingembre avant d\'allumer le feu.',
    },
    {
      titre: 'Faire revenir l\'oignon', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['huile', 'oignon'],
      texte: 'Faire revenir l\'oignon dans l\'huile en remuant.',
    },
    {
      titre: 'Réveiller les épices', phase: 'cuisson', duree: 1, minuteur: true, ingredients: ['ail', 'gingembre', 'pate-curry'],
      texte: 'Ajouter l\'ail, le gingembre et la pâte de curry. Remuer sans arrêt.',
    },
    {
      titre: 'Cuire les légumes fermes', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['patate-douce', 'carottes', 'eau'],
      texte: 'Ajouter la patate douce, les carottes et l\'eau. Couvrir et laisser mijoter.',
    },
    {
      titre: 'Ajouter coco et courgettes', phase: 'cuisson', duree: [8, 10], minuteur: true, ingredients: ['lait-coco', 'courgettes'],
      texte: 'Verser le lait de coco et ajouter les courgettes. Garder un frémissement doux, sans faire bouillir.', signe: 'légumes tendres et sauce qui nappe la cuillère.',
    },
    {
      titre: 'Finir et laisser reposer', phase: 'repos', duree: 5, minuteur: true, ingredients: ['citron-vert', 'sel', 'coriandre-fraiche'],
      texte: 'Hors du feu, ajouter le jus de citron vert. Goûter avant de saler, car la pâte de curry est déjà salée. Parsemer de coriandre et laisser reposer. Servir avec du riz, non compris dans les ingrédients.',
    },
  ],
  vigilance: [
    'Ne pas faire bouillir fort le lait de coco : il se sépare.',
    'Le piquant dépend de la pâte de curry : commencer par peu et en rajouter après avoir goûté.',
    'Lire l\'étiquette de la pâte de curry : certaines contiennent du poisson ou des crevettes et ne sont pas végétariennes.',
  ],
  substitutions: [
    { ingredient: 'pate-curry', par: 'pâte jaune ou rouge, au choix', limites: 'La puissance varie selon la couleur et la marque : ajuster la dose après avoir goûté.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', rechauffage: 'À feu doux, sans faire bouillir.' },
  sources: [
    { titre: 'Curry de légumes coco', auteur: 'À deux mains', url: 'https://a-deux-mains.com/curry-de-legumes-coco-la-recette-facile-qui-change-tout' },
    { titre: 'Curry de légumes végétarien au lait de coco', auteur: 'Carnets de Cuisine', url: 'https://carnetsdecuisine.com/recette-facile-de-curry-de-legumes-vegetarien-au-lait-de-coco' },
  ],
  statut: 'validee',
  notes: ['Les 15 g de pâte de curry et 5 g de sel pour 4 personnes sont des quantités de départ. Saler seulement après avoir goûté.'],
}
