import { entier, ing } from './commun.js'

export default {
  id: 'gateau-yaourt',
  nom: 'Gâteau au yaourt',
  categories: ['desserts'],
  etiquettes: ['goûter'],
  portions: 8,
  temps: { preparation: 10, cuisson: [30, 35], precision: 'dans un moule de 22 cm', selonMoule: true, repos: 10 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['{moule}', 'Saladier', 'Bol', 'Fouet', 'Spatule', 'Grille'],
  ingredients: [
    ing('yaourt', 'Yaourt nature entier', 125, 'g', 'Pâte', 'cremerie', { allergenes: ['lait'] }),
    ing('sucre', 'Sucre', 210, 'g', 'Pâte', 'epicerie'),
    ing('farine', 'Farine T55', 210, 'g', 'Pâte', 'epicerie', { allergenes: ['gluten'] }),
    ing('oeufs', 'Œufs', 3, 'piece', 'Pâte', 'cremerie', { allergenes: ['oeufs'], regle: entier }),
    ing('huile', 'Huile neutre', 60, 'ml', 'Pâte', 'epicerie'),
    ing('levure', 'Levure chimique', 5.5, 'g', 'Pâte', 'epicerie', { regle: { type: 'agent' } }),
    ing('sel', 'Sel fin', 1, 'g', 'Pâte', 'epices', { regle: { type: 'prudent' } }),
    ing('vanille', 'Sucre vanillé ou zeste de citron', 7, 'g', 'Pâte', 'epicerie', { facultatif: true }),
    ing('beurre-moule', 'Beurre', null, null, 'Moule', 'cremerie', { mesure: 'un peu', preparation: 'pour le moule', allergenes: ['lait'] }),
    ing('farine-moule', 'Farine T55', null, null, 'Moule', 'epicerie', { mesure: 'un peu', preparation: 'pour le moule', allergenes: ['gluten'] }),
  ],
  etapes: [
    {
      titre: 'Préparer le moule', phase: 'preparation', recipient: true, ingredients: ['beurre-moule', 'farine-moule'],
      texte: 'Préchauffer le four à 180 °C. Beurrer et fariner le moule, ou le tapisser de papier cuisson.',
    },
    {
      titre: 'Mélanger yaourt, sucre et œufs', phase: 'preparation', ingredients: ['yaourt', 'sucre', 'vanille', 'oeufs'],
      texte: 'Fouetter le yaourt avec le sucre et le parfum choisi. Ajouter les œufs un par un.',
    },
    {
      titre: 'Incorporer la farine', phase: 'preparation', ingredients: ['farine', 'levure', 'sel'],
      texte: 'Mélanger la farine, la levure et le sel à part. Les incorporer à la pâte sans trop la travailler.',
    },
    {
      titre: 'Ajouter l\'huile', phase: 'preparation', ingredients: ['huile'],
      texte: 'Verser l\'huile et mélanger juste assez pour obtenir une pâte lisse.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [30, 35], minuteur: true, recipient: true, ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Verser la pâte dans le moule et enfourner. Ne pas ouvrir le four avant 25 min.', signe: 'gâteau gonflé et doré, lame sèche une fois piquée au centre.',
    },
    {
      titre: 'Tiédir et démouler', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Laisser tiédir dans le moule, puis démouler sur une grille.',
    },
  ],
  vigilance: [
    'Ne pas ouvrir le four avant 25 min : le gâteau peut retomber.',
    'Le temps dépend de l\'épaisseur de pâte : la lame sèche au centre décide.',
  ],
  moule: { nom: 'Moule rond', diametre: 22, note: 'Le temps affiché vaut pour un moule de 22 cm : surveiller et se fier à la lame sèche au centre.' },
  conseilsPortions: [{ min: 16, texte: 'Pour 16 parts, préférer deux moules de 22 cm à un seul très grand.' }],
  substitutions: [
    { ingredient: 'vanille', par: 'sucre vanillé ou zeste de citron, au choix', limites: 'Parfum seulement : la pâte ne change pas.', allergenes: [] },
  ],
  conservation: { temperatureAmbiante: '3 jours sous cloche ou en boîte fermée.' },
  sources: [
    { titre: 'Gâteau au yaourt', auteur: 'Cuisine de Chef', url: 'https://cuisine-de-chef.fr/gateau-au-yaourt/' },
    { titre: 'Gâteau au yaourt de grand-mère', auteur: 'Remède de Grand-Mère', url: 'https://remedegrandmere.fr/gateau-yaourt-grand-mere/' },
  ],
  statut: 'validee',
  notes: [
    'Remède de Grand-Mère annonce 2 à 3 jours de conservation et juge l\'ouverture du four sans risque : la consigne prudente est gardée ici.',
    'Peser la levure : trop en mettre peut faire retomber le gâteau.',
    'Les œufs sont arrondis à l\'unité : la pâte peut être un peu plus souple ou plus ferme selon les parts.',
  ],
}
