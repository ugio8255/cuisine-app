import { ing, prudent } from './commun.js'

export default {
  id: 'poulet-roti',
  nom: 'Poulet rôti au four',
  categories: ['volailles'],
  etiquettes: ['plat du dimanche'],
  portions: 4,
  temps: { preparation: 15, cuisson: [75, 80], repos: 15 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: false },
  ustensiles: ['Plat à four à la taille du poulet', 'Thermomètre à sonde', 'Papier absorbant', 'Cuillère pour arroser', 'Planche et couteau à découper'],
  ingredients: [
    ing('poulet', 'Poulet prêt à cuire', 1.5, 'kg', 'Poulet', 'boucherie', { preparation: 'poids total, environ 375 g cru par personne' }),
    ing('beurre', 'Beurre', 40, 'g', 'Poulet', 'cremerie', { preparation: 'mou', allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 6, 'g', 'Poulet', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Poulet', 'epices', { regle: prudent }),
    ing('citron', 'Citron', 1, 'piece', 'Aromates', 'fruits-legumes'),
    ing('ail', 'Ail', 4, 'gousse', 'Aromates', 'fruits-legumes', { preparation: 'en chemise' }),
    ing('thym', 'Thym', 3, 'brin', 'Aromates', 'fruits-legumes'),
    ing('oignon', 'Oignon jaune', 150, 'g', 'Aromates', 'fruits-legumes', { preparation: 'en quartiers' }),
    ing('eau', 'Eau', 100, 'ml', 'Aromates', 'divers', { achat: false, preparation: 'au fond du plat', regle: { type: 'liquide' } }),
  ],
  etapes: [
    {
      titre: 'Sortir et sécher le poulet', phase: 'repos', duree: 30, minuteur: true, recipient: true, ingredients: ['poulet'],
      texte: 'Sortir le poulet 30 min avant la cuisson. Ne pas le rincer : sécher sa peau avec du papier absorbant, puis laver les mains et les surfaces touchées. Préchauffer le four à 190 °C, chaleur statique.',
    },
    {
      titre: 'Assaisonner et garnir', phase: 'preparation', ingredients: ['beurre', 'sel', 'poivre', 'citron', 'ail', 'thym', 'oignon', 'eau'],
      texte: 'Enduire la peau de beurre, de sel et de poivre. Glisser le citron, l\'ail et le thym dans la cavité. Mettre l\'oignon dans le plat et verser l\'eau au fond, sans mouiller la peau.',
    },
    {
      titre: 'Rôtir', phase: 'cuisson', duree: 70, minuteur: true, recipient: true, ingredients: [], temperature: { valeur: 190, lieu: 'Four statique' },
      texte: 'Enfourner et arroser de jus 2 ou 3 fois pendant la cuisson.',
    },
    {
      titre: 'Contrôler à la sonde', phase: 'cuisson', duree: [5, 10], minuteur: true, ingredients: [], temperature: { valeur: 74, lieu: 'À cœur, au moins' },
      texte: 'Piquer la sonde dans la partie épaisse de la cuisse, puis du blanc, sans toucher l\'os. En dessous de 74 °C dans l\'une des deux, prolonger par tranches de 5 à 10 min et contrôler à nouveau.',
      signe: 'au moins 74 °C dans la cuisse et dans le blanc.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 15, minuteur: true, ingredients: [],
      texte: 'Laisser reposer le poulet sur un plat propre avant de le découper.', signe: 'le jus qui s\'écoule est clair.',
    },
  ],
  vigilance: [
    'Le temps dépend du poids et du four : seule la sonde décide, avec au moins 74 °C dans la cuisse et le blanc.',
    'Volaille crue : laver les mains, la planche, le couteau et les surfaces juste après l\'avoir touchée.',
    'Mettre les restes au réfrigérateur dans les 2 heures.',
  ],
  conseilsPortions: [
    { max: 3, texte: 'Prendre un demi-poulet ou des cuisses, au poids indiqué. Le temps affiché vaut pour un poulet entier de 1,5 kg : contrôler plus tôt, à la sonde.' },
    { min: 5, max: 7, texte: 'Prendre un poulet plus gros, au poids indiqué, ou compléter avec des cuisses. Le temps affiché vaut pour un poulet de 1,5 kg : contrôler chaque pièce à la sonde.' },
    { min: 8, texte: 'Compter un poulet d\'environ 1,5 kg pour 4 personnes, donc deux poulets pour 8, chacun contrôlé à la sonde. Un seul très gros poulet demande un temps prolongé.' },
  ],
  substitutions: [
    { ingredient: 'beurre', par: 'huile d\'olive', quantite: 30, unite: 'ml', limites: 'Le plat devient sans lait.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours au plus, en morceaux dans une boîte fermée.', rechauffage: 'Jusqu\'à 74 °C à cœur.' },
  sources: [
    { titre: 'Poulet rôti', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/poulet-roti.html' },
    { titre: 'Poulet rôti au four', auteur: 'Tasty Gourmandise', url: 'https://www.tastygourmandise.com/recettes/poulet-roti-au-four/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les 30 min hors du réfrigérateur ne sont pas comptées dans le temps total.',
    'Les sources divergent sur les restes : 3 jours pour Tasty Gourmandise, 48 heures pour Cuisineo.',
  ],
}
