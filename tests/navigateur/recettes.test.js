import test, { describe } from 'node:test'
import assert from 'node:assert/strict'
import { ATTENDUS } from '../attendus.js'
import { MOBILE, ouvrirNavigateur, servir, verifierEnsemble, verifierRecette } from '../outils.js'

describe('recettes', { concurrency: 3 }, () => {
  for (const [i, attendu] of ATTENDUS.entries()) {
    test(`${attendu.nom} : recherche, portions, étapes, minuteurs et courses`, async (t) => {
      const [navigateur, site] = await Promise.all([ouvrirNavigateur(), servir('dist', 4393 + i)])
      t.after(async () => { await navigateur.close(); await site.fermer() })
      const page = await (await navigateur.newContext(MOBILE)).newPage()
      page.setDefaultTimeout(10000)
      const erreurs = []
      page.on('pageerror', (e) => erreurs.push(e.message))
      await verifierRecette(page, site.url, attendu)
      await page.setViewportSize({ width: 320, height: 700 })
      for (const ecran of ['recette', 'cuisine']) {
        await page.goto(`${site.url}#/${ecran}/${attendu.id}`)
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, ecran)
      }
      assert.deepEqual(erreurs, [])
    })
  }
  test('recommencer une recette, courses combinées', async (t) => {
    const [navigateur, site] = await Promise.all([ouvrirNavigateur(), servir('dist', 4420)])
    t.after(async () => { await navigateur.close(); await site.fermer() })
    const page = await (await navigateur.newContext(MOBILE)).newPage()
    page.setDefaultTimeout(10000)
    await verifierEnsemble(page, site.url)
  })
})
