// Pour chaque recette au menu : données complètes, quantités, durées et courses attendues.
import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { composerListe } from '../src/lib/courses.js'
import { fmtPlage, fmtQuantite } from '../src/lib/format.js'
import { dureeEtape, ingredientsEtape, minuteursEtape, recalculer } from '../src/lib/recalcul.js'
import { defauts } from '../src/lib/recettes.js'
import { ATTENDUS } from './attendus.js'

const net = (t) => t.replace(/[\s\u00a0\u202f]+/g, ' ')

for (const r of RECETTES) {
  test(`${r.id} : données, portions, durées, minuteurs et courses`, () => {
    const a = ATTENDUS.find((x) => x.id === r.id)
    assert.ok(a, 'valeurs attendues absentes')
    assert.deepEqual(defauts(r), [])
    assert.equal(r.portions, a.reference ?? 4)
    for (const [rang, portions] of [2, 4, 8].entries()) {
      const lu = r.ingredients.map((i) => { const { quantite } = recalculer(i, portions, r.portions); return quantite ? net(fmtQuantite(quantite)) : i.mesure })
      assert.deepEqual(lu, Object.values(a.quantites).map((q) => q[rang]), `${portions} personnes`)
      const durees = r.etapes.map((s) => dureeEtape(s, { portions, reference: r.portions }).duree).filter(Boolean)
      assert.deepEqual(durees.map(fmtPlage), a.temps)
      const chronos = r.etapes.map((s) => minuteursEtape(s, { portions, reference: r.portions }).length)
      assert.deepEqual(chronos, a.etapes.map(([, c]) => [c ?? []].flat().length))
    }
    // Chaque durée donnée a son minuteur.
    for (const s of r.etapes) assert.ok(!s.duree || s.minuteur || s.minuteurs, s.titre)
    // Un ingrédient réparti entre étapes ne tombe jamais à zéro.
    for (let portions = 1; portions <= 50; portions++) r.etapes.forEach((_, n) => {
      for (const { ing, calcul } of ingredientsEtape(r, n, portions)) assert.ok(!calcul.quantite || calcul.quantite.min > 0, `${ing.nom}, ${portions}`)
    })
    const articles = composerListe([{ id: r.id, portions: r.portions }], RECETTES).flatMap((x) => x.articles)
    assert.deepEqual(articles.map((x) => net(`${x.nom}${x.facultatif ? ' facultatif' : ''} ${x.quantite}`)), a.courses)
    assert.equal(new Set(articles.map((x) => x.cle)).size, articles.length)
    assert.ok(!articles.some((x) => /^eau\b/i.test(x.nom)))
  })
}
