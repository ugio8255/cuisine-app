import test from 'node:test'
import assert from 'node:assert/strict'
import { MENU } from '../src/menu.js'
import r from '../src/donnees/recettes/haricots-blancs-tomate.js'
import { composerListe } from '../src/lib/courses.js'
import { dureeEtape, dureeMinuteur, ingredientsEtape, recalculer } from '../src/lib/recalcul.js'
import { defauts, filtrer, plageTotale } from '../src/lib/recettes.js'

const calc = (id, portions) => recalculer(r.ingredients.find((i) => i.id === id), portions, r.portions).quantite

test('haricots : au menu, dans sa catégorie, trois sources', () => {
  assert.deepEqual(filtrer(MENU, { categorie: 'legumes-secs', recherche: 'haricots tomate' }).map((x) => x.id), ['haricots-blancs-tomate'])
  assert.deepEqual(r.categories, ['legumes-secs'])
  assert.equal(r.sources.length, 3)
  assert.deepEqual(plageTotale(r), [845, 885])
})
test('haricots : eaux en fourchette, jamais multipliées', () => {
  assert.deepEqual([calc('eau-trempage', 8), calc('eau-cuisson', 8)].map((q) => [q.min, q.max]), [[2.55, 3], [3.4, 4]])
  assert.deepEqual([calc('eau-trempage', 2), calc('eau-cuisson', 2)].map((q) => [q.min, q.max]), [[0.75, 0.98], [1, 1.3]])
})
test('haricots : aucune durée ni minuteur ne dépend des portions', () => {
  for (const s of r.etapes) for (const portions of [2, 8]) {
    assert.deepEqual(dureeEtape(s, { portions, reference: 4 }).duree, s.duree ?? null)
    assert.equal(dureeMinuteur(s, { portions, reference: 4 }), s.minuteur ? [s.duree].flat()[0] : null)
  }
})
test('ingrédient réparti : les étapes totalisent la quantité de la fiche', () => {
  for (const id of ['ail', 'sauge']) for (let portions = 1; portions <= 50; portions++) {
    const parts = r.etapes.flatMap((_, n) => ingredientsEtape(r, n, portions)).filter((x) => x.ing.id === id).map((x) => x.calcul.quantite.max)
    assert.equal(parts.reduce((a, b) => a + b), calc(id, portions).max, `${id} pour ${portions}`)
    assert.ok(parts.every((p) => p > 0), `${id} pour ${portions}`)
  }
})
test('contrôle : une étape ne peut pas utiliser plus que le total', () => {
  const etapes = [{ ...r.etapes[0], ingredients: [{ id: 'ail', quantite: 9 }] }]
  assert.match(defauts({ ...r, etapes }).join(), /plus que le total/)
})
test('courses : sans les eaux', () => {
  const noms = composerListe([{ id: r.id, portions: 8 }], MENU).flatMap((x) => x.articles).map((a) => a.nom)
  assert.equal(noms.length, 7)
  assert.ok(!noms.some((n) => n.startsWith('Eau')))
})
test('courses : une seule ligne d’huile, quantité recalculée, filet pour servir', () => {
  for (const [portions, ml] of [[2, 30], [4, 60], [8, 120]]) {
    const huiles = composerListe([{ id: r.id, portions }], MENU).flatMap((x) => x.articles).filter((a) => a.nom.startsWith('Huile'))
    assert.deepEqual(huiles.map((a) => a.quantite), [`${ml} ml + un filet pour servir`])
  }
})
