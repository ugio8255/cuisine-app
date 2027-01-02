import test from 'node:test'
import assert from 'node:assert/strict'
import { CATEGORIES } from '../src/donnees/categories.js'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { ALLERGENES } from '../src/donnees/referentiels.js'
import { MENU } from '../src/menu.js'
import { composerMenu, defauts, filtrer } from '../src/lib/recettes.js'
import { CATEGORIES as ESSAI } from './fixtures/categories.js'
import * as F from './fixtures/recettes.js'

const menu = composerMenu(F.RECETTES, ESSAI)
const ids = (options) => filtrer(menu, options).map((r) => r.id)

test('catégories initiales, sans doublon', () => {
  assert.deepEqual(CATEGORIES.map((c) => c.nom), ['Pâtes et riz', 'Viandes', 'Volailles', 'Poissons', 'Légumes',
    'Légumineuses et légumes secs', 'Céréales', 'Soupes', 'Œufs', 'Plats mijotés', 'Plats rapides', 'Entrées et salades',
    'Gratins et tartes salées', 'Currys et plats au wok', 'Desserts', 'Bases et sauces'])
  assert.equal(new Set(CATEGORIES.map((c) => c.id)).size, CATEGORIES.length)
  assert.equal(ALLERGENES.length, 14)
})
test('menu réel : exactement les recettes prévues', () => {
  assert.deepEqual(MENU.map((r) => r.id), ['haricots-blancs-tomate', 'pois-chiches-tomate-epices',
    'soupe-pois-casses', 'ratatouille', 'pates-tomate-basilic', 'omelette-nature-baveuse', 'riz-pilaf',
    'soupe-legumes', 'poulet-roti', 'gratin-dauphinois', 'salade-lentilles', 'curry-legumes-coco', 'gateau-yaourt',
    'chili-con-carne', 'blanquette-veau', 'saumon-four', 'croque-monsieur', 'sauce-tomate', 'mousse-chocolat',
    'lasagnes-bolognaise', 'risotto-champignons', 'quiche-lorraine', 'boeuf-bourguignon', 'taboule-semoule', 'crepes-sucrees',
    'spaghetti-carbonara', 'poulet-basquaise', 'soupe-oignon', 'puree-pommes-de-terre', 'tiramisu', 'mayonnaise',
    'soupe-butternut', 'gratin-chou-fleur', 'poireaux-vinaigrette', 'endives-jambon', 'veloute-celeri-rave', 'pot-au-feu', 'soupe-lentilles-carottes', 'cabillaud-poireaux'])
  assert.equal(MENU.length, 39)
})
test('recettes réelles : complètes, sourcées, identifiants uniques', () => {
  for (const r of RECETTES) assert.deepEqual(defauts(r), [], r.id)
  assert.equal(new Set(RECETTES.map((r) => r.id)).size, RECETTES.length)
  assert.ok(MENU.every((r) => r.sources.length && r.statut === 'validee'))
})
test('menu : ni recette sans source, ni recette non validée', () => {
  assert.deepEqual(menu.map((r) => r.id), ['essai-alpha', 'essai-beta'])
  assert.deepEqual(defauts(F.SANS_SOURCE), ['source absente ou incomplète'])
  for (const s of [{ titre: 'Sans adresse' }, { titre: '', url: 'https://example.org' }, { titre: 'x', url: 'javascript:x' }]) {
    assert.equal(composerMenu([{ ...F.ALPHA, sources: [s] }]).length, 0)
  }
})
test('contrôle : défauts repérés', () => {
  const avec = (v) => defauts({ ...F.ALPHA, ...v }).join()
  assert.equal(avec({}), '')
  assert.match(avec({ categories: ['inconnue'] }), /catégorie/)
  assert.match(avec({ ingredients: F.ALPHA.ingredients.map(({ allergenes, ...i }) => i) }), /allergènes non renseignés/)
  assert.match(avec({ ingredients: F.ALPHA.ingredients.map((i) => ({ ...i, allergenes: ['gluten'] })) }), /sans gluten/)
  assert.match(avec({ etapes: [{ ...F.ALPHA.etapes[0], ingredients: ['absent'] }] }), /ingrédient inconnu/)
  assert.match(avec({ legumesSecs: { variete: 'x' } }), /légumes secs/)
  assert.ok(defauts({}).length > 5) // vide : des défauts, pas de plantage
})
test('recherche par plat et par ingrédient, sans accents ni casse', () => {
  assert.deepEqual(ids({ recherche: 'BETA' }), ['essai-beta'])
  assert.deepEqual(ids({ recherche: 'liquide' }), ['essai-alpha'])
  assert.deepEqual(ids({ recherche: 'oeuvre' }), ['essai-beta'])
  assert.deepEqual(ids({ recherche: 'essai sel' }), ['essai-alpha'])
  assert.deepEqual(ids({ recherche: 'absent' }), [])
  assert.equal(ids({ recherche: '  ' }).length, 2)
})
test('filtres : catégorie, temps, difficulté, régimes, favoris', () => {
  assert.deepEqual(ids({ categorie: 'soupes' }), ['essai-alpha'])
  assert.deepEqual(ids({ temps: 30 }), ['essai-alpha'])
  assert.deepEqual(ids({ temps: 15 }), [])
  assert.deepEqual(ids({ difficulte: 'difficile' }), ['essai-beta'])
  for (const r of ['vegetarien', 'sansGluten', 'sansLactose']) assert.deepEqual(ids({ regimes: [r] }), ['essai-alpha'])
  assert.deepEqual(ids({ favoris: true, favorisIds: ['essai-beta'] }), ['essai-beta'])
})
test('filtres : allergènes à éviter, cumulés', () => {
  assert.deepEqual(ids({ sans: ['oeufs'] }), ['essai-beta'])
  assert.deepEqual(ids({ sans: ['lait'] }), ['essai-alpha'])
  assert.deepEqual(ids({ sans: ['lait', 'oeufs'] }), [])
})
test('nouvelle catégorie : une ligne de données suffit', () => {
  assert.deepEqual(ids({ categorie: 'categorie-essai' }), ['essai-beta'])
  assert.equal(composerMenu([F.BETA], CATEGORIES).length, 0) // inconnue tant qu'elle n'est pas dans les données
})
test('allergènes possibles : évités par les filtres, incompatibles avec « sans gluten »', () => {
  const ingredients = F.ALPHA.ingredients.map((i) => ({ ...i, allergenesPossibles: ['gluten'] }))
  assert.match(defauts({ ...F.ALPHA, ingredients }).join(), /sans gluten/)
  const r = { ...F.ALPHA, ingredients, regimes: { ...F.ALPHA.regimes, sansGluten: false } }
  assert.equal(filtrer([r], { sans: ['gluten'] }).length, 0)
})
