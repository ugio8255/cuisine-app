import test from 'node:test'
import assert from 'node:assert/strict'
import { depart, exporter, fusionner, lireFichier, reparer } from '../src/lib/etat.js'
import { lancer, restant, suspendre, termine } from '../src/lib/minuteurs.js'

const rempli = () => ({ ...depart(), favoris: ['a', 'b'], courses: { recettes: [{ id: 'a', portions: 6 }], coches: { x: '1 kg' } }, portions: { a: 6 }, temps: { 'a|1': 1 } })

test('exportation puis importation : tout revient', () => {
  const { etat, favorisAjoutes, recettesAjoutees } = fusionner(depart(), lireFichier(exporter(rempli())))
  assert.deepEqual(etat, rempli())
  assert.deepEqual([favorisAjoutes, recettesAjoutees], [2, 1])
})
test('importation : ne remplace rien de ce qui est déjà réglé', () => {
  const ici = { ...depart(), favoris: ['b', 'c'], courses: { recettes: [{ id: 'a', portions: 2 }], coches: { x: '2 kg' } }, portions: { a: 2 } }
  const { etat } = fusionner(ici, lireFichier(exporter(rempli())))
  assert.deepEqual(etat.favoris, ['b', 'c', 'a'])
  assert.deepEqual(etat.courses, ici.courses)
  assert.equal(etat.portions.a, 2)
})
test('importation : fichier étranger ou illisible refusé', () => {
  assert.throws(() => lireFichier('pas du json'), /pas lisible/)
  assert.throws(() => lireFichier('null'), /pas une exportation/)
  assert.throws(() => lireFichier('{"format":"autre","version":1}'), /pas une exportation/)
})
test('données abîmées : le lisible est gardé', () => {
  assert.deepEqual(reparer(null), depart())
  const e = reparer({ favoris: ['a', 3, 'a'], courses: { recettes: [{ id: 'a', portions: 4 }, { id: 'b', portions: 'x' }, null] }, portions: { a: 1e9, b: 2 }, cuisine: { a: null }, minuteurs: { k: { nom: 'x' } }, filtres: { sans: ['lait', 'inconnu'] } })
  assert.deepEqual(e.favoris, ['a'])
  assert.deepEqual(e.courses.recettes, [{ id: 'a', portions: 4 }])
  assert.deepEqual(e.portions, { b: 2 })
  assert.deepEqual(e.minuteurs, {})
  assert.deepEqual(e.filtres.sans, ['lait'])
})
test('minuteur : départ, pause, reprise et fin', () => {
  const m = lancer({ nom: 'x', duree: 60 }, 0)
  assert.equal(restant(m, 20000), 40)
  const p = suspendre(m, 20000)
  assert.equal(restant(p, 999999), 40)
  const r = lancer(p, 100000)
  assert.equal(termine(r, 139000), false)
  assert.equal(termine(r, 140000), true)
  assert.equal(restant(r, 500000), 0)
})
