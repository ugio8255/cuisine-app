import { entier, ing, prudent } from './commun.js'

export default {
  id: 'omelette-nature-baveuse',
  nom: 'Omelette nature baveuse',
  categories: ['oeufs'],
  etiquettes: ['rapide'],
  portions: 2,
  // Cuisson des deux omelettes de référence, l'une après l'autre : 1 min 30 à 2 min chacune.
  temps: { preparation: 5, cuisson: [3, 4], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: false },
  ustensiles: ['Poêle antiadhésive de 24 cm', 'Bol', 'Fourchette', 'Spatule souple'],
  ingredients: [
    ing('oeufs', 'Œufs', 6, 'piece', 'Omelette', 'cremerie', { allergenes: ['oeufs'], preparation: '3 par personne', regle: entier }),
    ing('beurre', 'Beurre', 20, 'g', 'Omelette', 'cremerie', { allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 2, 'g', 'Omelette', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 0.5, 'g', 'Omelette', 'epices', { regle: prudent }),
    ing('herbes', 'Ciboulette ou persil', 5, 'g', 'Omelette', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Battre les œufs', phase: 'preparation', duree: 1 / 3, minuteur: true,
      ingredients: [{ id: 'oeufs', mention: 'total, 3 par omelette' }, { id: 'sel', mention: 'total' }, { id: 'poivre', mention: 'total' }],
      texte: 'Compter 3 œufs par omelette et préparer un bol par personne. Saler, poivrer et battre à la fourchette environ 20 s, juste pour obtenir un mélange homogène.',
    },
    {
      titre: 'Chauffer le beurre', phase: 'cuisson', ingredients: [{ id: 'beurre', mention: 'total, à partager entre les omelettes' }],
      texte: 'Chauffer la part de beurre d\'une omelette à feu moyen-vif, jusqu\'à ce qu\'il mousse sans brunir.',
    },
    {
      titre: 'Verser les œufs', phase: 'cuisson', ingredients: [{ id: 'oeufs', mention: 'total, 3 par omelette' }],
      texte: 'Verser d\'un coup les œufs d\'une seule omelette.',
    },
    {
      titre: 'Former les plis', phase: 'cuisson', duree: [1, 1.5], minuteur: true, fournee: true, ingredients: [],
      texte: 'Ramener les bords vers le centre en secouant la poêle, pour former des plis souples.',
    },
    {
      titre: 'Laisser prendre', phase: 'cuisson', duree: 0.5, minuteur: true, fournee: true, ingredients: [],
      texte: 'Ne plus toucher l\'omelette pendant 30 s.',
      signe: 'dessous pris, centre encore brillant et tremblant.',
    },
    {
      titre: 'Plier et servir', phase: 'preparation', ingredients: ['herbes'],
      texte: 'Plier l\'omelette, la glisser sur une assiette chaude et parsemer d\'herbes. Servir aussitôt, puis reprendre à l\'étape 2 pour la suivante.',
    },
  ],
  vigilance: [
    'Cuire une omelette de 3 œufs par personne, l\'une après l\'autre, plutôt qu\'une seule très épaisse.',
    'Un beurre qui brunit signale une poêle trop chaude.',
    'L\'omelette se mange aussitôt.',
  ],
  capacites: [{ nom: 'Poêle de 24 cm', type: 'pieces', parPortion: 1, piece: 'omelette', pluriel: 'omelettes', note: 'Le temps par omelette ne change pas.' }],
  substitutions: [
    { ingredient: 'herbes', par: 'rien, elles sont facultatives', limites: 'La cuisson ne change pas.', allergenes: [] },
  ],
  variantes: [{ nom: 'Bien cuite', texte: 'À la fin de l\'étape 5, baisser à feu doux et couvrir la poêle 1 min avant de plier.' }],
  conservation: { refrigerateur: 'Ne se conserve pas : à manger aussitôt.' },
  sources: [
    { titre: 'Omelette nature baveuse', auteur: 'Gustant', url: 'https://gustant.fr/blogs/recettes-saison/omelette' },
    { titre: 'Omelette nature baveuse', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/omelette/' },
  ],
  statut: 'validee',
  notes: ['Les 2 g de sel et 0,5 g de poivre pour 2 personnes sont des quantités de départ, à ajuster.'],
}
