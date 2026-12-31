import { entier, ing, prudent } from './commun.js'

export default {
  id: 'ratatouille',
  nom: 'Ratatouille',
  categories: ['legumes'],
  etiquettes: ['végétalien', 'cuisine provençale'],
  portions: 4,
  temps: { preparation: 25, cuisson: [70, 72], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Couteau et planche', 'Grande poêle', 'Cocotte avec couvercle', 'Cuillère en bois'],
  ingredients: [
    ing('aubergines', 'Aubergines', 500, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en dés de 2 cm' }),
    ing('courgettes', 'Courgettes', 600, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en dés de 2 cm' }),
    ing('poivrons', 'Poivrons rouge et jaune', 300, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en dés de 2 cm' }),
    ing('tomates', 'Tomates mûres', 600, 'g', 'Légumes', 'fruits-legumes', { preparation: 'en morceaux' }),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Légumes', 'fruits-legumes', { preparation: 'émincé' }),
    ing('ail', 'Ail', 3, 'gousse', 'Légumes', 'fruits-legumes'),
    ing('huile', 'Huile d\'olive', 60, 'ml', 'Assaisonnement', 'epicerie'),
    ing('thym', 'Thym', 2, 'brin', 'Assaisonnement', 'fruits-legumes'),
    ing('laurier', 'Laurier', 1, 'feuille', 'Assaisonnement', 'epices', { regle: entier }),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('basilic', 'Basilic frais', 10, 'g', 'Assaisonnement', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Couper les légumes', phase: 'preparation', ingredients: ['aubergines', 'courgettes', 'poivrons', 'oignon', 'tomates'],
      texte: 'Tailler les aubergines, les courgettes et les poivrons en dés de 2 cm. Émincer l\'oignon et couper les tomates en morceaux.',
    },
    {
      titre: 'Dorer les aubergines', phase: 'cuisson', duree: [6, 8], minuteur: true, ingredients: ['aubergines', { id: 'huile', quantite: 15 }],
      texte: 'Faire dorer les aubergines dans l\'huile en remuant, puis les réserver dans la cocotte.',
    },
    {
      titre: 'Dorer les courgettes', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['courgettes', { id: 'huile', quantite: 15 }],
      texte: 'Dans la même poêle, faire revenir les courgettes avec l\'huile, puis les réserver avec les aubergines.',
    },
    {
      titre: 'Cuire poivrons et oignon', phase: 'cuisson', duree: 9,
      minuteurs: [{ nom: 'Poivrons et oignon', duree: 8 }, { nom: 'Ail', duree: 1 }],
      ingredients: ['poivrons', 'oignon', { id: 'huile', quantite: 15 }, 'ail'],
      texte: 'Faire revenir les poivrons et l\'oignon dans l\'huile 8 min. Ajouter l\'ail et remuer 1 min.',
    },
    {
      titre: 'Réduire la tomate', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['tomates', 'thym', 'laurier', { id: 'huile', solde: true }],
      texte: 'Ajouter les tomates, le thym, le laurier et le reste de l\'huile. Laisser réduire.',
    },
    {
      titre: 'Mijoter ensemble', phase: 'cuisson', duree: 30, minuteur: true,
      ingredients: [{ id: 'aubergines', mention: 'dorées, poids cru' }, { id: 'courgettes', mention: 'dorées, poids cru' }],
      texte: 'Réunir tous les légumes dans la cocotte. Couvrir et laisser mijoter à feu doux, en remuant de temps en temps.',
    },
    {
      titre: 'Réduire et assaisonner', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['sel', 'poivre', 'basilic'],
      texte: 'S\'il reste trop de liquide, découvrir et poursuivre 10 min ; sinon, passer directement à l\'assaisonnement. Saler et poivrer, puis ajouter le basilic hors du feu.',
      signe: 'légumes fondants mais encore en morceaux, jus réduit.',
    },
  ],
  vigilance: ['Cuire les légumes séparément : réunis trop tôt, ils rendent leur eau et la ratatouille devient aqueuse.'],
  substitutions: [
    { ingredient: 'tomates', par: 'tomates concassées en conserve', quantite: 600, unite: 'g', limites: 'Utiles hors saison ; prolonger la réduction si elles sont très liquides.', allergenes: [] },
  ],
  conservation: {
    refrigerateur: '3 jours au plus, en boîte fermée. Meilleure réchauffée.',
    congelation: 'Possible, texture plus molle ensuite.', rechauffage: 'Doucement, à la casserole.',
  },
  sources: [
    { titre: 'Ratatouille', auteur: 'Plat Équilibre', url: 'https://www.plat-equilibre.com/recette/ratatouille/' },
    { titre: 'Ratatouille', auteur: 'Rôtisseur Pro', url: 'https://espace.rotisseurpro.fr/recettes/ratatouille' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les sources divergent sur la conservation : 3 jours pour Plat Équilibre, 48 heures pour Rôtisseur Pro.',
  ],
}
