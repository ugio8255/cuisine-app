// Saisons en France métropolitaine. Les fiches des recettes n'en contiennent rien : tout est ici.
const TOUS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

/** Mois de saison (1 à 12), par identifiant d'ingrédient. Sources : src/donnees/sources.js. */
export const MOIS_PRODUITS = {
  // ADEME, Impact CO2
  aubergines: [6, 7, 8, 9],
  carottes: [1, 2, 3, 9, 10, 11, 12],
  'celeri-rave': [1, 2, 3, 10, 11, 12],
  'chou-fleur': [1, 2, 3, 9, 10, 11, 12],
  concombre: [5, 6, 7, 8, 9, 10],
  courge: [1, 9, 10, 11, 12],
  courgettes: [5, 6, 7, 8, 9, 10],
  endives: [1, 2, 3, 4, 5, 10],
  navets: [1, 2, 3, 4, 5, 10, 11, 12],
  oignons: [1, 2, 3, 4, 9, 10, 11, 12],
  poireau: [1, 2, 3, 4, 9, 10, 11, 12],
  poireaux: [1, 2, 3, 4, 9, 10, 11, 12],
  poivron: [6, 7, 8, 9],
  poivrons: [6, 7, 8, 9],
  tomates: [6, 7, 8, 9],
  // Ministère de l'Agriculture
  champignons: TOUS, // de Paris, cultivés
  'pommes-de-terre': TOUS, // longue conservation
  // Ministère de l'Agriculture, calendriers d'Auvergne-Rhône-Alpes
  aneth: [5, 6, 7, 8, 9, 10, 11, 12],
  basilic: [7, 8],
  menthe: [5, 6, 7, 8],
  persil: TOUS,
}

/**
 * Ingrédients frais principaux de chaque recette. Liste vide : toute l'année.
 * Comptent : les légumes présents à 150 g au moins, et les herbes qui font le plat.
 * Ne comptent pas : conserves, oignon, ail, échalote, citron et herbes qui parfument seulement.
 */
export const FRAIS = {
  'haricots-blancs-tomate': [], // sauge
  'pois-chiches-tomate-epices': [], // oignon, gingembre, citron
  'soupe-pois-casses': ['carottes'],
  ratatouille: ['aubergines', 'courgettes', 'poivrons', 'tomates'],
  'pates-tomate-basilic': ['basilic'], // tomates en conserve
  'omelette-nature-baveuse': [],
  'riz-pilaf': [],
  'soupe-legumes': ['carottes', 'poireau', 'pommes-de-terre', 'courgettes'],
  'poulet-roti': [], // citron, oignon
  'gratin-dauphinois': ['pommes-de-terre'],
  'salade-lentilles': [], // 80 g de carottes, échalotes
  'curry-legumes-coco': ['carottes', 'courgettes'], // patate douce : aucun mois dans les calendriers officiels
  'gateau-yaourt': [],
  'chili-con-carne': ['poivron'],
  'blanquette-veau': ['carottes', 'champignons'],
  'saumon-four': ['aneth'], // le citron parfume
  'croque-monsieur': [],
  'sauce-tomate': [], // tomates en conserve, basilic facultatif
  'mousse-chocolat': [],
  'lasagnes-bolognaise': [], // 80 g de carottes
  'risotto-champignons': ['champignons'],
  'quiche-lorraine': [],
  'boeuf-bourguignon': ['carottes', 'champignons'],
  'taboule-semoule': ['tomates', 'concombre', 'persil', 'menthe'],
  'crepes-sucrees': [],
  'spaghetti-carbonara': [],
  'poulet-basquaise': ['poivrons'], // tomates en conserve
  'soupe-oignon': ['oignons'],
  'puree-pommes-de-terre': ['pommes-de-terre'],
  tiramisu: [],
  mayonnaise: [],
  'soupe-butternut': ['courge'],
  'gratin-chou-fleur': ['chou-fleur'],
  'poireaux-vinaigrette': ['poireaux'],
  'endives-jambon': ['endives'],
  'veloute-celeri-rave': ['celeri-rave', 'pommes-de-terre'],
  'pot-au-feu': ['carottes', 'poireaux', 'navets', 'pommes-de-terre'],
  'soupe-lentilles-carottes': ['carottes'],
  'cabillaud-poireaux': ['poireaux'],
}

/** Mois donnés par la mission quand ils diffèrent du calendrier de l'ADEME : ils l'emportent sur le calcul. */
export const MOIS_FIXES = {
  'soupe-butternut': [1, 2, 9, 10, 11, 12], // ADEME : septembre à janvier
  'gratin-chou-fleur': [1, 2, 3, 4, 9, 10, 11, 12], // ADEME : septembre à mars
  'endives-jambon': [1, 2, 3, 4, 10, 11, 12], // ADEME : janvier à mai, et octobre
  'veloute-celeri-rave': [1, 2, 3, 4, 9, 10, 11, 12], // ADEME : octobre à mars
  'pot-au-feu': [1, 2, 3, 9, 10, 11, 12], // ADEME : octobre à mars, à cause des navets
}
