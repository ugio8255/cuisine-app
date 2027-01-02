// Pour chaque recette au menu : données complètes, quantités, durées et courses attendues.
import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { composerListe } from '../src/lib/courses.js'
import { fmtPlage, fmtQuantite } from '../src/lib/format.js'
import { avertissements, dureeEtape, fournees, ingredientsEtape, minuteursEtape, recalculer, texteEtape } from '../src/lib/recalcul.js'
import { defauts, tempsPour } from '../src/lib/recettes.js'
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
      if (a.conseils) {
        const conseils = avertissements(r, portions).join(' ')
        if (a.conseils[portions]) assert.match(conseils, a.conseils[portions])
        else assert.equal(conseils, '')
      }
      const durees = r.etapes.map((s) => dureeEtape(s, { portions, reference: r.portions }).duree).filter(Boolean)
      assert.deepEqual(durees.map(fmtPlage), a.temps)
      const chronos = r.etapes.map((s) => minuteursEtape(s, { portions, reference: r.portions }).length)
      assert.deepEqual(chronos, a.etapes.map(([, c]) => [c ?? []].flat().length))
    }
    // Temps affichés = somme des étapes. Seule exception : les 30 min du poulet hors du réfrigérateur, signalées à part.
    const bornes = (d) => [d ?? 0].flat()
    const somme = (phase) => [0, -1].map((i) => r.etapes.filter((s) => s.phase === phase).reduce((t, s) => t + bornes(s.regleTemps ? s.regleTemps.valeurs.flatMap((v) => v.duree) : s.duree).at(i) * (s.fournee ? fournees(r, r.portions) : 1), 0))
    const affiche = (d) => [bornes(d)[0], bornes(d).at(-1)]
    assert.deepEqual(somme('cuisson'), a.cuisson)
    assert.deepEqual(affiche(r.temps.cuisson), a.cuisson)
    assert.deepEqual(somme('repos').map((x) => x - (r.id === 'poulet-roti' ? 30 : 0)), affiche(r.temps.repos))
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

const article = (selection, nom) => composerListe(selection, RECETTES).flatMap((x) => x.articles).filter((a) => a.nom.startsWith(nom)).map((a) => [a.nom, net(a.quantite), a.facultatif])

test('courses : bouillon de la soupe facultatif et recalculé, additionné à celui du riz', () => {
  for (const [portions, q] of [[2, '810 ml'], [4, '1,25 l'], [8, '2,5 l']]) {
    assert.deepEqual(article([{ id: 'soupe-pois-casses', portions }], 'Bouillon'), [['Bouillon de légumes (ou eau)', q, true]])
  }
  assert.deepEqual(article([{ id: 'soupe-pois-casses', portions: 4 }, { id: 'riz-pilaf', portions: 4 }], 'Bouillon'), [['Bouillon de légumes (ou eau)', '1,63 l', false]])
})
test('courses combinées : une seule ligne d’huile, total juste', () => {
  const toutes = (portions) => RECETTES.map(({ id }) => ({ id, portions }))
  // Olive : 60 + 45 + 30 + 60 + 45 + 15 + 75 + 15 + 30 + 30 + 30 + 75 + 30, puis le double, et 2 c. à soupe (lentilles). Neutre : 30 + 30 + 20 + 30 + 15 + 250, puis le double, et 6 c. à soupe (poireaux).
  assert.deepEqual(article(toutes(4), 'Huile'), [["Huile d'olive", '540 ml + 2 c. à soupe + un filet pour servir', false], ['Huile neutre', '375 ml + 6 c. à soupe', false]])
  assert.deepEqual(article(toutes(8), 'Huile'), [["Huile d'olive", '1,08 l + 4 c. à soupe + un filet pour servir', false], ['Huile neutre', '750 ml + 12 c. à soupe', false]])
})
test('courses combinées : œufs, farine, lait, citron et poireau sur une seule ligne', () => {
  const toutes = RECETTES.map(({ id }) => ({ id, portions: 4 }))
  // Œufs : 12 + 2 (gâteau) + 1 (blanquette) + 6 + 3 + 3 + 5 (carbonara) + 4 + 1 + 1 (poireaux). Farine : 105 + 40 + 20 + 50 + 20 + 250 + 15 + 40 + 40. Lait : 300 + 200 + 600 + 100 + 500 + 200 + 500 + 500. Poireau : 250 + 600 g, et 8 + 3 pièces.
  assert.deepEqual(article(toutes, 'Œufs'), [['Œufs', '38', false]])
  assert.deepEqual(article(toutes, 'Farine'), [['Farine T55', '580 g + un peu pour le moule', false]])
  assert.deepEqual(article(toutes, 'Lait e'), [['Lait entier', '2,9 l', false]])
  assert.deepEqual(article(toutes, 'Citron'), [['Citron', '2 ½', false]])
  assert.deepEqual(article(toutes, 'Poireau'), [['Poireau', '850 g + 11', false]])
  assert.deepEqual(article(toutes, 'Eau'), [])
})
test('fournées : cuisson et total comptent chaque fournée', () => {
  const pour = (id, portions) => { const t = tempsPour(RECETTES.find((r) => r.id === id), portions); return [t.cuisson, t.total] }
  assert.deepEqual(pour('croque-monsieur', 4), [[15, 17], [32, 34]])
  assert.deepEqual(pour('croque-monsieur', 5), [[25, 29], [42, 46]]) // 2 fournées dès 5
  assert.deepEqual(pour('croque-monsieur', 12), [[35, 41], [52, 58]])
  assert.deepEqual(pour('saumon-four', 8), [[24, 32], [51, 59]])
  assert.deepEqual(pour('omelette-nature-baveuse', 1), [[1.5, 2], [6.5, 7]])
  assert.deepEqual(pour('omelette-nature-baveuse', 4), [[6, 8], [11, 13]])
  assert.deepEqual(pour('crepes-sucrees', 1), [[6, 6], [46, 46]])
  assert.deepEqual(pour('soupe-legumes', 8), [[39, 39], [54, 54]]) // une seule casserole : inchangé
})
test('quantités confirmées : courgettes de la soupe, vinaigre de la salade', () => {
  const q = (id, i) => { const x = RECETTES.find((r) => r.id === id).ingredients.find((y) => y.id === i); return [x.quantite, x.unite] }
  assert.deepEqual(q('soupe-legumes', 'courgettes'), [200, 'g'])
  assert.deepEqual(q('salade-lentilles', 'vinaigre'), [30, 'ml'])
})
test('pâtes : la réserve affichée est celle de l’étape 4, une partie va dans la sauce', () => {
  const r = RECETTES.find((x) => x.id === 'pates-tomate-basilic')
  for (const [portions, reserve, sauce] of [[2, '130 à 160 ml', '30 à 78 ml'], [4, '250 ml', '60 à 120 ml'], [8, '430 à 500 ml', '100 à 240 ml']]) {
    const lire = (n) => net(fmtQuantite(ingredientsEtape(r, n, portions).find((x) => x.ing.id === 'eau-reservee').calcul.quantite))
    assert.equal(net(fmtQuantite(recalculer(r.ingredients.find((i) => i.id === 'eau-reservee'), portions, 4).quantite)), reserve)
    assert.deepEqual([lire(3), lire(4)], [reserve, sauce])
    assert.ok(net(texteEtape(r, 4, portions)).includes(`en ajoutant ${sauce} de l'eau réservée`))
  }
})
test('une étape ne renvoie jamais à elle-même, et son texte suit les portions', () => {
  for (const r of RECETTES) r.etapes.forEach((_, n) => {
    for (const { ing } of ingredientsEtape(r, n, r.portions)) assert.ok(!ing.preparation?.includes(`étape ${n + 1}`), `${r.id}, étape ${n + 1}`)
    assert.doesNotMatch(texteEtape(r, n, r.portions), /[{}]|undefined/)
  })
  const pates = RECETTES.find((r) => r.id === 'pates-tomate-basilic')
  assert.match(net(texteEtape(pates, 3, 4)), /Réserver 250 ml d'eau de cuisson avant d'égoutter/)
  assert.match(net(texteEtape(pates, 3, 8)), /Réserver 430 à 500 ml d'eau/)
})
