import { entier, ing, prudent } from './commun.js'

export default {
  id: 'gratin-dauphinois',
  nom: 'Gratin dauphinois',
  categories: ['gratins-tartes'],
  etiquettes: ['accompagnement'],
  portions: 4,
  temps: { preparation: 20, cuisson: [50, 65], repos: 10 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: false },
  ustensiles: ['Mandoline avec protège-doigts ou couteau', 'Casserole à fond épais', 'Plat à gratin d\'environ 25 × 18 cm', 'Spatule'],
  ingredients: [
    ing('pommes-de-terre', 'Pommes de terre à chair fondante', 800, 'g', 'Gratin', 'fruits-legumes', { preparation: 'poids épluché' }),
    ing('lait', 'Lait entier', 300, 'ml', 'Gratin', 'cremerie', { allergenes: ['lait'] }),
    ing('creme', 'Crème liquide entière', 300, 'ml', 'Gratin', 'cremerie', { allergenes: ['lait'] }),
    ing('ail', 'Ail', 1, 'gousse', 'Gratin', 'fruits-legumes', { regle: entier }),
    ing('beurre', 'Beurre', 10, 'g', 'Gratin', 'cremerie', { preparation: 'pour le plat', allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 7, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('muscade', 'Muscade râpée', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Trancher et préparer le plat', phase: 'preparation', ingredients: ['pommes-de-terre', 'ail', 'beurre'],
      texte: 'Préchauffer le four à 180 °C, chaleur statique. Frotter le plat avec l\'ail, garder la gousse, puis beurrer. Couper les pommes de terre en tranches de 2 à 3 mm, sans les rincer ensuite.',
    },
    {
      titre: 'Précuire dans le lait', phase: 'cuisson', duree: [10, 15], minuteur: true, ingredients: ['lait', 'creme', 'ail', 'pommes-de-terre', 'sel', 'poivre', 'muscade'],
      texte: 'Porter le lait, la crème et l\'ail écrasé à petit frémissement. Ajouter les pommes de terre, le sel, le poivre et la muscade. Cuire doucement en décollant le fond avec la spatule.',
    },
    {
      titre: 'Remplir le plat', phase: 'preparation', recipient: true, ingredients: [],
      texte: 'Verser les pommes de terre et leur liquide dans le plat, puis les répartir en couche régulière.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [40, 50], minuteur: true, ingredients: [], temperature: { valeur: 180, lieu: 'Four statique' },
      texte: 'Enfourner et vérifier la cuisson au centre du plat, pas seulement au bord.', signe: 'un couteau traverse le centre sans résistance et le dessus est doré.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Attendre avant de servir : le gratin se raffermit.',
    },
  ],
  vigilance: [
    'L\'épaisseur dans le plat change le temps de cuisson : le test du couteau prime.',
    'Ne pas rincer les tranches : leur amidon lie le lait et la crème.',
    'La version traditionnelle ne contient pas de fromage.',
  ],
  moule: { nom: 'Plat à gratin', longueur: 25, largeur: 18, note: 'Vérifier la cuisson au couteau, au centre.' },
  substitutions: [
    { ingredient: 'muscade', par: 'rien', limites: 'Le goût est plus neutre, la cuisson ne change pas.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', rechauffage: 'À couvert au four, jusqu\'à ce que le centre soit bien chaud.' },
  sources: [
    { titre: 'Gratin dauphinois', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/gratin-dauphinois.html' },
    { titre: 'Recette du gratin dauphinois', auteur: 'GastroVino', url: 'https://gastrovino.fr/recette-du-gratin-dauphinois/' },
  ],
  statut: 'validee',
  notes: [
    'Les 7 g de sel, 1 g de poivre et 0,5 g de muscade pour 4 personnes sont des quantités de départ, à ajuster.',
    'GastroVino propose une cuisson plus douce : 1 h à 1 h 15 entre 150 et 160 °C.',
    'Cuisineo conseille de manger les restes sous 48 heures.',
  ],
}
