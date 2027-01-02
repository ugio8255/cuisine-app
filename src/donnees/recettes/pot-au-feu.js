import { auGout, entier, ing } from './commun.js'

export default {
  id: 'pot-au-feu',
  nom: 'Pot-au-feu',
  categories: ['mijotes'],
  etiquettes: ['bœuf', 'hiver', 'cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 30, cuisson: 150, repos: 0 },
  difficulte: 'moyenne',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: true },
  ustensiles: ['Grande marmite ou faitout avec couvercle', 'Écumoire', 'Économe', 'Passoire fine', 'Ficelle de cuisine, facultative'],
  ingredients: [
    ing('boeuf', 'Bœuf à mijoter', 800, 'g', 'Viande et bouillon', 'boucherie', { preparation: 'en gros morceaux de 6 à 8 cm' }),
    ing('oignon', 'Oignon', 1, 'piece', 'Viande et bouillon', 'fruits-legumes', { preparation: 'clouté de clous de girofle', regle: entier }),
    ing('girofle', 'Clous de girofle', null, null, 'Viande et bouillon', 'epices', { mesure: 'quelques-uns' }),
    ing('bouquet', 'Bouquet garni', 1, 'piece', 'Viande et bouillon', 'fruits-legumes', { regle: entier }),
    ing('carottes', 'Carottes', 4, 'piece', 'Légumes', 'fruits-legumes'),
    ing('navets', 'Navets', 3, 'piece', 'Légumes', 'fruits-legumes'),
    ing('poireaux', 'Poireaux', 3, 'piece', 'Légumes', 'fruits-legumes'),
    ing('pommes-de-terre', 'Pommes de terre', 4, 'piece', 'Légumes', 'fruits-legumes'),
    auGout('sel', 'Sel fin'),
    auGout('poivre', 'Poivre en grains'),
  ],
  etapes: [
    {
      titre: 'Démarrer à l\'eau froide', phase: 'cuisson', recipient: true, ingredients: ['boeuf'],
      texte: 'Mettre la viande dans la marmite et la couvrir d\'eau froide, quelques centimètres au-dessus. Porter lentement à frémissement et retirer l\'écume au fur et à mesure.',
      signe: 'il ne monte presque plus d\'écume.',
    },
    {
      titre: 'Mijoter la viande', phase: 'cuisson', duree: 90, minuteur: true, ingredients: ['oignon', 'girofle', 'bouquet', 'poivre'],
      texte: 'Piquer l\'oignon des clous de girofle. L\'ajouter avec le bouquet garni et le poivre. Laisser à peine frémir, couvercle entrouvert.',
    },
    {
      titre: 'Ajouter carottes et navets', phase: 'cuisson', duree: 20, minuteur: true, ingredients: ['carottes', 'navets'],
      texte: 'Éplucher les carottes et les navets pendant que la viande cuit, puis les ajouter en gros morceaux.',
    },
    {
      titre: 'Ajouter les poireaux', phase: 'cuisson', duree: 15, minuteur: true, ingredients: ['poireaux'],
      texte: 'Fendre et rincer les poireaux, les ficeler si on veut, puis les ajouter.',
    },
    {
      titre: 'Ajouter les pommes de terre', phase: 'cuisson', duree: 25, minuteur: true, ingredients: ['pommes-de-terre', 'sel'],
      texte: 'Ajouter les pommes de terre épluchées, en gros morceaux. Goûter le bouillon et saler peu à peu.',
      signe: 'une fourchette entre dans la viande sans résistance et une lame traverse les pommes de terre.',
    },
    {
      titre: 'Servir', phase: 'preparation', ingredients: [],
      texte: 'Retirer le bouquet garni et les clous de girofle. Filtrer le bouillon et le servir chaud, avec la viande et les légumes.',
    },
  ],
  vigilance: [
    'Garder un frémissement très doux : à gros bouillons, la viande durcit et le bouillon se trouble.',
    'Si les légumes sont tendres avant la viande, les retirer et poursuivre la viande seule.',
  ],
  erreurs: [
    'Mettre tous les légumes dès le début : ils se défont avant que la viande soit tendre.',
    'Oublier d\'écumer : le bouillon reste trouble.',
  ],
  conseilsPortions: [{ min: 5, texte: 'Prendre une marmite plus grande : la viande doit rester couverte d\'eau, avec de la marge sous le bord.' }],
  substitutions: [
    { ingredient: 'boeuf', par: 'paleron, macreuse, gîte, jarret ou plat de côtes', limites: 'L\'idéal est de mélanger au moins deux morceaux. Le temps varie : se fier à la fourchette.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours au plus, viande, légumes et bouillon séparés.', rechauffage: 'Jusqu\'à ce que le centre soit bien chaud.' },
  sources: [
    { titre: 'Pot-au-feu', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/pot-au-feu.html' },
    { titre: 'Pot au feu', auteur: 'Meilleur du Chef', url: 'https://www.meilleurduchef.com/fr/recette/pot-au-feu.html' },
  ],
  statut: 'validee',
  notes: [
    'Le temps pour amener l\'eau à frémissement et écumer n\'est pas compté.',
    'Les 2 h 30 sont partagées ici entre la viande seule et l\'ajout des légumes, d\'après l\'ordre de Cuisineo. Cuisineo compte au total 3 h 30, pour 1,5 kg de viande et 6 personnes.',
    'Meilleur du Chef donne les mêmes légumes, mais pour 8 personnes et 2 à 3 kg de viande. Les deux sources ajoutent du céleri et des os à moelle.',
    'Les sources piquent l\'oignon de 2 ou 3 clous de girofle.',
  ],
}
