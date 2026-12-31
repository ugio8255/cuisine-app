import test from 'node:test'
import assert from 'node:assert/strict'
import { composerListe, estCoche, exporterTexte } from '../src/lib/courses.js'
import { ALPHA, BETA } from './fixtures/recettes.js'

const lire = (selection, recettes = [ALPHA, BETA]) => composerListe(selection, recettes)
const article = (rayons, nom) => rayons.flatMap((r) => r.articles).find((a) => a.nom === nom)
const deux = [{ id: 'essai-alpha', portions: 4 }, { id: 'essai-beta', portions: 4 }]

test('addition des quantités identiques entre recettes et unités', () => {
  assert.equal(article(lire(deux), 'Ingrédient un').quantite, '1,3 kg') // 300 g + 1 kg
  assert.equal(article(lire([{ id: 'essai-alpha', portions: 8 }, deux[1]]), 'Ingrédient un').quantite, '1,6 kg')
})
test('regroupement par rayon, dans l’ordre des données', () => {
  assert.deepEqual(lire(deux).map((r) => r.id), ['cremerie', 'epicerie', 'epices', 'boulangerie', 'divers'])
})
test('unités différentes : gardées côte à côte, cuillères réunies', () => {
  const r = (id, quantite, unite) => ({ id, portions: 1, ingredients: [{ id: 'x', nom: 'X', quantite, unite, rayon: 'divers', allergenes: [] }] })
  const total = (...rs) => article(lire(rs.map((x) => ({ id: x.id, portions: 1 })), rs), 'X').quantite
  assert.equal(total(r('a', 100, 'g'), r('b', 2, 'piece')), '100 g + 2')
  assert.equal(total(r('a', 1, 'cas'), r('b', 3, 'cac')), '2 c. à soupe')
  assert.equal(total(r('a', 25, 'cl'), r('b', 50, 'ml')), '300 ml')
  assert.equal(total(r('a', null), r('b', 5, 'g')), '5 g + selon le goût')
})
test('fourchette : le maximum est prévu', () => {
  assert.equal(article(lire([{ id: 'essai-alpha', portions: 8 }]), 'Ingrédient liquide').quantite, '2 l')
})
test('case cochée annulée si la quantité change, recette disparue ignorée', () => {
  const a = article(lire([deux[0]]), 'Ingrédient un')
  const coches = { [a.cle]: a.quantite }
  assert.ok(estCoche(coches, a))
  assert.ok(!estCoche(coches, article(lire(deux), 'Ingrédient un')))
  assert.deepEqual(lire([{ id: 'disparue', portions: 2 }]), [])
})
test('exportation en texte', () => {
  const rayons = lire([deux[0]])
  const a = article(rayons, 'Ingrédient un')
  const t = exporterTexte(rayons, { [a.cle]: a.quantite })
  assert.match(t, /^Liste de courses\n/)
  assert.match(t, /\nÉpicerie\n\[x\] Ingrédient un : 300 g\n/)
  assert.match(t, /\[ \] Ingrédient libre : selon le goût \(facultatif\)/)
})
