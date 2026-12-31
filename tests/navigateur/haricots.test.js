import test from 'node:test'
import assert from 'node:assert/strict'
import { MOBILE, ouvrirNavigateur, servir, verifierHaricots } from '../outils.js'

test('haricots à la tomate : recherche, portions, étapes, minuteurs et courses', async (t) => {
  const [navigateur, site] = await Promise.all([ouvrirNavigateur(), servir('dist', 4393)])
  t.after(async () => { await navigateur.close(); await site.fermer() })
  const page = await (await navigateur.newContext(MOBILE)).newPage()
  page.setDefaultTimeout(5000)
  const erreurs = []
  page.on('pageerror', (e) => erreurs.push(e.message))
  await verifierHaricots(page, site.url)
  for (const ecran of ['recette', 'cuisine']) {
    await page.setViewportSize({ width: 320, height: 700 })
    await page.goto(`${site.url}#/${ecran}/haricots-blancs-tomate`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, ecran)
  }
  assert.deepEqual(erreurs, [])
})
