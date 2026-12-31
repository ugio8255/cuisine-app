// Données génériques des tests : ni vraies recettes, ni vrais ingrédients. Jamais publiées.
const ing = (id, quantite, unite, plus = {}) => ({ id, nom: `Ingrédient ${id}`, quantite, unite, rayon: 'divers', allergenes: [], ...plus })
const base = {
  categories: ['soupes'], etiquettes: [], portions: 4, temps: { preparation: 10, cuisson: 20, repos: 0 }, difficulte: 'facile',
  ustensiles: ['Ustensile essai'], regimes: { vegetarien: true, sansGluten: true, sansLactose: true }, statut: 'validee',
  sources: [{ titre: 'Source essai', url: 'https://example.org/essai' }],
}

export const ALPHA = {
  ...base, id: 'essai-alpha', nom: 'Essai Alpha', etiquettes: ['étiquette essai'],
  ingredients: [
    ing('un', 300, 'g', { rayon: 'epicerie', groupe: 'Groupe A' }),
    ing('sel', 10, 'g', { rayon: 'epices', groupe: 'Groupe A', regle: { type: 'prudent', gouter: true } }),
    ing('liquide', 1000, 'ml', { groupe: 'Groupe B', regle: { type: 'liquide' } }),
    ing('entier', 3, 'piece', { groupe: 'Groupe B', rayon: 'cremerie', allergenes: ['oeufs'], regle: { type: 'entier' } }),
    ing('libre', null, null, { facultatif: true }),
  ],
  etapes: [
    { titre: 'Étape essai une', texte: 'Texte essai une.', phase: 'preparation', ingredients: ['un', 'sel'] },
    { titre: 'Étape essai deux', texte: 'Texte essai deux.', phase: 'cuisson', ingredients: ['liquide'], duree: [20, 25], minuteur: true, temperature: { valeur: 100, lieu: 'Four' }, signe: 'signe essai.' },
    { titre: 'Étape essai trois', texte: 'Texte essai trois.', phase: 'cuisson', ingredients: ['entier'], regleTemps: { critere: 'Épaisseur', reference: 0, valeurs: [{ nom: '1 cm', duree: 5 }, { nom: '2 cm', duree: 9 }] }, minuteur: true },
  ],
  erreurs: ['Erreur essai.'],
  substitutions: [{ ingredient: 'un', par: 'Ingrédient autre', limites: 'Limite essai.', allergenes: ['lait'] }],
  conservation: { refrigerateur: 'Conservation essai.' },
  capacites: [{ nom: 'Récipient essai', type: 'recipient', portionsMax: 6 }, { nom: 'Plaque essai', type: 'fournees', portionsMax: 4 }],
}

export const BETA = {
  ...base, id: 'essai-beta', nom: 'Essai Bêta', categories: ['legumes-secs', 'categorie-essai'], difficulte: 'difficile',
  temps: { preparation: 20, cuisson: 60, repos: 480 }, regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ingredients: [
    ing('un', 1, 'kg', { rayon: 'epicerie' }),
    ing('œuvre', 200, 'g', { rayon: 'boulangerie', allergenes: ['gluten', 'lait'] }),
  ],
  etapes: [{ titre: 'Étape bêta', texte: 'Texte bêta.', phase: 'repos', ingredients: ['un'], duree: 480 }],
  legumesSecs: { variete: 'essai', trempage: 'essai', rincage: 'essai', cuisson: 'essai', sel: 'essai', acides: 'essai', signes: 'essai' },
}

export const SANS_SOURCE = { ...ALPHA, id: 'essai-sans-source', nom: 'Essai Sans source', sources: [] }
export const NON_VALIDEE = { ...ALPHA, id: 'essai-non-validee', nom: 'Essai Non validée', statut: 'a-valider' }

export const RECETTES = [ALPHA, BETA, SANS_SOURCE, NON_VALIDEE]
