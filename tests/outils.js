import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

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

/** Vraie application : toutes les catégories, exactement les plats du menu, rien de provisoire. */
export async function verifierMenu(page, categories, menu) {
  assert.deepEqual(await page.locator('main h2').allTextContents(), categories.map((c) => c.nom))
  const vides = categories.filter((c) => !menu.some((r) => r.categories.includes(c.id)))
  assert.equal(await page.getByText('Recettes à venir', { exact: true }).count(), vides.length)
  assert.deepEqual([...new Set(await page.locator('.cartes b').allTextContents())].sort(), menu.map((r) => r.nom).sort())
  assert.doesNotMatch(await page.locator('body').innerText(), /provisoire|\bessai\b/i)
}

export async function servir(outDir, port) {
  const s = await preview({ build: { outDir }, preview: { port, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })
  return { url: `http://127.0.0.1:${port}/`, fermer: () => new Promise((ok) => { s.httpServer.close(ok); s.httpServer.closeAllConnections() }) }
}

const net = (t) => t.replace(/[\s\u00a0\u202f]+/g, ' ').trim()

/** Parcours de la recette de haricots, sur la version locale comme sur le site publié. */
export async function verifierHaricots(page, adresse) {
  const bouton = (name) => page.getByRole('button', { name, exact: true })
  const quantites = async (zone) => Object.fromEntries(await Promise.all((await page.locator(zone).all()).map(async (l) =>
    [net(await l.locator('> span').evaluate((e) => e.firstChild.textContent)), net(await l.locator('> b').innerText())])))
  const cartes = page.locator('.cartes b')
  await page.goto(adresse)
  for (const mot of ['haricots', 'tomate']) {
    await page.getByRole('searchbox').fill(mot)
    assert.deepEqual(await cartes.allTextContents(), ["Haricots blancs à la tomate (fagioli all'uccelletto)"])
  }
  await page.getByRole('searchbox').fill('')
  await page.getByLabel('Catégorie').selectOption('Légumineuses et légumes secs')
  assert.equal(await cartes.count(), 1)
  await cartes.first().click()
  await page.getByRole('heading', { name: 'Ingrédients', exact: true }).waitFor()

  const attendu = {
    4: { haricots: '300 g', tomates: '400 g', huile: '60 ml', ail: '3 gousses', sauge: '10 feuilles', sel: '6 g', poivre: '1 g' },
    2: { haricots: '150 g', tomates: '200 g', huile: '30 ml', ail: '2 gousses', sauge: '5 feuilles', sel: '3 g', poivre: '0,5 g' },
    8: { haricots: '600 g', tomates: '800 g', huile: '120 ml', ail: '6 gousses', sauge: '20 feuilles', sel: '11 g', poivre: '1,8 g' },
  }
  const temps = async () => (await page.locator('.mesures').allInnerTexts()).map((t) => net(t).replace(' · à surveiller', ''))
  const reference = await temps()
  assert.deepEqual(reference, ['12 h', '10 min', '1 h 20 à 1 h 50', '2 min à 3 min', '5 min', '15 min à 25 min'])
  let n = 4
  for (const portions of [4, 2, 8]) {
    for (; n > portions; n--) await bouton('Diminuer : Portions').click()
    for (; n < portions; n++) await bouton('Augmenter : Portions').click()
    // L'huile de service porte le même nom que l'huile de cuisson : retirée avant la lecture.
    const lu = await quantites('.lignes li:not(:has-text("pour servir"))')
    const a = attendu[portions]
    assert.deepEqual([lu['Haricots cannellini secs'], lu['Tomates pelées avec leur jus'], lu["Huile d'olive extra-vierge"], lu.Ail, lu['Sauge fraîche'], lu['Sel fin'], lu['Poivre noir moulu']],
      [a.haricots, a.tomates, a.huile, a.ail, a.sauge, a.sel, a.poivre], `${portions} personnes`)
    assert.deepEqual(await temps(), reference, `temps pour ${portions}`)
  }
  assert.equal(await page.getByText('couvrir largement').count(), 2)
  await page.getByText('sont des points de départ').waitFor()
  await page.getByRole('heading', { name: 'Points de vigilance' }).waitFor()
  assert.equal(await page.locator('main a[href^="https://"]').count(), 3)
  for (; n > 4; n--) await bouton('Diminuer : Portions').click()

  const ecran = page.viewportSize()
  await page.setViewportSize({ width: 360, height: 640 }) // petit téléphone
  await page.getByRole('link', { name: 'Cuisiner pas à pas' }).click()
  const etapes = [
    ['Faire tremper les haricots', '12:00:00', ['Haricots cannellini secs 300 g', 'Eau froide pour le trempage 1,5 l']],
    ['Porter à ébullition vive', '10:00', ['Haricots cannellini secs 300 g', 'Eau froide pour la première cuisson 2 l', 'Ail 1 gousse', 'Sauge fraîche 3 feuilles']],
    ['Cuire à petit frémissement', '1:20:00', ['Sel fin 6 g']],
    ["Parfumer l'huile", '02:00', ["Huile d'olive extra-vierge 60 ml", 'Ail 2 gousses', 'Sauge fraîche 7 feuilles']],
    ['Enrober les haricots', '05:00', ['Haricots cannellini secs 300 g']],
    ['Mijoter avec la tomate', '15:00', ['Tomates pelées avec leur jus 400 g']],
    ['Assaisonner et servir', null, ['Sel fin 6 g', 'Poivre noir moulu 1 g', "Huile d'olive extra-vierge un filet"]],
  ]
  for (const [i, [titre, chrono, ingredients]] of etapes.entries()) {
    await page.getByText(`Étape ${i + 1} sur 7`).waitFor()
    assert.equal(await page.locator('.etape h2').textContent(), titre)
    assert.deepEqual(Object.entries(await quantites('.etape .ligne')).map((x) => x.join(' ')), ingredients, titre)
    assert.deepEqual(await page.locator('.chrono').allTextContents(), chrono ? [chrono] : [], titre)
    if (chrono) {
      const visible = await page.evaluate(() => document.querySelector('.minuteur').getBoundingClientRect().bottom <= document.querySelector('.commandes').getBoundingClientRect().top)
      assert.ok(visible, `minuteur visible sans défiler : ${titre}`)
    }
    if (i === 0) {
      await bouton('Démarrer').click()
      await page.locator('.chrono', { hasText: '11:59:5' }).waitFor()
      await bouton('Remettre à zéro').click()
    }
    await bouton(i < 6 ? 'Suivant' : 'Terminer').click()
  }

  await page.setViewportSize(ecran)
  await bouton('Ajouter aux courses').click()
  await page.getByRole('link', { name: 'Voir la liste de courses' }).click()
  await page.getByRole('heading', { name: 'Conserves' }).waitFor()
  const articles = (await page.locator('.case').allInnerTexts()).map(net)
  assert.deepEqual(articles, ['Ail 3 gousses', 'Sauge fraîche 10 feuilles', 'Haricots cannellini secs 300 g', "Huile d'olive extra-vierge 60 ml + un filet pour servir",
    'Tomates pelées avec leur jus 400 g', 'Poivre noir moulu 1 g', 'Sel fin 6 g'])
}
