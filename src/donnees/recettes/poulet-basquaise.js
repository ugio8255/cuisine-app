import { entier, ing, prudent } from './commun.js'

export default {
  id: 'poulet-basquaise',
  nom: 'Poulet basquaise',
  categories: ['volailles'],
  etiquettes: ['cuisine basque', 'plat mijoté'],
  portions: 4,
  temps: { preparation: 25, cuisson: 61, repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: true },
  ustensiles: ['Cocotte large avec couvercle', 'Pince', 'Assiette', 'Thermomètre à sonde'],
  ingredients: [
    ing('poulet', 'Cuisses de poulet', 4, 'piece', 'Poulet', 'boucherie', { preparation: 'environ 250 g chacune', regle: entier }),
    ing('huile', 'Huile d\'olive', 30, 'ml', 'Poulet', 'epicerie'),
    ing('poivrons', 'Poivrons rouges et verts', 400, 'g', 'Sauce', 'fruits-legumes'),
    ing('tomates', 'Tomates concassées avec leur jus', 400, 'g', 'Sauce', 'conserves'),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Sauce', 'fruits-legumes'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('piment', 'Piment d\'Espelette', 2, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('thym', 'Thym', null, null, 'Assaisonnement', 'fruits-legumes', { mesure: 'au goût' }),
    ing('laurier', 'Laurier', null, null, 'Assaisonnement', 'epices', { mesure: 'au goût' }),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Dorer le poulet', phase: 'cuisson', duree: 10, minuteur: true, recipient: true, ingredients: ['huile', 'poulet'],
      texte: 'Dorer les cuisses de tous les côtés dans l\'huile, puis les réserver. Laver ensuite les mains et les ustensiles qui ont touché le poulet cru.', signe: 'peau bien dorée.',
    },
    {
      titre: 'Cuire oignon et poivrons', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['oignon', 'poivrons'],
      texte: 'Émincer l\'oignon, couper les poivrons en lanières et les faire revenir dans la même cocotte.', signe: 'poivrons souples.',
    },
    {
      titre: 'Ajouter l\'ail', phase: 'cuisson', duree: 1, minuteur: true, ingredients: ['ail'],
      texte: 'Ajouter l\'ail haché et remuer, sans le laisser brunir.',
    },
    {
      titre: 'Mijoter à couvert', phase: 'cuisson', duree: 35, minuteur: true, ingredients: ['tomates', 'piment', 'thym', 'laurier', 'sel', 'poivre', 'poulet'],
      texte: 'Ajouter les tomates, les herbes et les épices, puis remettre le poulet. Porter à frémissement, couvrir et laisser mijoter. Contrôler la partie épaisse, sans toucher l\'os, et prolonger si besoin.',
      temperature: { valeur: 74, lieu: 'À cœur, au moins' }, signe: 'poulet cuit à cœur, au moins 74 °C.',
    },
    {
      titre: 'Réduire la sauce', phase: 'cuisson', duree: 5, minuteur: true, ingredients: [],
      texte: 'Si la sauce est trop liquide, la laisser réduire à découvert. Sinon, passer cette étape. Retirer le laurier, goûter et ajuster le sel et le piment.',
    },
  ],
  vigilance: [
    'Seule la sonde confirme la cuisson : au moins 74 °C au centre des cuisses.',
    'Volaille crue : laver les mains, la planche et les ustensiles juste après l\'avoir touchée.',
    'Commencer par peu de piment : il se rajoute, il ne se retire pas.',
  ],
  conseilsPortions: [{ min: 5, texte: 'Dorer le poulet en plusieurs fournées, sans surcharger la cocotte : cette étape dure alors plus longtemps.' }],
  substitutions: [
    { ingredient: 'poulet', par: 'poulet entier découpé en morceaux', limites: 'Même poids total. Les blancs cuisent plus vite : les contrôler plus tôt.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', rechauffage: 'À feu doux, jusqu\'à 74 °C à cœur.' },
  sources: [
    { titre: 'Poulet basquaise', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/poulet-basquaise.html' },
    { titre: 'Poulet basquaise', auteur: 'Cuisine de Chef', url: 'https://cuisine-de-chef.fr/poulet-basquaise/' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel, 2 g de piment et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les 5 min de réduction, facultatives, sont comptées dans le temps de cuisson.',
    'Cuisine de Chef laisse mijoter 50 min à 1 h, Cuisineo 35 à 45 min : la température à cœur décide.',
  ],
}
