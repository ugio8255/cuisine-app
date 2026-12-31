import { entier, ing, prudent } from './commun.js'

export default {
  id: 'blanquette-veau',
  nom: 'Blanquette de veau',
  categories: ['mijotes'],
  etiquettes: ['veau', 'cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 25, cuisson: 107, repos: 5 },
  difficulte: 'moyenne',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande cocotte avec couvercle', 'Poêle', 'Casserole', 'Fouet', 'Passoire fine', 'Écumoire', 'Bol'],
  ingredients: [
    ing('veau', 'Veau à blanquette', 800, 'g', 'Viande et bouillon', 'boucherie', { preparation: 'épaule ou collier, en cubes de 4 cm' }),
    ing('carottes', 'Carottes', 200, 'g', 'Viande et bouillon', 'fruits-legumes'),
    ing('poireau', 'Poireau', 100, 'g', 'Viande et bouillon', 'fruits-legumes', { preparation: 'le blanc seulement' }),
    ing('oignon', 'Oignon jaune', 100, 'g', 'Viande et bouillon', 'fruits-legumes', { preparation: 'piqué des clous de girofle' }),
    ing('girofle', 'Clous de girofle', 2, 'piece', 'Viande et bouillon', 'epices', { regle: entier }),
    ing('celeri', 'Céleri branche', 50, 'g', 'Viande et bouillon', 'fruits-legumes', { allergenes: ['celeri'] }),
    ing('bouquet', 'Bouquet garni', 1, 'piece', 'Viande et bouillon', 'fruits-legumes', { regle: entier }),
    ing('eau', 'Eau', 1.5, 'l', 'Viande et bouillon', 'divers', { achat: false, regle: { type: 'liquide', note: 'de quoi couvrir la viande' } }),
    ing('champignons', 'Champignons de Paris', 250, 'g', 'Champignons', 'fruits-legumes'),
    ing('beurre', 'Beurre', 60, 'g', 'Sauce', 'cremerie', { allergenes: ['lait'] }),
    ing('farine', 'Farine', 40, 'g', 'Sauce', 'epicerie', { allergenes: ['gluten'] }),
    ing('bouillon', 'Bouillon de cuisson filtré', 600, 'ml', 'Sauce', 'divers', { achat: false, preparation: 'prélevé à l\'étape 4' }),
    ing('creme', 'Crème liquide entière', 200, 'ml', 'Sauce', 'cremerie', { allergenes: ['lait'] }),
    ing('jaune', 'Jaune d\'œuf', 1, 'piece', 'Sauce', 'cremerie', { allergenes: ['oeufs'], regle: entier }),
    ing('citron', 'Jus de citron', 15, 'ml', 'Sauce', 'fruits-legumes'),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Blanchir le veau', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['veau'],
      texte: 'Mettre la viande dans une cocotte et la couvrir d\'eau froide. Porter à ébullition, lancer le minuteur, puis égoutter, jeter cette eau et rincer la viande.',
    },
    {
      titre: 'Mijoter à couvert', phase: 'cuisson', duree: 90, minuteur: true,
      ingredients: ['veau', 'carottes', 'poireau', 'oignon', 'girofle', 'celeri', 'bouquet', 'eau', 'sel'],
      texte: 'Remettre la viande dans la cocotte avec les légumes, l\'oignon piqué des clous de girofle, le bouquet garni et le sel. Couvrir d\'eau propre. Porter à petit frémissement, couvrir et lancer le minuteur.',
      signe: 'viande tendre sous la fourchette.',
    },
    {
      titre: 'Cuire les champignons', phase: 'cuisson', duree: 8, minuteur: true, ingredients: [{ id: 'beurre', quantite: 20 }, 'champignons'],
      texte: 'Émincer les champignons et les cuire dans une partie du beurre. Cette étape peut se faire pendant que la viande mijote.',
    },
    {
      titre: 'Filtrer le bouillon', phase: 'preparation', ingredients: [{ id: 'bouillon', quantite: 600, mention: 'à garder bien chaud' }],
      texte: 'Retirer la viande et les légumes. Jeter le bouquet garni et les clous de girofle. Filtrer le bouillon et en mesurer environ {bouillon}.',
    },
    {
      titre: 'Préparer le roux blanc', phase: 'cuisson', duree: 2, minuteur: true, ingredients: [{ id: 'beurre', solde: true }, 'farine'],
      texte: 'Fondre le reste du beurre, ajouter la farine et remuer au fouet, sans laisser colorer.',
    },
    {
      titre: 'Mouiller et épaissir', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['bouillon'],
      texte: 'Verser le bouillon chaud peu à peu en fouettant. Laisser épaissir à feu doux.',
    },
    {
      titre: 'Lier hors du feu', phase: 'preparation', ingredients: ['creme', 'jaune', 'citron', 'poivre'],
      texte: 'Mélanger la crème, le jaune d\'œuf et le jus de citron dans un bol. Retirer la sauce du feu, verser ce mélange en fouettant et poivrer. Ne plus faire bouillir.',
    },
    {
      titre: 'Réunir et laisser reposer', phase: 'repos', duree: 5, minuteur: true, ingredients: [{ id: 'veau', mention: 'cuit, poids cru' }, { id: 'champignons', mention: 'cuits, poids cru' }],
      texte: 'Remettre la viande, les légumes et les champignons dans la sauce, hors du feu. Laisser reposer, puis goûter et ajuster le sel.',
    },
  ],
  vigilance: [
    'Rester à petit frémissement : les gros bouillons durcissent la viande.',
    'Ajouter le jaune d\'œuf hors du feu et ne plus faire bouillir : il ferait des grains dans la sauce.',
  ],
  substitutions: [
    { ingredient: 'veau', par: 'épaule ou collier, au choix', limites: 'Le collier est plus gélatineux que l\'épaule.', allergenes: [] },
  ],
  conservation: { refrigerateur: '48 heures en boîte fermée.', rechauffage: 'À feu très doux, sans faire bouillir.' },
  sources: [
    { titre: 'Blanquette de veau traditionnelle', auteur: 'Les p\'tits plats de Laure', url: 'https://lesptitsplatsdelaure.com/2026/12/23/blanquette-de-veau-traditionnelle/' },
    { titre: 'Blanquette de veau traditionnelle', auteur: 'Cuisine en Seine', url: 'https://cuisine-en-seine.fr/la-recette-facile-de-la-blanquette-de-veau-traditionnelle' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Le temps pour amener l\'eau à ébullition n\'est pas compté : il dépend de la quantité et du feu.',
  ],
}
