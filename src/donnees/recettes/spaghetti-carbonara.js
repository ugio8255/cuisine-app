import { entier, ing, prudent } from './commun.js'

export default {
  id: 'spaghetti-carbonara',
  nom: 'Spaghetti alla carbonara',
  categories: ['pates-riz'],
  etiquettes: ['cuisine italienne', 'sans crème'],
  portions: 4,
  temps: { preparation: 15, cuisson: 8, precision: '(les pâtes cuisent en même temps, selon le paquet)', repos: 0 },
  difficulte: 'moyenne',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande casserole', 'Grande poêle ou sauteuse', 'Saladier', 'Fouet', 'Passoire', 'Verre doseur'],
  ingredients: [
    ing('pates', 'Spaghetti', 400, 'g', 'Pâtes', 'epicerie', { allergenes: ['gluten'] }),
    ing('sel-eau', 'Sel fin', null, null, 'Pâtes', 'epices', { mesure: 'au goût', preparation: 'pour l\'eau des pâtes' }),
    ing('eau-reservee', 'Eau de cuisson réservée', 250, 'ml', 'Pâtes', 'divers', { achat: false, preparation: 'à prélever avant d\'égoutter', regle: { type: 'liquide' } }),
    ing('guanciale', 'Guanciale', 200, 'g', 'Sauce', 'boucherie'),
    ing('jaunes', 'Jaunes d\'œufs', 4, 'piece', 'Sauce', 'cremerie', { preparation: 'très frais', allergenes: ['oeufs'], regle: entier }),
    ing('oeuf', 'Œuf entier', 1, 'piece', 'Sauce', 'cremerie', { preparation: 'très frais', allergenes: ['oeufs'], regle: entier }),
    ing('pecorino', 'Pecorino romano râpé', 100, 'g', 'Sauce', 'cremerie', { allergenes: ['lait'] }),
    ing('poivre', 'Poivre noir moulu', 2, 'g', 'Sauce', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Préparer la crème aux œufs', phase: 'preparation', ingredients: ['jaunes', 'oeuf', 'pecorino', 'poivre'],
      texte: 'Mettre une grande casserole d\'eau à chauffer pour les pâtes. Fouetter les jaunes, l\'œuf entier, le pecorino et le poivre.', signe: 'crème épaisse et homogène.',
    },
    {
      titre: 'Dorer le guanciale', phase: 'cuisson', duree: 8, minuteur: true, ingredients: ['guanciale'],
      texte: 'Couper le guanciale en bâtonnets et le cuire à sec, à feu moyen. Garder tout le gras dans la poêle et couper le feu.', signe: 'guanciale croustillant.',
    },
    {
      titre: 'Cuire les pâtes', phase: 'cuisson', ingredients: ['pates', 'sel-eau', { id: 'eau-reservee', quantite: 250 }],
      texte: 'Pendant que le guanciale dore, plonger les pâtes dans l\'eau bouillante salée. Compter 1 min de moins que le temps du paquet. Réserver {eau-reservee} d\'eau de cuisson avant d\'égoutter.',
    },
    {
      titre: 'Lier hors du feu', phase: 'preparation',
      ingredients: [{ id: 'pates', mention: 'cuites, poids sec de départ' }, { id: 'guanciale', mention: 'cuit, avec son gras' }, { id: 'eau-reservee', mention: 'peu à peu, selon la texture' }],
      texte: 'Hors du feu, mélanger les pâtes au guanciale et à son gras. Verser la crème aux œufs en remuant sans arrêt, puis l\'eau réservée peu à peu. Servir aussitôt.',
      signe: 'sauce brillante qui nappe les pâtes, sans grains d\'œuf.',
    },
  ],
  vigilance: [
    'Toujours lier hors du feu : dans une poêle trop chaude, l\'œuf brouille.',
    'Ni crème, ni ail, ni oignon : la sauce tient avec l\'œuf, le fromage et l\'eau des pâtes.',
    'Saler peu l\'eau : le guanciale et le pecorino sont déjà salés.',
    'Les œufs restent peu cuits : déconseillé aux femmes enceintes, aux jeunes enfants et aux personnes fragiles.',
  ],
  substitutions: [
    { ingredient: 'guanciale', par: 'pancetta', limites: 'Le goût est moins marqué et elle rend un peu moins de gras.', allergenes: [] },
  ],
  conservation: { refrigerateur: 'Ne se conserve pas : à consommer aussitôt.' },
  sources: [
    { titre: 'Spaghetti carbonara sans crème', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/spaghetti-carbonara.html' },
    { titre: 'Carbonara romaine', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/spaghetti-carbonara/' },
  ],
  statut: 'validee',
  notes: [
    'Les 2 g de poivre pour 4 personnes sont une quantité de départ, à ajuster.',
    'Les deux sources mettent 150 g de guanciale pour 4.',
    'Les œufs sont arrondis à l\'unité selon les portions.',
  ],
}
