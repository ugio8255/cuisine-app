import { entier, ing } from './commun.js'

export default {
  id: 'crepes-sucrees',
  nom: 'Crêpes sucrées',
  categories: ['desserts'],
  etiquettes: ['goûter'],
  portions: 4,
  // 12 crêpes, 2 min chacune.
  temps: { preparation: 10, cuisson: 24, repos: 30 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Saladier', 'Fouet', 'Louche', 'Poêle à crêpes de 24 cm', 'Spatule'],
  ingredients: [
    ing('farine', 'Farine T55', 250, 'g', 'Pâte', 'epicerie', { allergenes: ['gluten'] }),
    ing('oeufs', 'Œufs', 3, 'piece', 'Pâte', 'cremerie', { allergenes: ['oeufs'], regle: entier }),
    ing('lait', 'Lait', 500, 'ml', 'Pâte', 'cremerie', { allergenes: ['lait'] }),
    ing('sucre', 'Sucre', 30, 'g', 'Pâte', 'epicerie'),
    ing('beurre', 'Beurre', 50, 'g', 'Pâte', 'cremerie', { preparation: 'fondu', allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 2, 'g', 'Pâte', 'epices', { regle: { type: 'prudent' } }),
    ing('parfum', 'Vanille ou zeste de citron', null, null, 'Pâte', 'epicerie', { mesure: 'au goût', facultatif: true }),
    ing('beurre-poele', 'Beurre', null, null, 'Cuisson', 'cremerie', { mesure: 'un peu', preparation: 'pour la poêle', allergenes: ['lait'] }),
  ],
  etapes: [
    {
      titre: 'Mélanger la pâte', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel', 'oeufs', 'lait', 'beurre', 'parfum'],
      texte: 'Mélanger la farine, le sucre et le sel. Incorporer les œufs, puis le lait peu à peu en fouettant. Ajouter le beurre fondu et le parfum choisi.',
      signe: 'pâte lisse, fluide comme de la crème liquide.',
    },
    {
      titre: 'Laisser reposer la pâte', phase: 'repos', duree: 30, minuteur: true, ingredients: [],
      texte: 'Couvrir la pâte et la laisser reposer. La remuer avant de cuire.',
    },
    {
      titre: 'Cuire les crêpes', phase: 'cuisson', duree: 2, minuteurs: [{ nom: 'Première face', duree: 1 }, { nom: 'Seconde face', duree: 1 }], fournee: true, recipient: true,
      ingredients: ['beurre-poele'],
      texte: 'Chauffer la poêle et la beurrer légèrement. Verser une fine louche de pâte en inclinant la poêle. Cuire environ 1 min, retourner et cuire encore 1 min. Recommencer jusqu\'à la fin de la pâte.',
      signe: 'bords qui se décollent, dessous doré.',
    },
  ],
  vigilance: [
    'La première crêpe sert d\'essai : régler le feu et la quantité de pâte.',
    'Si la pâte épaissit pendant le repos, la détendre avec un peu de lait.',
  ],
  capacites: [{ nom: 'Poêle de 24 cm', type: 'pieces', parPortion: 3, piece: 'crêpe', pluriel: 'crêpes', environ: true }],
  substitutions: [
    { ingredient: 'parfum', par: 'vanille ou zeste de citron, au choix', limites: 'Parfum seulement : la pâte ne change pas.', allergenes: [] },
  ],
  conservation: { refrigerateur: '48 heures, empilées et filmées.', rechauffage: 'À la poêle.' },
  sources: [
    { titre: 'Crêpes', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/crepes.html' },
    { titre: 'Pâte à crêpes facile', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/pate-a-crepes/' },
  ],
  statut: 'validee',
  notes: [
    'Le nombre de crêpes dépend de la poêle et de la louche : environ 12 pour 4 personnes.',
    'Les œufs sont arrondis à l\'unité selon les portions.',
  ],
}
