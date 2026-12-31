import { entier, ing, prudent } from './commun.js'

export default {
  id: 'salade-lentilles',
  nom: 'Salade de lentilles vertes à l\'échalote',
  categories: ['entrees-salades'],
  etiquettes: ['lentilles', 'légumineuses', 'végétalien'],
  portions: 4,
  temps: { preparation: 15, cuisson: [20, 25], repos: 20 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Passoire fine', 'Casserole', 'Saladier', 'Fouet ou fourchette'],
  ingredients: [
    ing('lentilles', 'Lentilles vertes', 250, 'g', 'Lentilles', 'epicerie', { preparation: 'du Puy ou autres' }),
    ing('eau', 'Eau froide', 1, 'l', 'Lentilles', 'divers', { achat: false, regle: { type: 'liquide', note: 'couvrir largement' } }),
    ing('carottes', 'Carottes', 80, 'g', 'Lentilles', 'fruits-legumes', { preparation: 'entières' }),
    ing('oignon', 'Oignon jaune', 70, 'g', 'Lentilles', 'fruits-legumes', { preparation: 'entier' }),
    ing('laurier', 'Laurier', 1, 'feuille', 'Lentilles', 'epices', { regle: entier }),
    ing('thym', 'Thym', 1, 'brin', 'Lentilles', 'fruits-legumes', { regle: entier }),
    ing('echalotes', 'Échalotes', 50, 'g', 'Vinaigrette', 'fruits-legumes', { preparation: 'ciselées' }),
    ing('moutarde', 'Moutarde de Dijon', 15, 'g', 'Vinaigrette', 'epices', { allergenes: ['moutarde'], allergenesPossibles: ['sulfites'] }),
    ing('vinaigre', 'Vinaigre de vin rouge ou de cidre', 30, 'ml', 'Vinaigrette', 'epices', { allergenesPossibles: ['sulfites'] }),
    ing('huile', 'Huile de colza ou d\'olive', 75, 'ml', 'Vinaigrette', 'epicerie'),
    ing('sel', 'Sel fin', 5, 'g', 'Vinaigrette', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Vinaigrette', 'epices', { regle: prudent }),
    ing('herbes', 'Persil plat ou ciboulette', 10, 'g', 'Vinaigrette', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Trier et rincer', phase: 'preparation', ingredients: ['lentilles'],
      texte: 'Retirer les petits cailloux éventuels, puis rincer les lentilles. Aucun trempage n\'est nécessaire.',
    },
    {
      titre: 'Cuire les lentilles', phase: 'cuisson', duree: [20, 25],
      minuteurs: [{ nom: 'Avant de saler', duree: 15 }, { nom: 'Cuisson', duree: 20 }],
      ingredients: ['lentilles', 'eau', 'carottes', 'oignon', 'laurier', 'thym', { id: 'sel', mention: 'une partie seulement' }],
      texte: 'Mettre les lentilles, la carotte, l\'oignon et les herbes dans l\'eau froide. Porter à ébullition, baisser aussitôt à petit frémissement et lancer les deux minuteurs. Saler dans les 5 dernières minutes.',
      signe: 'lentilles tendres à cœur, peau encore entière.',
    },
    {
      titre: 'Égoutter', phase: 'preparation', ingredients: [{ id: 'carottes', mention: 'cuites, poids cru' }],
      texte: 'Égoutter les lentilles sans les rincer. Retirer l\'oignon, le laurier et le thym, puis couper la carotte en dés.',
    },
    {
      titre: 'Préparer la vinaigrette', phase: 'preparation', ingredients: ['moutarde', 'vinaigre', { id: 'sel', mention: 'le reste, selon le goût' }, 'poivre', 'huile', 'echalotes'],
      texte: 'Mélanger la moutarde, le vinaigre, le sel et le poivre. Verser l\'huile en fouettant, puis ajouter les échalotes.',
    },
    {
      titre: 'Assaisonner et laisser reposer', phase: 'repos', duree: 20, minuteur: true, ingredients: ['herbes'],
      texte: 'Mélanger les lentilles encore tièdes, la carotte et la vinaigrette. Laisser reposer, puis ajouter les herbes au moment de servir.',
    },
  ],
  vigilance: ['Rester à petit frémissement : les gros bouillons font éclater les peaux.'],
  substitutions: [
    { ingredient: 'huile', par: 'l\'une ou l\'autre huile, au choix', limites: 'L\'huile d\'olive a un goût plus marqué que l\'huile de colza.', allergenes: [] },
  ],
  legumesSecs: {
    variete: 'Lentilles vertes, du Puy ou autres', trempage: 'Aucun', rincage: 'Avant la cuisson, pas après', cuisson: '20 à 25 min à petit frémissement',
    sel: 'Une partie dans les 5 dernières minutes, le reste dans la vinaigrette', acides: 'Vinaigre après la cuisson', signes: 'Tendres à cœur, peau entière',
  },
  conservation: { refrigerateur: '3 jours en boîte fermée. Sortir la salade 30 min avant de servir.' },
  sources: [
    { titre: 'Que mettre dans une salade de lentilles ?', auteur: 'Saladiers', url: 'https://saladiers.com/blogs/recette-salade/que-mettre-salade-de-lentilles' },
    { titre: 'Salade de lentilles', auteur: 'Gustant', url: 'https://gustant.fr/blogs/recettes-saison/salade-de-lentilles' },
  ],
  statut: 'validee',
  notes: [
    'Les 5 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les sources divergent sur la conservation : 3 jours pour Saladiers, 2 jours pour Gustant.',
  ],
}
