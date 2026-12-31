import { entier, ing, prudent } from './commun.js'

export default {
  id: 'quiche-lorraine',
  nom: 'Quiche lorraine',
  categories: ['gratins-tartes'],
  etiquettes: ['lardons', 'tarte salée'],
  portions: 4,
  temps: { preparation: 20, cuisson: [40, 45], precision: 'dans un moule de 26 cm', selonMoule: true, repos: 10 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['{moule}', 'Poêle', 'Saladier', 'Fouet', 'Papier absorbant'],
  ingredients: [
    ing('pate', 'Pâte brisée', 250, 'g', 'Fond', 'cremerie', { preparation: 'soit 1 rouleau pour un moule de 26 cm', allergenes: ['gluten'], allergenesPossibles: ['oeufs', 'lait'] }),
    ing('lardons', 'Lardons fumés', 200, 'g', 'Garniture', 'boucherie'),
    ing('oeufs', 'Œufs', 3, 'piece', 'Garniture', 'cremerie', { allergenes: ['oeufs'], regle: entier }),
    ing('creme', 'Crème liquide entière', 200, 'ml', 'Garniture', 'cremerie', { allergenes: ['lait'] }),
    ing('lait', 'Lait', 100, 'ml', 'Garniture', 'cremerie', { allergenes: ['lait'] }),
    ing('muscade', 'Muscade râpée', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('sel', 'Sel fin', 2, 'g', 'Assaisonnement', 'epices', { preparation: 'peu, car les lardons sont salés', regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Foncer le moule', phase: 'preparation', recipient: true, ingredients: ['pate'],
      texte: 'Préchauffer le four à 180 °C. Étaler la pâte dans le moule et piquer le fond à la fourchette.',
    },
    {
      titre: 'Revenir les lardons', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['lardons'],
      texte: 'Faire revenir les lardons à sec dans une poêle, puis les égoutter sur du papier absorbant.',
    },
    {
      titre: 'Préparer l\'appareil', phase: 'preparation', ingredients: ['oeufs', 'creme', 'lait', 'muscade', 'poivre', 'sel'],
      texte: 'Fouetter les œufs avec la crème et le lait. Ajouter la muscade, le poivre et peu de sel.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [35, 40], minuteur: true, recipient: true, ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Répartir les lardons sur la pâte, verser l\'appareil et enfourner.', signe: 'dessus doré, centre juste pris et encore souple.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Attendre avant de découper : la garniture finit de prendre.',
    },
  ],
  vigilance: [
    'Bien égoutter les lardons : leur gras détrempe la pâte.',
    'Le temps dépend de l\'épaisseur de garniture : le centre juste pris décide.',
  ],
  moule: { nom: 'Moule à tarte', diametre: 26, note: 'Le temps affiché vaut pour un moule de 26 cm : surveiller et se fier au centre juste pris.' },
  conseilsPortions: [{ min: 8, texte: 'Pour 8 portions, préférer deux moules de 26 cm à un seul très grand.' }],
  substitutions: [
    { ingredient: 'lardons', par: 'poitrine fumée coupée en bâtonnets', limites: 'Tout aussi salée : garder peu de sel.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', rechauffage: 'Au four à 160 °C, 10 à 15 min.' },
  sources: [
    { titre: 'Quiche lorraine', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/quiche-lorraine.html' },
    { titre: 'Quiche lorraine traditionnelle', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/quiche-lorraine/' },
  ],
  statut: 'validee',
  notes: [
    'Les 2 g de sel, 1 g de poivre et 0,5 g de muscade pour 4 personnes sont des quantités de départ, à ajuster.',
    'Les deux sources précuisent la pâte à blanc, 10 à 20 min à 180 °C, pour un fond moins humide. Ce n\'est ni demandé ni compté ici.',
    'Les œufs sont arrondis à l\'unité selon les portions.',
  ],
}
