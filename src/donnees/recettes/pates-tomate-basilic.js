import { ing, prudent } from './commun.js'

export default {
  id: 'pates-tomate-basilic',
  nom: 'Pâtes à la tomate et au basilic',
  categories: ['pates-riz'],
  etiquettes: ['cuisine italienne', 'végétalien sans le parmesan'],
  portions: 4,
  temps: { preparation: 10, cuisson: [21, 23], precision: '(les pâtes cuisent pendant que la sauce mijote)', repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande casserole', 'Sauteuse large', 'Passoire', 'Fourchette', 'Louche ou verre doseur'],
  ingredients: [
    ing('pates', 'Spaghetti ou penne', 400, 'g', 'Pâtes', 'epicerie', { allergenes: ['gluten'] }),
    ing('eau-pates', 'Eau pour les pâtes', 4, 'l', 'Pâtes', 'divers', { achat: false, regle: { type: 'liquide', note: 'eau abondante' } }),
    ing('sel-eau', 'Sel fin', null, null, 'Pâtes', 'epices', { mesure: 'au goût', preparation: 'pour l\'eau des pâtes' }),
    ing('tomates', 'Tomates pelées avec leur jus', 800, 'g', 'Sauce', 'conserves'),
    ing('huile', 'Huile d\'olive', 45, 'ml', 'Sauce', 'epicerie'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('sel', 'Sel fin', 5, 'g', 'Sauce', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Sauce', 'epices', { regle: prudent }),
    ing('eau-reservee', 'Eau de cuisson réservée', 250, 'ml', 'Sauce', 'divers', { achat: false, preparation: 'à prélever à l\'étape 4 ; une partie seulement va dans la sauce à l\'étape 5', regle: { type: 'liquide' } }),
    ing('basilic', 'Basilic frais', 15, 'g', 'Pour finir', 'fruits-legumes'),
    ing('parmesan', 'Parmesan râpé', 40, 'g', 'Pour finir', 'cremerie', { facultatif: true, allergenes: ['lait'] }),
  ],
  etapes: [
    {
      titre: 'Préparer l\'ail et les tomates', phase: 'preparation', ingredients: ['ail', 'tomates'],
      texte: 'Écraser ou émincer l\'ail. Écraser les tomates à la fourchette dans leur jus.',
    },
    {
      titre: 'Parfumer l\'huile', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['huile', 'ail'],
      texte: 'Chauffer l\'huile et l\'ail à feu doux, sans laisser brunir l\'ail.',
    },
    {
      titre: 'Mijoter la sauce', phase: 'cuisson', duree: [18, 20], minuteur: true, ingredients: ['tomates', 'sel', 'poivre'],
      texte: 'Ajouter les tomates, le sel et le poivre. Mijoter à découvert en remuant de temps en temps. Préparer l\'étape suivante pendant ce temps.',
      signe: 'sauce légèrement épaissie.',
    },
    {
      titre: 'Cuire les pâtes', phase: 'cuisson',
      ingredients: ['pates', 'eau-pates', 'sel-eau', { id: 'eau-reservee', quantite: 250, mention: 'à réserver avant d\'égoutter' }],
      texte: 'Pendant que la sauce mijote, plonger les pâtes dans l\'eau bouillante salée. Compter 1 min de moins que le temps du paquet. Réserver {eau-reservee} d\'eau de cuisson avant d\'égoutter, sans rincer les pâtes.',
    },
    {
      titre: 'Lier pâtes et sauce', phase: 'cuisson', duree: 1, minuteur: true, ingredients: [{ id: 'pates', mention: 'cuites, poids sec de départ' }, { id: 'eau-reservee', quantite: [60, 120], mention: 'à prendre sur l\'eau réservée' }],
      texte: 'Verser les pâtes dans la sauce et mélanger à feu doux en ajoutant {eau-reservee} de l\'eau réservée, selon la texture.',
      signe: 'sauce brillante qui enrobe les pâtes.',
    },
    {
      titre: 'Finir et servir', phase: 'preparation', ingredients: ['basilic', 'parmesan'],
      texte: 'Hors du feu, ajouter le basilic déchiré et, si on le souhaite, le parmesan. Servir aussitôt.',
    },
  ],
  vigilance: [
    'Ne pas rincer les pâtes : leur amidon aide la sauce à tenir.',
    'Garder de l\'eau de cuisson avant d\'égoutter : elle sert à lier la sauce.',
  ],
  substitutions: [
    { ingredient: 'parmesan', par: 'rien, il est facultatif', limites: 'Le plat devient végétalien et sans lait.', allergenes: [] },
  ],
  conservation: { refrigerateur: '2 jours en boîte fermée.', rechauffage: 'À feu doux avec un peu d\'eau.' },
  sources: [
    { titre: 'Pâtes tomate-basilic bien liées', auteur: 'Restaurant L\'Agrume', url: 'https://restaurant-lagrume.fr/pates-tomate-basilic-bien-liees/' },
    { titre: 'Tomato basil pasta', auteur: 'Simmer Haven', url: 'https://simmerhaven.com/recipes/tomato-basil-pasta/' },
  ],
  statut: 'validee',
  notes: [
    'Les 5 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ pour la sauce, à ajuster.',
    'Le parmesan est fabriqué avec de la présure animale : pour un repas végétarien strict, l\'omettre ou choisir un fromage adapté.',
    'Les sources divergent sur la sauce : 18 à 20 min pour Simmer Haven, 25 à 30 min pour L\'Agrume.',
  ],
}
