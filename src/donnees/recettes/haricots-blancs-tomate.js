export default {
  id: 'haricots-blancs-tomate',
  nom: 'Haricots blancs à la tomate (fagioli all\'uccelletto)',
  categories: ['legumes-secs'],
  etiquettes: ['cuisine toscane', 'cannellini'],
  portions: 4,
  temps: { preparation: 15, cuisson: [110, 150], repos: 720 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Grand saladier', 'Passoire', 'Grande casserole ou cocotte', 'Sauteuse large ou cocotte basse', 'Cuillère en bois', 'Louche'],
  ingredients: [
    { id: 'haricots', nom: 'Haricots cannellini secs', quantite: 300, unite: 'g', groupe: 'Haricots', rayon: 'epicerie', allergenes: [] },
    { id: 'eau-trempage', nom: 'Eau froide pour le trempage', quantite: 1.5, unite: 'l', groupe: 'Haricots', rayon: 'divers', allergenes: [], achat: false, regle: { type: 'liquide', note: 'couvrir largement' } },
    { id: 'eau-cuisson', nom: 'Eau froide pour la première cuisson', quantite: 2, unite: 'l', groupe: 'Haricots', rayon: 'divers', allergenes: [], achat: false, regle: { type: 'liquide', note: 'couvrir largement' } },
    { id: 'tomates', nom: 'Tomates pelées avec leur jus', quantite: 400, unite: 'g', preparation: 'ou passata de tomate', groupe: 'Sauce', rayon: 'conserves', allergenes: [] },
    { id: 'huile', nom: 'Huile d\'olive extra-vierge', quantite: 60, unite: 'ml', groupe: 'Sauce', rayon: 'epicerie', allergenes: [] },
    { id: 'huile-service', nom: 'Huile d\'olive extra-vierge', quantite: null, mesure: 'un filet', preparation: 'pour servir', groupe: 'Sauce', rayon: 'epicerie', allergenes: [] },
    { id: 'ail', nom: 'Ail', quantite: 3, unite: 'gousse', groupe: 'Aromates', rayon: 'fruits-legumes', allergenes: [], regle: { type: 'entier', min: 2 } },
    { id: 'sauge', nom: 'Sauge fraîche', quantite: 10, unite: 'feuille', groupe: 'Aromates', rayon: 'fruits-legumes', allergenes: [] },
    { id: 'sel', nom: 'Sel fin', quantite: 6, unite: 'g', groupe: 'Aromates', rayon: 'epices', allergenes: [], regle: { type: 'prudent', gouter: true } },
    { id: 'poivre', nom: 'Poivre noir moulu', quantite: 1, unite: 'g', groupe: 'Aromates', rayon: 'epices', allergenes: [], regle: { type: 'prudent', gouter: true } },
  ],
  etapes: [
    {
      titre: 'Faire tremper les haricots', phase: 'repos', duree: 720, minuteur: true,
      ingredients: ['haricots', 'eau-trempage'],
      texte: 'Rincer et trier les haricots secs. Les couvrir d\'eau froide et les laisser tremper 12 h. Égoutter, jeter l\'eau de trempage et rincer.',
    },
    {
      titre: 'Porter à ébullition vive', phase: 'cuisson', duree: 10, minuteur: true,
      ingredients: [{ id: 'haricots', mention: 'trempés, poids sec de départ' }, 'eau-cuisson', { id: 'ail', quantite: 1 }, { id: 'sauge', quantite: 3 }],
      texte: 'Mettre les haricots dans une grande casserole avec l\'eau froide, l\'ail et la sauge. Porter à ébullition vive et la maintenir 10 min. Ne pas raccourcir : des haricots secs pas assez cuits peuvent rendre malade.',
    },
    {
      titre: 'Cuire à petit frémissement', phase: 'cuisson', duree: [80, 110], minuteur: true,
      ingredients: [{ id: 'sel', mention: 'une partie seulement' }],
      texte: 'Baisser à petit frémissement, couvercle entrouvert, et cuire jusqu\'à tendreté complète : environ 1 h 30 à 2 h au total avec l\'ébullition, selon l\'âge et la variété. Saler seulement dans les 15 dernières minutes. Garder une louche d\'eau de cuisson, puis égoutter.',
      signe: 'grain crémeux jusqu\'au centre, sans cœur farineux, peau souple, grain encore entier.',
    },
    {
      titre: 'Parfumer l\'huile', phase: 'cuisson', duree: [2, 3], minuteur: true,
      ingredients: ['huile', { id: 'ail', solde: true }, { id: 'sauge', solde: true }],
      texte: 'Dans une sauteuse large, chauffer l\'huile à feu doux avec le reste de l\'ail, écrasé, et le reste de la sauge. Ne pas laisser brunir l\'ail.',
    },
    {
      titre: 'Enrober les haricots', phase: 'cuisson', duree: 5, minuteur: true,
      ingredients: [{ id: 'haricots', mention: 'cuits, poids sec de départ' }],
      texte: 'Ajouter les haricots égouttés et les enrober dans l\'huile parfumée en remuant délicatement.',
    },
    {
      titre: 'Mijoter avec la tomate', phase: 'cuisson', duree: [15, 25], minuteur: true, ingredients: ['tomates'],
      texte: 'Ajouter les tomates écrasées grossièrement avec leur jus, ou la passata. Mijoter à découvert. Si la sauce sèche trop, ajouter un peu d\'eau de cuisson réservée.',
      signe: 'sauce épaisse et brillante, qui enrobe les haricots.',
    },
    {
      titre: 'Assaisonner et servir', phase: 'preparation',
      ingredients: [{ id: 'sel', mention: 'le reste, selon le goût' }, 'poivre', 'huile-service'],
      texte: 'Retirer l\'ail, ajuster le sel et le poivre. Servir chaud ou tiède avec un filet d\'huile d\'olive.',
    },
  ],
  vigilance: [
    'Ajouter la tomate seulement quand les haricots sont déjà tendres : l\'acidité ralentit leur attendrissement.',
    'Après les 10 premières minutes d\'ébullition vive, garder un petit frémissement pour ne pas éclater les peaux.',
    'Le temps dépend de l\'âge des haricots : la tendreté à cœur prime sur l\'horloge.',
  ],
  substitutions: [
    {
      ingredient: 'haricots', par: 'haricots blancs cuits ou en conserve, égouttés et rincés', quantite: 600, unite: 'g', allergenes: [],
      limites: 'Poids approximatif : les sources vont de 500 à 750 g pour 4. Suivre la variante conserve.',
    },
  ],
  variantes: [
    {
      nom: 'Avec des haricots en conserve',
      texte: 'Sauter le trempage et la première cuisson, et commencer à l\'étape 4, « Parfumer l\'huile ». Manipuler les haricots plus délicatement. Si la sauce sèche trop, ajouter un peu d\'eau chaude.',
    },
  ],
  legumesSecs: {
    variete: 'Cannellini',
    trempage: '12 h dans l\'eau froide, eau jetée ensuite',
    rincage: 'Avant et après le trempage',
    cuisson: '1 h 30 à 2 h au total, dont 10 min d\'ébullition vive',
    sel: 'Une partie dans les 15 dernières minutes, le reste à la fin',
    acides: 'Tomate seulement quand les haricots sont tendres',
    signes: 'Grain crémeux jusqu\'au centre, sans cœur farineux, peau souple, grain encore entier',
  },
  conservation: {
    refrigerateur: '3 jours en boîte fermée.',
    congelation: 'Possible, mais la texture est plus molle ensuite.',
    rechauffage: 'À feu doux avec un peu d\'eau.',
  },
  sources: [
    { titre: 'Fagioli all\'uccelletto: la ricetta toscana originale', auteur: 'Orto San Frediano', url: 'https://www.ortosanfrediano.com/fagioli-all-uccelletto-ricetta/' },
    { titre: 'Fagioli all\'uccelletto: la ricetta toscana con i cannellini', auteur: 'Sonia Peronaci', url: 'https://www.soniaperonaci.it/fagioli-alluccelletto/' },
    { titre: 'Cuire les légumineuses sèches', auteur: 'La Cuisine du Jardin', url: 'https://www.lacuisinedujardin.com/recette/cuire-legumineuses-seches-trempage-temps-cuisson', usage: 'Repères ADEME et Interfel relayés par ce site.' },
  ],
  statut: 'validee',
  notes: [
    'Les sources donnent le sel et le poivre « à ajuster ». Les 6 g de sel et 1 g de poivre pour 4 personnes sont des points de départ.',
    'Les sources divergent sur la congélation : l\'une l\'accepte, une autre la déconseille à cause de la texture.',
  ],
}
