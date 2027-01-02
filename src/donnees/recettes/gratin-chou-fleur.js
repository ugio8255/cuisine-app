import { auGout, ing, selPoivre } from './commun.js'

export default {
  id: 'gratin-chou-fleur',
  nom: 'Gratin de chou-fleur',
  categories: ['gratins-tartes'],
  etiquettes: ['béchamel', 'hiver'],
  portions: 4,
  temps: { preparation: 15, cuisson: 30, repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Grande casserole', 'Passoire', 'Casserole moyenne', 'Fouet', 'Plat à gratin d\'environ 25 × 20 cm'],
  ingredients: [
    ing('chou-fleur', 'Chou-fleur', 1, 'kg', 'Gratin', 'fruits-legumes', { preparation: 'en fleurettes de 4 cm' }),
    ing('fromage', 'Fromage râpé', 80, 'g', 'Gratin', 'cremerie', { allergenes: ['lait'] }),
    ing('lait', 'Lait', 500, 'ml', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('beurre', 'Beurre', 40, 'g', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('farine', 'Farine', 40, 'g', 'Béchamel', 'epicerie', { allergenes: ['gluten'] }),
    auGout('muscade', 'Muscade râpée'),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Préparer le chou-fleur', phase: 'preparation', ingredients: ['chou-fleur'],
      texte: 'Préchauffer le four à 200 °C, chaleur statique. Détacher des fleurettes de même taille et les rincer.',
    },
    {
      titre: 'Précuire', phase: 'cuisson', duree: 10, minuteur: true, ingredients: ['chou-fleur'],
      texte: 'Plonger les fleurettes dans une grande casserole d\'eau bouillante salée et lancer le minuteur.',
      signe: 'une lame entre dans les tiges et les bouquets se tiennent encore.',
    },
    {
      titre: 'Égoutter', phase: 'preparation', ingredients: [],
      texte: 'Verser dans une passoire et laisser égoutter pendant la béchamel : l\'eau restante rendrait la sauce liquide.',
    },
    {
      titre: 'Faire la béchamel', phase: 'cuisson', ingredients: ['beurre', 'farine', 'lait', 'muscade', 'sel', 'poivre'],
      texte: 'Fondre le beurre, ajouter la farine et remuer sans colorer. Verser le lait peu à peu en fouettant, puis laisser épaissir à petit frémissement. Ajouter la muscade, saler et poivrer.',
      signe: 'la sauce est lisse et nappe la cuillère.',
    },
    {
      titre: 'Monter le gratin', phase: 'preparation', recipient: true, ingredients: ['fromage'],
      texte: 'Ranger les fleurettes dans le plat en une seule couche. Napper de béchamel et répartir le fromage.',
    },
    {
      titre: 'Gratiner', phase: 'cuisson', duree: 20, minuteur: true, ingredients: [], temperature: { valeur: 200, lieu: 'Four statique' },
      texte: 'Enfourner dans le four chaud.', signe: 'la sauce bouillonne sur les bords et le dessus est doré.',
    },
  ],
  vigilance: [
    'Bien égoutter le chou-fleur avant de le napper.',
    'La béchamel doit être déjà épaisse : le four ne la rattrape pas.',
  ],
  erreurs: [
    'Trop précuire les fleurettes : elles se défont dans le plat.',
    'Verser tout le lait sans fouetter : la sauce fait des grumeaux.',
  ],
  moule: { nom: 'Plat à gratin', longueur: 25, largeur: 20, note: 'Garder une seule couche de fleurettes.' },
  substitutions: [
    { ingredient: 'fromage', par: 'gruyère ou emmental, au choix', limites: 'Le goût change, pas la cuisson.', allergenes: ['lait'] },
  ],
  conservation: { refrigerateur: '48 heures en boîte fermée.', rechauffage: 'Au four, jusqu\'à ce que le centre soit bien chaud, une seule fois.' },
  sources: [
    { titre: 'Recette du gratin de chou-fleur', auteur: 'Croq\'Kilos', url: 'https://www.croq-kilos.com/actus/recette-du-gratin-de-chou-fleur' },
    { titre: 'Gratin de chou-fleur', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/gratin-chou-fleur.html' },
  ],
  statut: 'validee',
  notes: [
    'Le temps de la béchamel et de mise à ébullition n\'est pas compté.',
    'Les deux sources mettent 100 g de fromage et laissent le gratin 20 à 25 min au four : prolonger s\'il n\'est pas doré.',
    'Cuisineo compte 800 g de chou-fleur une fois paré.',
  ],
}
