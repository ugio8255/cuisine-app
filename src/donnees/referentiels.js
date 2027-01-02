// Listes communes aux recettes. L'ordre est celui de l'affichage.

export const DIFFICULTES = [
  { id: 'facile', nom: 'Facile' },
  { id: 'moyenne', nom: 'Moyenne' },
  { id: 'difficile', nom: 'Difficile' },
]

export const DUREES_FILTRE = [15, 30, 45, 60, 120]

export const RAYONS = [
  { id: 'fruits-legumes', nom: 'Fruits et légumes' },
  { id: 'boucherie', nom: 'Boucherie et volaille' },
  { id: 'poissonnerie', nom: 'Poissonnerie' },
  { id: 'cremerie', nom: 'Crèmerie et œufs' },
  { id: 'epicerie', nom: 'Épicerie' },
  { id: 'conserves', nom: 'Conserves' },
  { id: 'epices', nom: 'Épices et condiments' },
  { id: 'boulangerie', nom: 'Boulangerie' },
  { id: 'surgeles', nom: 'Surgelés' },
  { id: 'boissons', nom: 'Boissons' },
  { id: 'divers', nom: 'Divers' },
]

// Les 14 allergènes de l'annexe II du règlement (UE) n° 1169/2011.
export const ALLERGENES = [
  { id: 'gluten', nom: 'Gluten' },
  { id: 'crustaces', nom: 'Crustacés' },
  { id: 'oeufs', nom: 'Œufs' },
  { id: 'poissons', nom: 'Poissons' },
  { id: 'arachides', nom: 'Arachides' },
  { id: 'soja', nom: 'Soja' },
  { id: 'lait', nom: 'Lait' },
  { id: 'fruits-a-coque', nom: 'Fruits à coque' },
  { id: 'celeri', nom: 'Céleri' },
  { id: 'moutarde', nom: 'Moutarde' },
  { id: 'sesame', nom: 'Sésame' },
  { id: 'sulfites', nom: 'Sulfites' },
  { id: 'lupin', nom: 'Lupin' },
  { id: 'mollusques', nom: 'Mollusques' },
]

// Régimes déclarés par chaque recette.
export const REGIMES = [
  { id: 'vegetarien', nom: 'Végétarien' },
  { id: 'sansGluten', nom: 'Sans gluten' },
  { id: 'sansLactose', nom: 'Sans lactose' },
]

/**
 * famille + facteur : unités qui s'additionnent entre elles.
 * pas : plus petite fraction réaliste, pour ce qui ne se pèse pas.
 */
export const UNITES = {
  g: { nom: 'g', famille: 'masse', facteur: 1 },
  kg: { nom: 'kg', famille: 'masse', facteur: 1000 },
  ml: { nom: 'ml', famille: 'volume', facteur: 1 },
  cl: { nom: 'cl', famille: 'volume', facteur: 10 },
  l: { nom: 'l', famille: 'volume', facteur: 1000 },
  cac: { nom: 'c. à café', famille: 'cuillere', facteur: 1, pas: 0.25 },
  cas: { nom: 'c. à soupe', famille: 'cuillere', facteur: 3, pas: 0.5 },
  pincee: { nom: 'pincée', pluriel: 'pincées', pas: 1 },
  piece: { nom: '', pas: 0.5 },
  gousse: { nom: 'gousse', pluriel: 'gousses', pas: 1 },
  tranche: { nom: 'tranche', pluriel: 'tranches', pas: 1 },
  feuille: { nom: 'feuille', pluriel: 'feuilles', pas: 1 },
  branche: { nom: 'branche', pluriel: 'branches', pas: 1 },
  brin: { nom: 'brin', pluriel: 'brins', pas: 1 },
  botte: { nom: 'botte', pluriel: 'bottes', pas: 0.5 },
  boite: { nom: 'boîte', pluriel: 'boîtes', pas: 0.5 },
}

/** Nom unique dans les courses pour un même achat nommé différemment selon les fiches. */
export const NOMS_COURSES = {
  'Huile d\'olive extra-vierge': 'Huile d\'olive',
  'Huile neutre ou d\'olive': 'Huile d\'olive',
  'Huile de colza ou d\'olive': 'Huile d\'olive',
  'Jaune d\'œuf': 'Œufs',
  'Jaunes d\'œufs': 'Œufs',
  'Œuf entier': 'Œufs',
  'Gruyère ou emmental râpé': 'Emmental râpé',
  Farine: 'Farine T55',
  Lardons: 'Lardons fumés',
  Tomates: 'Tomates mûres',
  Lait: 'Lait entier',
  'Persil plat ou ciboulette': 'Ciboulette ou persil',
  'Pâte de curry jaune ou rouge': 'Pâte de curry sans poisson ni crevettes',
  'Eau ou bouillon de légumes': 'Bouillon de légumes (ou eau)',
  'Bouillon de légumes': 'Bouillon de légumes (ou eau)',
  'Eau ou bouillon de légumes peu salé': 'Bouillon de légumes (ou eau)',
  Bouillon: 'Bouillon de légumes (ou eau)',
  Oignon: 'Oignon jaune',
  Poireaux: 'Poireau',
  Œuf: 'Œufs',
  'Crème liquide': 'Crème liquide entière',
  'Fromage râpé': 'Emmental râpé',
  Huile: 'Huile neutre',
  Moutarde: 'Moutarde de Dijon',
  'Vinaigre de vin': 'Vinaigre de vin rouge ou de cidre',
}
