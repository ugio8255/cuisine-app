import { entier, ing } from './commun.js'

export default {
  id: 'tiramisu',
  nom: 'Tiramisu',
  categories: ['desserts'],
  etiquettes: ['cuisine italienne', 'sans cuisson'],
  portions: 4,
  temps: { preparation: 25, cuisson: 0, repos: 360 },
  difficulte: 'moyenne',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['{moule}', 'Deux saladiers', 'Batteur ou fouet', 'Maryse', 'Assiette creuse', 'Petite passoire'],
  ingredients: [
    ing('mascarpone', 'Mascarpone', 500, 'g', 'Crème', 'cremerie', { allergenes: ['lait'] }),
    ing('oeufs', 'Œufs', 4, 'piece', 'Crème', 'cremerie', { preparation: 'très frais, blancs et jaunes séparés', allergenes: ['oeufs'], regle: entier }),
    ing('sucre', 'Sucre', 100, 'g', 'Crème', 'epicerie'),
    ing('sel', 'Sel fin', 1, 'g', 'Crème', 'epices', { regle: { type: 'prudent' } }),
    ing('boudoirs', 'Boudoirs', 200, 'g', 'Montage', 'epicerie', { allergenes: ['gluten', 'oeufs'], allergenesPossibles: ['lait'] }),
    ing('cafe', 'Café fort', 300, 'ml', 'Montage', 'boissons', { preparation: 'refroidi' }),
    ing('cacao', 'Cacao amer', 10, 'g', 'Montage', 'epicerie'),
  ],
  etapes: [
    {
      titre: 'Blanchir les jaunes', phase: 'preparation', ingredients: [{ id: 'oeufs', mention: 'les jaunes' }, 'sucre', 'mascarpone'],
      texte: 'Fouetter les jaunes avec le sucre, puis incorporer le mascarpone sans trop battre.', signe: 'mélange pâle et mousseux, puis crème lisse.',
    },
    {
      titre: 'Monter les blancs', phase: 'preparation', ingredients: [{ id: 'oeufs', mention: 'les blancs' }, 'sel'],
      texte: 'Fouetter les blancs avec le sel, puis les incorporer délicatement à la crème avec la maryse.', signe: 'blancs fermes, crème aérée.',
    },
    {
      titre: 'Monter en deux couches', phase: 'preparation', recipient: true, ingredients: ['cafe', 'boudoirs'],
      texte: 'Tremper très vite les boudoirs dans le café froid. Alterner deux fois une couche de boudoirs et une couche de crème.',
    },
    {
      titre: 'Réfrigérer', phase: 'repos', duree: 360, minuteur: true, ingredients: [],
      texte: 'Couvrir et laisser au réfrigérateur au moins 6 h, idéalement une nuit.',
    },
    {
      titre: 'Poudrer de cacao', phase: 'preparation', ingredients: ['cacao'],
      texte: 'Poudrer le dessus de cacao à travers une petite passoire, juste avant de servir.',
    },
  ],
  vigilance: [
    'Trempage éclair : un boudoir trop imbibé s\'effondre et rend du café.',
    'Les œufs restent crus : les choisir très frais et garder le tiramisu au froid.',
    'Œufs crus déconseillés aux femmes enceintes, aux jeunes enfants, aux personnes âgées ou immunodéprimées.',
  ],
  moule: { nom: 'Plat', longueur: 30, largeur: 20, note: 'Garder deux couches de boudoirs.' },
  substitutions: [
    { ingredient: 'boudoirs', par: 'biscuits à la cuillère', limites: 'Plus tendres : les tremper encore plus vite.', allergenes: ['gluten', 'oeufs'] },
  ],
  conservation: { refrigerateur: '48 heures au plus, couvert, à cause des œufs crus.' },
  sources: [
    { titre: 'Tiramisu classique', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/tiramisu/' },
    { titre: 'Tiramisu', auteur: '100g', url: 'https://100g.fr/recettes/tiramisu/' },
  ],
  statut: 'validee',
  notes: [
    'Le plat de 30 × 20 cm vient de Ce qu\'on mange ce soir, qui compte 8 personnes pour la même quantité de crème : les parts sont ici généreuses.',
    'Les œufs sont arrondis à l\'unité selon les portions.',
  ],
}
