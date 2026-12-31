import test from 'node:test'
import assert from 'node:assert/strict'
import { avertissements, dureeEtape, dureeMinuteur, recalculer } from '../src/lib/recalcul.js'
import { fmtDuree, fmtPlage, fmtQuantite } from '../src/lib/format.js'
import { ALPHA } from './fixtures/recettes.js'

const calc = (quantite, unite, regle, portions, ref = 4) => recalculer({ quantite, unite, regle }, portions, ref)
const q = (...a) => { const { min, max } = calc(...a).quantite; return min === max ? min : [min, max] }

test('ingrédients principaux : proportionnels', () => {
  assert.equal(q(300, 'g', undefined, 6), 450)
  assert.equal(q(300, 'g', undefined, 2), 150)
  assert.equal(q(1.2, 'kg', undefined, 6), 1.8)
  assert.equal(q(25, 'cl', undefined, 8), 50)
  assert.deepEqual(q([100, 200], 'g', undefined, 8), [200, 400])
})
test('portions de référence : quantités exactes, quelle que soit la règle', () => {
  for (const type of ['proportionnel', 'prudent', 'agent', 'liquide', 'entier', 'fixe']) assert.equal(q(7.3, 'g', { type }, 4), 7.3)
})
test('la recette de référence n’est pas modifiée', () => {
  const avant = JSON.stringify(ALPHA)
  ALPHA.ingredients.forEach((i) => recalculer(i, 10, ALPHA.portions))
  assert.equal(JSON.stringify(ALPHA), avant)
})
test('sel et épices : hausse réduite, baisse proportionnelle, arrondi lisible', () => {
  assert.equal(q(10, 'g', { type: 'prudent' }, 8), 18) // 17,5 et non 20
  assert.equal(q(10, 'g', { type: 'prudent', part: 0.5 }, 8), 15)
  assert.equal(q(10, 'g', { type: 'prudent' }, 2), 5)
  assert.equal(q(1, 'cac', { type: 'prudent' }, 8), 1.75)
})
test('« goûter et ajuster » seulement si la recette le prévoit', () => {
  assert.ok(calc(10, 'g', { type: 'prudent', gouter: true }, 8).notes.includes('goûter et ajuster'))
  assert.ok(calc(null, null, { type: 'prudent', gouter: true }, 8).notes.includes('goûter et ajuster'))
  assert.ok(!calc(10, 'g', { type: 'prudent' }, 8).notes.includes('goûter et ajuster'))
})
test('agents puissants : proportionnels et signalés', () => {
  const r = calc(5, 'g', { type: 'agent' }, 6)
  assert.equal(r.quantite.min, 7.5)
  assert.match(r.notes.join(), /précision/)
})
test('liquides : fourchette ou règle de la recette, jamais multiplication aveugle', () => {
  assert.deepEqual(q(1000, 'ml', { type: 'liquide' }, 8), [1700, 2000])
  assert.deepEqual(q(1000, 'ml', { type: 'liquide' }, 2), [500, 650])
  assert.deepEqual(q(1000, 'ml', { type: 'liquide', parts: [0.5, 0.8] }, 8), [1500, 1800])
  assert.equal(q(1000, 'ml', { type: 'liquide', fixe: 200 }, 8), 1800)
})
test('œufs et pièces : arrondi réaliste et signalé', () => {
  const r = calc(3, 'piece', { type: 'entier' }, 6) // 4,5
  assert.equal(r.quantite.min, 5)
  assert.match(r.notes.join(), /arrondi, calcul exact : 4,5/)
  assert.equal(q(1, 'piece', { type: 'entier' }, 1), 1) // jamais zéro
  assert.deepEqual(calc(2, 'piece', { type: 'entier' }, 8).notes, []) // rien à signaler
  assert.equal(q(1, 'piece', undefined, 6), 1.5)
  assert.equal(q(2, 'gousse', undefined, 5), 3) // 2,5 : pas de demi-gousse
})
test('quantité fixe', () => assert.equal(q(2, 'feuille', { type: 'fixe' }, 12), 2))

test('temps de cuisson : jamais multiplié par les portions, signalé à surveiller', () => {
  const s = ALPHA.etapes[1]
  for (const portions of [1, 2, 8, 40]) {
    const d = dureeEtape(s, { portions, reference: 4 })
    assert.deepEqual(d.duree, [20, 25])
    assert.equal(d.surveiller, true)
    assert.equal(dureeMinuteur(s, { portions, reference: 4 }), 20)
  }
  assert.equal(dureeEtape(s, { portions: 4, reference: 4 }).surveiller, false)
})
test('temps de cuisson : ajusté seulement par la table de la recette', () => {
  const s = ALPHA.etapes[2]
  assert.equal(dureeEtape(s, { portions: 8, reference: 4 }).duree, 5)
  assert.equal(dureeEtape(s, { portions: 4, reference: 4, choix: 1 }).duree, 9)
  assert.equal(dureeEtape(s, { portions: 4, reference: 4, choix: 7 }).duree, 5) // choix périmé
  assert.equal(dureeMinuteur(s, { portions: 4, reference: 4, choix: 1 }), 9)
})
test('récipient : avertit au-delà des limites données, et seulement si elles existent', () => {
  assert.deepEqual(avertissements(ALPHA, 4), [])
  const a = avertissements(ALPHA, 9)
  assert.match(a[0], /plus grand au-delà de 6/)
  assert.match(a[1], /cuire en 3 fois/)
  assert.deepEqual(avertissements({}, 40), [])
})
test('affichage des quantités et des durées', () => {
  const f = (min, unite, max = min) => fmtQuantite({ min, max, unite }).replace(/[\u00a0\u202f]/g, ' ')
  assert.equal(f(1500, 'g'), '1,5 kg')
  assert.equal(f(1.5, 'cac'), '1 ½ c. à café')
  assert.equal(f(1700, 'ml', 2000), '1,7 à 2 l')
  assert.equal(f(2, 'gousse'), '2 gousses')
  assert.equal(f(5, 'piece'), '5')
  assert.equal(fmtDuree(65), '1 h 05')
  assert.equal(fmtDuree(1 / 3), '20 s')
  assert.equal(fmtDuree(1.5), '1 min 30')
  assert.equal(fmtPlage([20, 25]), '20 min à 25 min')
})
