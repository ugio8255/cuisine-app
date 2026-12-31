const ing = (id, nom, quantite, unite, groupe, rayon, plus) => ({ id, nom, quantite, unite, groupe, rayon, allergenes: [], ...plus })

export default {
  id: 'pois-chiches-tomate-epices',
  nom: 'Pois chiches mijotés à la tomate et aux épices (chana masala)',
  categories: ['legumes-secs'],
  etiquettes: ['végétalien', 'cuisine indienne'],
  portions: 4,
  temps: { preparation: 20, cuisson: [90, 130], repos: 720 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Grand saladier', 'Passoire', 'Grande casserole', 'Sauteuse large ou cocotte', 'Écumoire', 'Râpe', 'Cuillère en bois'],
  ingredients: [
    ing('pois-chiches', 'Pois chiches secs', 250, 'g', 'Pois chiches', 'epicerie'),
    ing('eau-trempage', 'Eau froide pour le trempage', 1.5, 'l', 'Pois chiches', 'divers', { achat: false, regle: { type: 'liquide', note: 'couvrir largement' } }),
    ing('eau-cuisson', 'Eau froide pour la première cuisson', 2, 'l', 'Pois chiches', 'divers', { achat: false, regle: { type: 'liquide', note: 'couvrir largement' } }),
    ing('huile', 'Huile neutre ou d\'olive', 45, 'ml', 'Sauce', 'epicerie'),
    ing('oignon', 'Oignon jaune', 200, 'g', 'Sauce', 'fruits-legumes', { preparation: 'émincé' }),
    ing('ail', 'Ail', 3, 'gousse', 'Sauce', 'fruits-legumes', { preparation: 'haché' }),
    ing('gingembre', 'Gingembre frais', 15, 'g', 'Sauce', 'fruits-legumes', { preparation: 'râpé' }),
    ing('tomates', 'Tomates concassées avec leur jus', 400, 'g', 'Sauce', 'conserves'),
    ing('eau-reservee', 'Eau de cuisson réservée', [200, 300], 'ml', 'Sauce', 'divers', { achat: false, preparation: 'prélevée à l\'étape 3', regle: { type: 'liquide' } }),
    ing('cumin-graines', 'Graines de cumin', 3, 'g', 'Épices', 'epices'),
    ing('coriandre-moulue', 'Coriandre moulue', 4, 'g', 'Épices', 'epices'),
    ing('cumin-moulu', 'Cumin moulu', 3, 'g', 'Épices', 'epices'),
    ing('curcuma', 'Curcuma moulu', 2, 'g', 'Épices', 'epices'),
    ing('piment', 'Piment en poudre', 1, 'g', 'Épices', 'epices', { facultatif: true, regle: { type: 'prudent', gouter: true } }),
    ing('garam-masala', 'Garam masala', 2, 'g', 'Épices', 'epices', { regle: { type: 'prudent' } }),
    ing('sel', 'Sel fin', 7, 'g', 'Pour finir', 'epices', { regle: { type: 'prudent', gouter: true } }),
    ing('citron', 'Jus de citron', 15, 'ml', 'Pour finir', 'fruits-legumes'),
    ing('coriandre-fraiche', 'Coriandre fraîche', 10, 'g', 'Pour finir', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Faire tremper les pois chiches', phase: 'repos', duree: 720, minuteur: true,
      ingredients: ['pois-chiches', 'eau-trempage'],
      texte: 'Rincer les pois chiches, les couvrir d\'eau froide et les laisser tremper 12 h. Les égoutter, jeter cette eau, puis les rincer.',
    },
    {
      titre: 'Faire bouillir franchement', phase: 'cuisson', duree: 10, minuteur: true,
      ingredients: [{ id: 'pois-chiches', mention: 'trempés, poids sec de départ' }, 'eau-cuisson'],
      texte: 'Couvrir les pois chiches d\'eau froide et porter à ébullition franche. La maintenir 10 min en retirant l\'écume. Ne pas raccourcir cette ébullition.',
    },
    {
      titre: 'Cuire à petit frémissement', phase: 'cuisson', duree: [50, 80], minuteur: true,
      ingredients: [{ id: 'sel', mention: 'une partie seulement' }, { id: 'eau-reservee', quantite: 300, mention: 'à mettre de côté avant d\'égoutter' }],
      texte: 'Baisser le feu, laisser le couvercle entrouvert et poursuivre à petit frémissement. Saler dans les 15 dernières minutes. Mettre de côté l\'eau de cuisson indiquée, puis égoutter.',
      signe: 'un pois chiche s\'écrase sans résistance, avec un cœur crémeux et non farineux.',
    },
    {
      titre: 'Dorer l\'oignon', phase: 'cuisson', duree: [8, 10], minuteur: true,
      ingredients: ['huile', 'cumin-graines', 'oignon'],
      texte: 'Chauffer l\'huile et y remuer les graines de cumin quelques secondes. Ajouter l\'oignon et le cuire à feu moyen en remuant.',
      signe: 'oignon tendre et légèrement doré.',
    },
    {
      titre: 'Préparer la sauce épicée', phase: 'cuisson', duree: [8, 10], minuteur: true,
      ingredients: ['ail', 'gingembre', 'coriandre-moulue', 'cumin-moulu', 'curcuma', 'piment', 'tomates'],
      texte: 'Remuer l\'ail et le gingembre 1 min. Ajouter la coriandre moulue, le cumin moulu, le curcuma et le piment, mélanger quelques secondes, puis verser aussitôt les tomates pour que les épices ne brûlent pas. Lancer alors le minuteur et laisser épaissir.',
      signe: 'sauce épaissie.',
    },
    {
      titre: 'Mijoter ensemble', phase: 'cuisson', duree: 20, minuteur: true,
      ingredients: [{ id: 'pois-chiches', mention: 'cuits, poids sec de départ' }, 'eau-reservee'],
      texte: 'Ajouter les pois chiches et l\'eau de cuisson réservée, en commençant par le moins. Mijoter à découvert. Pour lier la sauce, écraser quelques pois chiches si on le souhaite.',
    },
    {
      titre: 'Assaisonner et laisser reposer', phase: 'repos', duree: 5, minuteur: true,
      ingredients: ['garam-masala', 'citron', { id: 'sel', mention: 'le reste, selon le goût' }, { id: 'piment', mention: 'à ajuster' }, 'coriandre-fraiche'],
      texte: 'Incorporer le garam masala et le jus de citron, ajuster le sel et le piment, parsemer de coriandre fraîche. Laisser reposer 5 min. Servir avec du riz basmati ou un pain plat, non compris dans les ingrédients.',
    },
  ],
  vigilance: [
    'Mettre les pois chiches dans la tomate seulement une fois tendres : son acidité ralentit leur attendrissement.',
    'Le temps varie selon l\'âge des pois chiches : se fier à l\'écrasement plutôt qu\'à l\'horloge.',
  ],
  substitutions: [
    {
      ingredient: 'pois-chiches', par: 'pois chiches cuits ou en conserve, égouttés et rincés', quantite: 600, unite: 'g', allergenes: [],
      limites: 'Suivre la variante conserve.',
    },
  ],
  variantes: [
    {
      nom: 'Avec des pois chiches en conserve',
      texte: 'Sauter le trempage et la première cuisson, et commencer à l\'étape 4, « Dorer l\'oignon ». Pour 4 personnes, remplacer l\'eau de cuisson réservée par 200 ml d\'eau. Réduire le mijotage final à 15 à 20 min. Le mode cuisine et la liste de courses suivent la version aux pois chiches secs.',
    },
  ],
  legumesSecs: {
    variete: 'Pois chiches',
    trempage: '12 h dans l\'eau froide, eau jetée ensuite',
    rincage: 'Avant et après le trempage',
    cuisson: '10 min d\'ébullition franche, puis 50 min à 1 h 20 de frémissement',
    sel: 'Une partie dans les 15 dernières minutes, le reste à la fin',
    acides: 'Tomate seulement quand les pois chiches sont tendres, citron à la fin',
    signes: 'S\'écrase sans résistance, cœur crémeux et non farineux',
  },
  conservation: {
    refrigerateur: '3 jours en boîte fermée.',
    congelation: 'Possible.',
    rechauffage: 'À feu doux avec un peu d\'eau.',
  },
  sources: [
    { titre: 'Chana Masala', auteur: 'McCormick', url: 'https://www.mccormick.com/blogs/gourmet-recipes/chana-masala' },
    { titre: 'Chana masala en cocotte', auteur: 'La Cuisine du Farfadet', url: 'https://www.lacuisinedufarfadet.fr/carnet-du-farfadet/chana-masala-comment-mijoter-des-pois-chiches-a-l-indienne-sans-alcool/' },
    { titre: 'Pois chiches : cuisson, trempage, recettes', auteur: 'Gustant', url: 'https://gustant.fr/blogs/carnet-ingredients/pois-chiche' },
  ],
  statut: 'validee',
  notes: [
    'Les 7 g de sel et 1 g de piment pour 4 personnes sont des quantités de départ, à ajuster.',
    'Vérifier l\'étiquette des épices et des mélanges : ils peuvent contenir des traces d\'allergènes.',
    'La version de McCormick diffère : elle contient du beurre et de la crème, et cuit les pois chiches directement dans la sauce.',
  ],
}
