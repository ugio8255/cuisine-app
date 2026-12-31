import { entier, ing, prudent } from './commun.js'

export default {
  id: 'boeuf-bourguignon',
  nom: 'Bœuf bourguignon',
  categories: ['mijotes'],
  etiquettes: ['bœuf', 'cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 35, cuisson: 175, repos: 10 },
  difficulte: 'moyenne',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: true },
  ustensiles: ['Cocotte avec couvercle', 'Poêle', 'Cuillère en bois', 'Assiette'],
  ingredients: [
    ing('boeuf', 'Bœuf à mijoter', 800, 'g', 'Viande', 'boucherie', { preparation: 'paleron ou gîte, en cubes de 4 cm' }),
    ing('lardons', 'Lardons', 100, 'g', 'Viande', 'boucherie'),
    ing('vin', 'Vin rouge', 750, 'ml', 'Sauce', 'boissons', { allergenes: ['sulfites'] }),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Sauce', 'fruits-legumes'),
    ing('carottes', 'Carottes', 200, 'g', 'Sauce', 'fruits-legumes'),
    ing('ail', 'Ail', 2, 'gousse', 'Sauce', 'fruits-legumes'),
    ing('concentre', 'Concentré de tomate', 20, 'g', 'Sauce', 'conserves'),
    ing('farine', 'Farine', 20, 'g', 'Sauce', 'epicerie', { allergenes: ['gluten'] }),
    ing('huile', 'Huile neutre', 30, 'ml', 'Sauce', 'epicerie'),
    ing('bouquet', 'Bouquet garni', 1, 'piece', 'Sauce', 'fruits-legumes', { regle: entier }),
    ing('champignons', 'Champignons de Paris', 250, 'g', 'Garniture', 'fruits-legumes'),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Dorer la viande', phase: 'cuisson', duree: 10, minuteur: true, recipient: true, ingredients: [{ id: 'huile', quantite: 20 }, 'boeuf'],
      texte: 'Sécher les cubes de viande. Les dorer en plusieurs fournées dans une partie de l\'huile, environ 10 min en tout, puis les réserver.',
    },
    {
      titre: 'Revenir lardons et légumes', phase: 'cuisson', duree: 6, minuteur: true, ingredients: ['lardons', 'oignon', 'carottes', 'ail'],
      texte: 'Faire revenir dans la même cocotte les lardons, l\'oignon émincé, les carottes en tronçons et l\'ail haché.',
    },
    {
      titre: 'Ajouter la farine', phase: 'cuisson', duree: 1, minuteur: true, ingredients: ['boeuf', 'farine'],
      texte: 'Remettre la viande, saupoudrer de farine et remuer.',
    },
    {
      titre: 'Mijoter à couvert', phase: 'cuisson', duree: 135, minuteur: true, ingredients: ['vin', 'concentre', 'bouquet', 'sel', 'poivre'],
      texte: 'Verser le vin en grattant le fond. Ajouter le concentré, le bouquet garni, le sel et le poivre. Porter à petit frémissement, couvrir et lancer le minuteur.',
    },
    {
      titre: 'Sauter les champignons', phase: 'cuisson', duree: 8, minuteur: true, ingredients: [{ id: 'huile', solde: true }, 'champignons'],
      texte: 'Couper les champignons en quartiers et les dorer à la poêle dans le reste d\'huile. Cette étape peut se faire pendant que la viande mijote.',
    },
    {
      titre: 'Finir le mijotage', phase: 'cuisson', duree: 15, minuteur: true, ingredients: [{ id: 'champignons', mention: 'cuits, poids cru' }],
      texte: 'Ajouter les champignons dans la cocotte et poursuivre à petit frémissement.', signe: 'viande fondante, sauce qui nappe la cuillère.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Couper le feu, retirer le bouquet garni et laisser reposer. Goûter et ajuster le sel.',
    },
  ],
  vigilance: [
    'Ne pas faire bouillir fort : la viande durcit et la sauce réduit trop vite.',
    'Si la sauce reste trop liquide, retirer la viande et la réduire à découvert jusqu\'à ce qu\'elle nappe la cuillère.',
    'Les lardons salent déjà la sauce : goûter avant de rajouter du sel.',
  ],
  conseilsPortions: [{ min: 5, texte: 'Dorer la viande en davantage de fournées, sans surcharger la cocotte : cette étape dure alors plus longtemps.' }],
  substitutions: [
    { ingredient: 'boeuf', par: 'paleron, gîte, macreuse ou joue, au choix', limites: 'Le temps varie selon le morceau : la viande fondante décide.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours dans sa sauce, en boîte fermée. Meilleur réchauffé le lendemain.', congelation: 'Possible, viande couverte de sauce.', rechauffage: 'À feu doux, avec un peu d\'eau si la sauce a épaissi.' },
  sources: [
    { titre: 'Bœuf bourguignon', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/boeuf-bourguignon.html' },
    { titre: 'Bœuf bourguignon traditionnel', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/boeuf-bourguignon/' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les 2 h 30 de mijotage sont partagées : 2 h 15, puis 15 min avec les champignons.',
    'Ce qu\'on mange ce soir laisse mijoter 3 heures : prolonger si la viande n\'est pas fondante.',
  ],
}
