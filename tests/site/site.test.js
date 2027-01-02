// Contrôle du site publié : SITE=https://… npm run test:site
import test, { describe } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { MENU } from '../../src/menu.js'
import { MOBILE, ouvrirNavigateur, verifierMenu, verifierPwa, verifierEnsemble, verifierRecette, verifierSaisons } from '../outils.js'
import { verifierAspect } from '../aspect.js'
import { ATTENDUS, SAISONS } from '../attendus.js'

test('site publié : version, menu, manifest, icônes, service worker et hors ligne', async (t) => {
  const site = process.env.SITE
  assert.ok(site?.startsWith('https://') && site.endsWith('/'), 'SITE doit être une adresse https terminée par /')
  const navigateur = await ouvrirNavigateur()
  t.after(() => navigateur.close())
  const contexte = await navigateur.newContext(MOBILE)
  const page = await contexte.newPage()
  const erreurs = []
  page.on('pageerror', (e) => erreurs.push(e.message))
  await page.goto(site)
  const { version } = JSON.parse(readFileSync('package.json'))
  assert.ok((await page.locator('.version').textContent()).includes(`Version ${version}`))
  await verifierMenu(page, CATEGORIES, MENU)
  await verifierPwa(page, site)
  await contexte.setOffline(true)
  await page.reload()
  await page.getByRole('link', { name: 'Aide et sources' }).click()
  await page.getByRole('heading', { name: 'Conservation' }).waitFor()
  assert.deepEqual(erreurs, [])
})

test('site publié : saisons, filtre avec le mois forcé, ligne sur chaque fiche', async (t) => {
  const navigateur = await ouvrirNavigateur()
  t.after(() => navigateur.close())
  await verifierSaisons(navigateur, process.env.SITE, MENU, SAISONS)
})

for (const [mode, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
  test(`site publié : aspect, mode ${nom}`, async (t) => {
    const navigateur = await ouvrirNavigateur()
    t.after(() => navigateur.close())
    await verifierAspect(navigateur, process.env.SITE, MENU.map((r) => r.id), mode, 390)
  })
}

describe('recettes', { concurrency: 4 }, () => {
  for (const attendu of ATTENDUS) {
    test(`site publié : ${attendu.nom}`, async (t) => {
      const navigateur = await ouvrirNavigateur()
      t.after(() => navigateur.close())
      const page = await (await navigateur.newContext(MOBILE)).newPage()
      page.setDefaultTimeout(10000)
      await verifierRecette(page, process.env.SITE, attendu)
    })
  }
  test('site publié : recommencer une recette, courses combinées', async (t) => {
    const navigateur = await ouvrirNavigateur()
    t.after(() => navigateur.close())
    const page = await (await navigateur.newContext(MOBILE)).newPage()
    page.setDefaultTimeout(10000)
    await verifierEnsemble(page, process.env.SITE)
  })
})
