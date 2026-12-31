import { entier, ing, prudent } from './commun.js'

export default {
  id: 'mayonnaise',
  nom: 'Mayonnaise maison',
  categories: ['bases-sauces'],
  etiquettes: ['sauce froide', 'sans cuisson'],
  portions: 4,
  temps: { preparation: 10, cuisson: 0, repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Bol à fond rond', 'Fouet', 'Verre doseur à bec'],
  ingredients: [
    ing('jaune', 'Jaune d\'œuf', 1, 'piece', 'Mayonnaise', 'cremerie', { preparation: 'très frais, à température ambiante', allergenes: ['oeufs'], regle: entier }),
    ing('moutarde', 'Moutarde de Dijon', 10, 'g', 'Mayonnaise', 'epices', { allergenes: ['moutarde'], allergenesPossibles: ['sulfites'] }),
    ing('huile', 'Huile neutre', 250, 'ml', 'Mayonnaise', 'epicerie'),
    ing('acide', 'Vinaigre de vin blanc ou jus de citron', 15, 'ml', 'Mayonnaise', 'epices', { allergenesPossibles: ['sulfites'] }),
    ing('sel', 'Sel fin', 3, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Mélanger la base', phase: 'preparation', recipient: true, ingredients: ['jaune', 'moutarde', 'sel'],
      texte: 'Sortir l\'œuf et la moutarde à l\'avance, pour que tout soit à température ambiante. Fouetter le jaune, la moutarde et le sel.', signe: 'base lisse.',
    },
    {
      titre: 'Monter à l\'huile', phase: 'preparation', ingredients: ['huile'],
      texte: 'Verser l\'huile en filet très fin en fouettant sans arrêt. Quand la sauce commence à prendre, verser un peu plus vite.', signe: 'sauce ferme et brillante.',
    },
    {
      titre: 'Assaisonner', phase: 'preparation', ingredients: ['acide', 'poivre'],
      texte: 'Ajouter le vinaigre ou le citron et le poivre en fouettant. Goûter et ajuster le sel. Couvrir et garder au froid.',
    },
  ],
  vigilance: [
    'Tous les ingrédients à température ambiante : trop froids, ils prennent mal.',
    'Huile versée trop vite : la mayonnaise tranche.',
    'L\'œuf reste cru : le choisir très frais et garder la sauce au froid.',
    'Œuf cru déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées ou immunodéprimées.',
  ],
  erreurs: ['Mayonnaise qui tranche : mettre un nouveau jaune dans un bol propre et y verser la sauce ratée peu à peu, en fouettant.'],
  conseilsPortions: [
    { max: 3, texte: 'Un jaune entier reste nécessaire, même pour moins d\'huile. Prendre un bol étroit pour que le fouet travaille bien.' },
    { min: 5, texte: 'Compter un jaune pour 250 ml d\'huile, soit 4 portions. Entre deux multiples de 4, le nombre de jaunes est arrondi.' },
  ],
  substitutions: [
    { ingredient: 'acide', par: 'vinaigre de vin blanc ou jus de citron, au choix', limites: 'Le citron donne un goût plus frais.', allergenes: [] },
  ],
  conservation: {
    refrigerateur: '48 heures au plus, couverte. Les deux sources conseillent de la consommer dans les 24 heures, à cause de l\'œuf cru.',
  },
  sources: [
    { titre: 'Mayonnaise maison', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/mayonnaise-maison/' },
    { titre: 'Mayonnaise maison', auteur: '100g', url: 'https://100g.fr/recettes/mayonnaise/' },
  ],
  statut: 'validee',
  notes: [
    'Pour 4 portions, la recette donne environ 250 ml de mayonnaise.',
    'Les 3 g de sel et 0,5 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les deux sources mettent 200 ml d\'huile pour un jaune.',
  ],
}
