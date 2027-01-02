// Saisons : valeurs écrites à la main, filtre avec un mois forcé.
import test from 'node:test'
import assert from 'node:assert/strict'
import { FRAIS, MOIS_FIXES, MOIS_PRODUITS } from '../src/donnees/saisons.js'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { SOURCES } from '../src/donnees/sources.js'
import { MENU } from '../src/menu.js'
import { depart, reparer } from '../src/lib/etat.js'
import { filtrer } from '../src/lib/recettes.js'
import { ecrireMois, moisDe, saisonDe, touteLAnnee } from '../src/lib/saisons.js'
import { SAISONS } from './attendus.js'

const ids = (mois, f = {}) => filtrer(MENU, { saison: true, mois, ...f }).filter((r) => !touteLAnnee(r)).map((r) => r.id)

test('chaque recette a une saison déclarée, avec des ingrédients frais qu\'elle utilise', () => {
  assert.deepEqual(Object.keys(FRAIS), RECETTES.map((r) => r.id))
  for (const r of MENU) {
    for (const p of FRAIS[r.id]) assert.ok(MOIS_PRODUITS[p] && r.ingredients.some((i) => i.id === p && i.rayon === 'fruits-legumes' && !i.facultatif), `${r.id} : ${p}`)
    assert.ok(saisonDe(r).length, r.id)
  }
})

test('légumes à 150 g au moins : tous comptés, sauf oignon et patate douce, signalés', () => {
  for (const r of MENU) {
    const gros = r.ingredients.filter((i) => i.rayon === 'fruits-legumes' && i.unite === 'g' && i.quantite >= 150 && !['oignon', 'patate-douce'].includes(i.id))
    for (const i of gros) assert.ok(FRAIS[r.id].includes(i.id), `${r.id} : ${i.id}`)
  }
})

test('saison de chaque recette', () => {
  for (const r of MENU) assert.equal(ecrireMois(saisonDe(r)), SAISONS[r.id] ?? 'Toute l\'année', r.id)
  assert.equal(MENU.filter((r) => !touteLAnnee(r)).length, Object.keys(SAISONS).length)
})

test('mois de la mission : gardés seulement s\'ils diffèrent du calendrier', () => {
  assert.deepEqual(Object.keys(MOIS_FIXES), ['soupe-butternut', 'gratin-chou-fleur', 'endives-jambon', 'veloute-celeri-rave', 'pot-au-feu'])
  for (const [id, mois] of Object.entries(MOIS_FIXES)) {
    const calcules = mois.filter((m) => FRAIS[id].every((p) => MOIS_PRODUITS[p].includes(m)))
    assert.ok(calcules.length < mois.length, id)
  }
})

test('filtre : les douze mois forcés', () => {
  const attendus = { 1: 12, 2: 12, 3: 11, 4: 6, 5: 1, 6: 5, 7: 6, 8: 6, 9: 17, 10: 15, 11: 13, 12: 13 }
  const annee = MENU.filter(touteLAnnee).length
  for (const [mois, n] of Object.entries(attendus)) {
    assert.equal(ids(Number(mois)).length, n, `mois ${mois}`)
    assert.equal(filtrer(MENU, { saison: true, mois: Number(mois) }).length, annee + n)
  }
  assert.deepEqual(ids(4), ['soupe-oignon', 'gratin-chou-fleur', 'poireaux-vinaigrette', 'endives-jambon', 'veloute-celeri-rave', 'cabillaud-poireaux'])
  assert.deepEqual(ids(5), ['saumon-four'])
  assert.equal(filtrer(MENU, { mois: 1 }).length, MENU.length) // sans le filtre, le mois ne change rien
})

test('filtre combiné avec la recherche et une catégorie', () => {
  assert.deepEqual(ids(1, { recherche: 'aubergines' }), [])
  assert.deepEqual(ids(7, { recherche: 'aubergines' }), ['ratatouille'])
  assert.deepEqual(ids(1, { categorie: 'soupes' }), ['soupe-pois-casses', 'soupe-oignon', 'soupe-butternut', 'veloute-celeri-rave', 'soupe-lentilles-carottes'])
  assert.deepEqual(ids(10, { categorie: 'soupes', recherche: 'carottes' }), ['soupe-pois-casses', 'soupe-legumes', 'soupe-lentilles-carottes'])
})

test('écriture des mois et mois du téléphone', () => {
  assert.equal(ecrireMois([1, 2, 11, 12]), 'novembre à février')
  assert.equal(ecrireMois([1, 12]), 'décembre et janvier')
  assert.equal(ecrireMois([5, 9]), 'mai, septembre')
  assert.equal(moisDe(new Date(2027, 0, 31, 23, 59)), 1)
  assert.equal(moisDe(new Date(2027, 1, 1)), 2)
})

test('filtre gardé sur l\'appareil, éteint par défaut ; sources officielles', () => {
  assert.equal(depart().filtres.saison, false)
  assert.equal(reparer({ filtres: { saison: true } }).filtres.saison, true)
  assert.equal(reparer({ filtres: { saison: 'oui' } }).filtres.saison, false)
  const officielles = SOURCES.filter((s) => /^https:\/\/(impactco2\.fr|([\w-]+\.)*agriculture\.gouv\.fr)\//.test(s.url) && /saison|aneth|basilic|toute l'année/.test(s.usage))
  assert.equal(officielles.length, 5)
})
