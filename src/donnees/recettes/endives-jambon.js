import { auGout, entier, ing, selPoivre } from './commun.js'

export default {
  id: 'endives-jambon',
  nom: 'Endives au jambon',
  categories: ['gratins-tartes'],
  etiquettes: ['gratin', 'béchamel', 'hiver', 'cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 20, cuisson: 40, repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande casserole', 'Passoire', 'Casserole moyenne', 'Fouet', 'Plat à gratin d\'environ 30 × 20 cm'],
  ingredients: [
    ing('endives', 'Endives', 8, 'piece', 'Gratin', 'fruits-legumes', { regle: entier }),
    ing('jambon', 'Jambon blanc', 8, 'tranche', 'Gratin', 'boucherie'),
    ing('fromage', 'Fromage râpé', 60, 'g', 'Gratin', 'cremerie', { allergenes: ['lait'] }),
    ing('lait', 'Lait', 500, 'ml', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('beurre', 'Beurre', 40, 'g', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('farine', 'Farine', 40, 'g', 'Béchamel', 'epicerie', { allergenes: ['gluten'] }),
    auGout('muscade', 'Muscade râpée'),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Préparer les endives', phase: 'preparation', ingredients: ['endives'],
      texte: 'Retirer les feuilles abîmées. Creuser le cône dur de la base, la partie la plus amère, sans détacher les feuilles.',
    },
    {
      titre: 'Précuire', phase: 'cuisson', duree: 15, minuteur: true, ingredients: ['endives'],
      texte: 'Plonger les endives dans l\'eau bouillante salée et lancer le minuteur. Prolonger si la base résiste encore.',
      signe: 'une lame traverse la base sans résistance.',
    },
    {
      titre: 'Égoutter et presser', phase: 'preparation', ingredients: [],
      texte: 'Égoutter les endives, puis les presser doucement pour chasser l\'eau. Préchauffer le four à 200 °C.',
    },
    {
      titre: 'Faire la béchamel', phase: 'cuisson', ingredients: ['beurre', 'farine', 'lait', 'muscade', 'sel', 'poivre'],
      texte: 'Fondre le beurre, ajouter la farine et remuer sans colorer. Verser le lait peu à peu en fouettant et laisser épaissir à feu doux. Ajouter la muscade, poivrer et saler peu : le jambon et le fromage le sont déjà.',
      signe: 'la sauce est lisse et nappe la cuillère.',
    },
    {
      titre: 'Rouler et napper', phase: 'preparation', recipient: true, ingredients: [{ id: 'endives', mention: 'précuites' }, 'jambon', 'fromage'],
      texte: 'Enrouler chaque endive dans une tranche de jambon. Ranger les rouleaux côte à côte, jointure en dessous. Napper de béchamel et répartir le fromage.',
    },
    {
      titre: 'Gratiner', phase: 'cuisson', duree: 25, minuteur: true, ingredients: [], temperature: { valeur: 200, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.', signe: 'le dessus est doré et les rouleaux sont très chauds au centre.',
    },
  ],
  vigilance: [
    'Bien presser les endives : leur eau rend la sauce liquide.',
    'Les endives doivent être tendres avant le four, qui ne termine pas leur cuisson.',
  ],
  erreurs: [
    'Laisser le cône de la base : il concentre l\'amertume.',
    'Saler la béchamel sans goûter : le jambon et le fromage salent déjà.',
  ],
  moule: { nom: 'Plat à gratin', longueur: 30, largeur: 20, note: 'Garder les rouleaux en une seule couche, ou prendre deux plats.' },
  substitutions: [
    { ingredient: 'fromage', par: 'gruyère ou emmental, au choix', limites: 'Le goût change, pas la cuisson.', allergenes: ['lait'] },
  ],
  conservation: { refrigerateur: '48 heures en boîte fermée.', congelation: '2 à 3 mois, une fois cuites ; les endives ramollissent.', rechauffage: 'Au four à 180 °C, à couvert, jusqu\'à ce que le centre soit bien chaud.' },
  sources: [
    { titre: 'Endives au jambon', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/endives-au-jambon/' },
    { titre: 'Endives au jambon', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/endives-jambon.html' },
  ],
  statut: 'validee',
  notes: [
    'Le temps de la béchamel et de mise à ébullition n\'est pas compté.',
    'Les sources cuisent les endives plus longtemps, à couvert dans une sauteuse : 25 à 35 min. Ici, 15 min à l\'eau : vérifier la base au couteau.',
    'Au four, Ce qu\'on mange ce soir compte 20 min à 200 °C, Cuisineo 15 min à 180 °C : surveiller la couleur.',
    'Ce qu\'on mange ce soir met plus de lait, de beurre, de farine et de fromage pour le même nombre d\'endives.',
  ],
}
