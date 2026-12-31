import { ing, prudent } from './commun.js'

export default {
  id: 'croque-monsieur',
  nom: 'Croque-monsieur',
  categories: ['rapides'],
  etiquettes: ['jambon', 'fromage'],
  portions: 4,
  temps: { preparation: 15, cuisson: [15, 17], repos: 2 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Casserole', 'Fouet', 'Couteau à beurre', 'Plaque de four'],
  ingredients: [
    ing('pain', 'Pain de mie', 8, 'tranche', 'Croques', 'boulangerie', { preparation: '2 par croque', allergenes: ['gluten'], allergenesPossibles: ['lait', 'soja'] }),
    ing('jambon', 'Jambon blanc', 4, 'tranche', 'Croques', 'boucherie', { preparation: 'environ 40 g par tranche' }),
    ing('emmental', 'Emmental râpé', 120, 'g', 'Croques', 'cremerie', { allergenes: ['lait'] }),
    ing('beurre', 'Beurre', 40, 'g', 'Croques et béchamel', 'cremerie', { preparation: 'mou', allergenes: ['lait'] }),
    ing('lait', 'Lait', 200, 'ml', 'Croques et béchamel', 'cremerie', { preparation: 'froid', allergenes: ['lait'] }),
    ing('farine', 'Farine', 20, 'g', 'Croques et béchamel', 'epicerie', { allergenes: ['gluten'] }),
    ing('muscade', 'Muscade râpée', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('sel', 'Sel fin', 2, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Préparer la béchamel', phase: 'cuisson', duree: 5, minuteurs: [{ nom: 'Beurre et farine', duree: 2 }, { nom: 'Épaissir', duree: 3 }],
      ingredients: [{ id: 'beurre', quantite: 20 }, 'farine', 'lait', 'muscade', 'sel', 'poivre'],
      texte: 'Préchauffer le four à 200 °C. Fondre une partie du beurre, ajouter la farine et remuer 2 min. Verser le lait froid en fouettant et laisser épaissir 3 min. Ajouter la muscade, le sel et le poivre.',
    },
    {
      titre: 'Monter les croques', phase: 'preparation',
      ingredients: [{ id: 'beurre', solde: true }, 'pain', 'jambon', { id: 'emmental', mention: 'une partie dedans, le reste dessus' }],
      texte: 'Beurrer légèrement une face de chaque tranche de pain : elle ira à l\'extérieur. Garnir la moitié des tranches de béchamel, de jambon et d\'emmental, puis refermer. Étaler le reste de béchamel dessus et finir avec l\'emmental.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [10, 12], minuteur: true, recipient: true, fournee: true, ingredients: [], temperature: { valeur: 200, lieu: 'Four' },
      texte: 'Poser les croques sur la plaque et enfourner.', signe: 'dessus doré, fromage fondu.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 2, minuteur: true, ingredients: [],
      texte: 'Laisser tiédir avant de couper et de servir.',
    },
  ],
  vigilance: [
    'Mettre peu de béchamel à l\'intérieur : trop de sauce détrempe le pain.',
    'Le jambon et le fromage sont déjà salés : goûter la béchamel avant de rajouter du sel.',
  ],
  capacites: [{ nom: 'Plaque de four', type: 'fournees', portionsMax: 4, note: 'Une portion correspond à un croque.' }],
  substitutions: [
    { ingredient: 'emmental', par: 'gruyère ou comté râpé', limites: 'Le goût est plus marqué.', allergenes: ['lait'] },
  ],
  conservation: { refrigerateur: 'Ne se conserve pas : à consommer aussitôt.' },
  sources: [
    { titre: 'Croque-monsieur au four', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/croque-monsieur/' },
    { titre: 'Croque-monsieur au four, jambon et béchamel', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/croque-monsieur.html' },
  ],
  statut: 'validee',
  notes: [
    'Les 2 g de sel, 0,5 g de poivre et 0,5 g de muscade pour 4 croques sont des quantités de départ, à ajuster.',
    'Les deux sources finissent la cuisson 1 à 3 min sous le gril. Ce n\'est pas compté ici : à surveiller sans quitter le four.',
  ],
}
