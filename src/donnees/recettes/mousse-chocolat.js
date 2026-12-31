import { entier, ing, prudent } from './commun.js'

export default {
  id: 'mousse-chocolat',
  nom: 'Mousse au chocolat',
  categories: ['desserts'],
  etiquettes: ['sans cuisson des œufs'],
  portions: 4,
  temps: { preparation: 20, cuisson: 5, repos: [245, 250], precision: 'au bain-marie' },
  difficulte: 'moyenne',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: false },
  ustensiles: ['Casserole et saladier pour le bain-marie', 'Grand saladier', 'Batteur ou fouet', 'Maryse', 'Ramequins'],
  ingredients: [
    ing('chocolat', 'Chocolat noir', 200, 'g', 'Mousse', 'epicerie', { preparation: 'de 55 à 70 % de cacao', allergenesPossibles: ['lait', 'soja', 'fruits-a-coque'] }),
    ing('oeufs', 'Œufs', 6, 'piece', 'Mousse', 'cremerie', { preparation: 'très frais', allergenes: ['oeufs'], regle: entier }),
    ing('sucre', 'Sucre', 30, 'g', 'Mousse', 'epicerie'),
    ing('sel', 'Sel fin', 1, 'g', 'Mousse', 'epices', { regle: { ...prudent, gouter: false } }),
    ing('beurre', 'Beurre', 30, 'g', 'Mousse', 'cremerie', { facultatif: true, allergenes: ['lait'] }),
  ],
  etapes: [
    {
      titre: 'Fondre le chocolat', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['chocolat', 'beurre'],
      texte: 'Fondre le chocolat en morceaux au bain-marie, avec le beurre si on en met. Remuer jusqu\'à ce que le mélange soit lisse.',
    },
    {
      titre: 'Laisser tiédir', phase: 'repos', duree: [5, 10], minuteur: true, ingredients: [],
      texte: 'Retirer le saladier du bain-marie et laisser tiédir.', signe: 'chocolat tiède au toucher, encore fluide.',
    },
    {
      titre: 'Ajouter les jaunes', phase: 'preparation', ingredients: [{ id: 'oeufs', mention: 'les jaunes' }],
      texte: 'Séparer les blancs des jaunes. Incorporer les jaunes au chocolat tiède.',
    },
    {
      titre: 'Monter les blancs', phase: 'preparation', ingredients: [{ id: 'oeufs', mention: 'les blancs' }, 'sel', 'sucre'],
      texte: 'Fouetter les blancs avec le sel. Verser le sucre en fin de montage.', signe: 'blancs brillants qui forment un bec souple.',
    },
    {
      titre: 'Mélanger', phase: 'preparation', ingredients: [],
      texte: 'Incorporer les blancs au chocolat en trois fois, à la maryse, en soulevant la masse pour ne pas les casser. Répartir dans les ramequins et couvrir.',
    },
    {
      titre: 'Réfrigérer', phase: 'repos', duree: 240, minuteur: true, ingredients: [],
      texte: 'Laisser prendre au réfrigérateur au moins 4 h.', signe: 'mousse qui se tient à la cuillère.',
    },
  ],
  vigilance: [
    'Les œufs restent crus : les choisir très frais et garder la mousse au froid.',
    'Œufs crus déconseillés aux femmes enceintes, aux jeunes enfants, aux personnes âgées ou immunodéprimées.',
    'Un chocolat trop chaud fait retomber les blancs.',
  ],
  substitutions: [
    { ingredient: 'beurre', par: 'rien, il est facultatif', limites: 'La mousse est un peu plus légère.', allergenes: [] },
  ],
  conservation: {
    refrigerateur: '48 heures au plus, couverte. Les deux sources conseillent de la manger dans les 24 heures, à cause des œufs crus.',
    congelation: 'Ne pas congeler.',
  },
  sources: [
    { titre: 'Mousse au chocolat facile', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/mousse-au-chocolat/' },
    { titre: 'Mousse au chocolat traditionnelle', auteur: 'Marie Food Tips', url: 'https://mariefoodtips.com/mousses-au-chocolat-traditionnelle/' },
  ],
  statut: 'validee',
  notes: [
    'Les œufs sont arrondis à l\'unité : selon les portions, la mousse peut être un peu plus légère ou plus dense.',
    'Marie Food Tips utilise 4 œufs pour 200 g de chocolat et 2 heures de froid.',
  ],
}
