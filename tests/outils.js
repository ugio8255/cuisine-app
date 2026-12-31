import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

// En intégration continue : le Chrome de la machine. Ailleurs : celui de Playwright.
export const ouvrirNavigateur = () => chromium.launch({ channel: process.env.CI ? 'chrome' : undefined })
export const MOBILE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'fr-FR', acceptDownloads: true }

/** Manifest, icônes aux bonnes dimensions et service worker, tels que servis. */
export async function verifierPwa(page, adresse) {
  const lien = await page.locator('link[rel=manifest]').evaluate((l) => l.href)
  const rep = await page.request.get(lien)
  assert.equal(rep.status(), 200)
  const m = await rep.json()
  assert.equal(m.name, 'Cuisine')
  assert.equal(m.display, 'standalone')
  assert.equal(new URL(m.start_url, lien).href, adresse)
  assert.equal(new URL(m.scope, lien).href, adresse)
  for (const objet of ['any', 'maskable']) {
    assert.deepEqual(m.icons.filter((i) => i.purpose === objet).map((i) => i.sizes), ['192x192', '512x512'])
  }
  const apple = await page.locator('link[rel=apple-touch-icon]').evaluate((l) => l.href)
  for (const [src, taille] of [...m.icons.map((i) => [new URL(i.src, lien).href, i.sizes]), [apple, '180x180']]) {
    const r = await page.request.get(src)
    assert.equal(r.status(), 200, src)
    const png = await r.body()
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, taille, src)
  }
  const sw = await page.evaluate(async () => {
    const r = await navigator.serviceWorker.ready
    return { portee: r.scope, script: r.active.scriptURL }
  })
  assert.deepEqual(sw, { portee: adresse, script: `${adresse}sw.js` })
  // Critères d'installation évalués par Chrome lui-même.
  const cdp = await page.context().newCDPSession(page)
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors')
  assert.deepEqual(installabilityErrors.filter((e) => e.errorId !== 'in-incognito'), [])
}

/** Vraie application : catégories présentes, aucun plat, rien de provisoire. */
export async function verifierMenuVide(page, categories) {
  assert.deepEqual(await page.locator('main h2').allTextContents(), categories.map((c) => c.nom))
  assert.equal(await page.getByText('Recettes à venir', { exact: true }).count(), categories.length)
  assert.equal(await page.locator('.cartes').count(), 0)
  assert.doesNotMatch(await page.locator('body').innerText(), /provisoire|essai/i)
}
