import { auGout, entier, ing, selPoivre } from './commun.js'

export default {
  id: 'soupe-lentilles-carottes',
  nom: 'Soupe de lentilles et carottes',
  categories: ['soupes'],
  etiquettes: ['légumineuses', 'végétalien', 'hiver'],
  portions: 4,
  temps: { preparation: 15, cuisson: 30, repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Passoire fine', 'Grande casserole ou cocotte avec couvercle', 'Cuillère en bois', 'Mixeur plongeant, facultatif'],
  ingredients: [
    ing('lentilles', 'Lentilles vertes', 250, 'g', 'Soupe', 'epicerie', { preparation: 'sèches' }),
    ing('carottes', 'Carottes', 3, 'piece', 'Soupe', 'fruits-legumes', { preparation: 'en dés de 1 cm' }),
    ing('oignon', 'Oignon', 1, 'piece', 'Soupe', 'fruits-legumes', { preparation: 'émincé' }),
    ing('ail', 'Ail', 1, 'gousse', 'Soupe', 'fruits-legumes', { preparation: 'haché', regle: entier }),
    ing('huile', 'Huile d\'olive', 2, 'cas', 'Soupe', 'epicerie'),
    ing('eau', 'Eau', 1.2, 'l', 'Soupe', 'divers', { achat: false, regle: { type: 'liquide' } }),
    auGout('laurier', 'Laurier'),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Trier et rincer', phase: 'preparation', ingredients: ['lentilles'],
      texte: 'Retirer les petits cailloux et les grains abîmés, puis rincer les lentilles à l\'eau froide. Aucun trempage n\'est nécessaire.',
    },
    {
      titre: 'Faire suer les légumes', phase: 'cuisson', ingredients: ['huile', 'oignon', 'carottes', 'ail'],
      texte: 'Chauffer l\'huile à feu moyen et y faire suer l\'oignon et les carottes en remuant. Ajouter l\'ail en dernier et remuer un instant.',
      signe: 'l\'oignon est translucide, sans couleur brune.',
    },
    {
      titre: 'Mouiller et cuire', phase: 'cuisson', duree: 30, minuteur: true, ingredients: ['lentilles', 'eau', 'laurier'],
      texte: 'Ajouter les lentilles, l\'eau et le laurier, sans sel. Porter à ébullition et écumer. Baisser le feu, couvrir à moitié et lancer le minuteur. Remuer de temps en temps.',
      signe: 'les lentilles sont tendres à cœur.',
    },
    {
      titre: 'Assaisonner', phase: 'preparation', ingredients: ['sel', 'poivre'],
      texte: 'Retirer le laurier, saler et poivrer. Servir en morceaux, ou mixer une partie de la soupe pour la lier.',
    },
  ],
  vigilance: [
    'Garder un frémissement : à gros bouillons, les lentilles éclatent.',
    'La soupe épaissit en refroidissant : la détendre avec un peu d\'eau chaude.',
  ],
  erreurs: [
    'Saler dès le début : attendre la fin de la cuisson.',
    'Laisser cuire sans remuer : le fond attache.',
  ],
  substitutions: [
    { ingredient: 'eau', par: 'bouillon de légumes', limites: 'Goûter avant de saler et lire l\'étiquette : il peut contenir du gluten ou du céleri.', allergenes: [] },
  ],
  legumesSecs: {
    variete: 'Lentilles vertes', trempage: 'Aucun', rincage: 'Avant la cuisson', cuisson: '30 min à petit frémissement',
    sel: 'À la fin', acides: 'Aucun dans cette recette', signes: 'Tendres à cœur',
  },
  conservation: { refrigerateur: '3 jours au plus, en boîte fermée.', congelation: '3 mois, en portions.', rechauffage: 'À feu doux avec un peu d\'eau, en remuant.' },
  sources: [
    { titre: 'Soupe de lentilles', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/soupe-de-lentilles/' },
    { titre: 'Soupe de lentilles vertes', auteur: 'Un verger dans ma cuisine', url: 'https://www.unvergerdansmacuisine.fr/recette-soupe-de-lentilles-vertes-la-recette-maison-facile-et-reconfortante/' },
  ],
  statut: 'validee',
  notes: [
    'Le temps pour faire suer les légumes et porter à ébullition n\'est pas compté.',
    'Les deux sources mettent 2 carottes, 2 gousses d\'ail, du thym et du céleri. Une feuille de laurier leur suffit.',
    'Ce qu\'on mange ce soir prend 1,5 l d\'eau ; Un verger dans ma cuisine, 1,2 l de bouillon.',
  ],
}
