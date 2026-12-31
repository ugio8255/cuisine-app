import { ing, prudent } from './commun.js'

export default {
  id: 'sauce-tomate',
  nom: 'Sauce tomate maison',
  categories: ['bases-sauces'],
  etiquettes: ['végétalien'],
  portions: 4,
  temps: { preparation: 10, cuisson: [31, 36], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Sauteuse ou casserole large', 'Fourchette', 'Cuillère en bois'],
  ingredients: [
    ing('tomates', 'Tomates pelées avec leur jus', 800, 'g', 'Sauce', 'conserves'),
    ing('oignon', 'Oignon jaune', 100, 'g', 'Sauce', 'fruits-legumes'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('huile', 'Huile d\'olive', 30, 'ml', 'Sauce', 'epicerie'),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('sucre', 'Sucre', 5, 'g', 'Assaisonnement', 'epicerie', { preparation: 'seulement si la sauce est acide', facultatif: true }),
    ing('basilic', 'Basilic frais', 10, 'g', 'Assaisonnement', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Préparer', phase: 'preparation', ingredients: ['oignon', 'ail', 'tomates'],
      texte: 'Hacher finement l\'oignon et l\'ail. Écraser les tomates à la fourchette dans leur jus.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['huile', 'oignon'],
      texte: 'Faire revenir l\'oignon dans l\'huile à feu doux, sans le colorer.',
    },
    {
      titre: 'Ajouter l\'ail', phase: 'cuisson', duree: 1, minuteur: true, ingredients: ['ail'],
      texte: 'Ajouter l\'ail et remuer, sans le laisser brunir.',
    },
    {
      titre: 'Mijoter à découvert', phase: 'cuisson', duree: [25, 30], minuteur: true, recipient: true, ingredients: ['tomates', 'sel', 'poivre'],
      texte: 'Ajouter les tomates, le sel et le poivre. Laisser mijoter à découvert en remuant régulièrement.', signe: 'sauce épaisse qui nappe la cuillère.',
    },
    {
      titre: 'Goûter et finir', phase: 'preparation', ingredients: ['sucre', 'basilic'],
      texte: 'Goûter et ajouter le sucre seulement si la sauce reste acide. Hors du feu, ajouter le basilic si on le souhaite.',
    },
  ],
  vigilance: [
    'Cuire à découvert : sous un couvercle, la sauce ne réduit pas.',
    'Remuer le fond régulièrement : la sauce attache en épaississant.',
  ],
  conseilsPortions: [
    { max: 3, texte: 'Une petite quantité réduit plus vite : surveiller avant la fin du minuteur et se fier à la sauce qui nappe la cuillère.' },
    { min: 5, texte: 'Une grande quantité réduit plus lentement : prolonger la cuisson jusqu\'à ce que la sauce nappe la cuillère.' },
  ],
  substitutions: [
    { ingredient: 'sucre', par: 'quelques minutes de cuisson en plus', limites: 'La sauce devient aussi plus épaisse.', allergenes: [] },
  ],
  conservation: { refrigerateur: '4 jours en boîte fermée.', congelation: '3 mois.' },
  sources: [
    { titre: 'Sauce tomate maison', auteur: '100g', url: 'https://100g.fr/recettes/sauce-tomate/' },
    { titre: 'Sauce tomate maison facile', auteur: 'Anna Cuisine', url: 'https://www.annacuisine.com/sauce-tomate-maison-facile-recette-authentique/' },
  ],
  statut: 'validee',
  notes: [
    'Pour 4 portions, la recette donne environ 600 ml de sauce. Cela dépend de la réduction : 100g annonce 75 cl.',
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Anna Cuisine part de tomates fraîches et mixe la sauce.',
  ],
}
