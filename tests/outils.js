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

/** Parcours d'une recette (tests/attendus.js), sur la version locale comme sur le site publié. */
export async function verifierRecette(page, adresse, a) {
  const bouton = (name) => page.getByRole('button', { name, exact: true })
  const lire = async (zone) => (await Promise.all((await page.locator(zone).all()).map(async (l) =>
    `${net(await l.locator('> span').evaluate((e) => e.firstChild.textContent))} : ${net(await l.locator('> b').innerText())}`)))
  const cartes = page.locator('.cartes b')
  await page.goto(adresse)
  for (const [mot, noms] of Object.entries(a.recherches)) {
    await page.getByRole('searchbox').fill(mot)
    assert.deepEqual(await cartes.allTextContents(), noms, mot)
  }
  await page.getByRole('searchbox').fill('')
  await page.getByLabel('Catégorie').selectOption(a.categorie)
  await cartes.getByText(a.nom, { exact: true }).click()
  await page.getByRole('heading', { name: 'Ingrédients', exact: true }).waitFor()

  const temps = async () => (await page.locator('.mesures .duree').allInnerTexts()).map((t) => net(t).replace(/( pour \d+ cm| par [a-zéê]+)?( · à surveiller)?$/, ''))
  const ref = a.reference ?? 4
  let n = ref
  const essais = [2, 4, 8].map((p, i) => [i, p]).sort((x, y) => (y[1] === ref) - (x[1] === ref)) // référence d'abord
  for (const [rang, portions] of essais) {
    for (; n > portions; n--) await bouton('Diminuer : Portions').click()
    for (; n < portions; n++) await bouton('Augmenter : Portions').click()
    assert.deepEqual(await lire('.lignes li'), Object.entries(a.quantites).map(([nom, q]) => `${nom.replace(/ \(.*/, '')} : ${q[rang]}`), `${portions} personnes`)
    assert.deepEqual(await temps(), a.temps, `temps pour ${portions}`)
    const main = net(await page.locator('main').innerText())
    for (const motif of a.affiche?.[portions] ?? []) assert.match(main, motif)
    const liquides = Object.values(a.quantites).filter((q) => /\d à \d/.test(q[0])).length
    assert.equal(main.split('pas proportionnel aux portions').length - 1, portions === ref ? 0 : liquides, 'liquides expliqués')
    const avis = page.locator('.avis', { hasText: 'Récipient et cuisson' })
    if (a.conseils?.[portions]) assert.match(net(await avis.innerText()), a.conseils[portions])
    else if (a.conseils) assert.equal(await avis.count(), 0)
  }
  assert.equal(await page.getByText('couvrir largement').count(), a.couvrir ?? 0)
  await page.getByRole('heading', { name: 'Points de vigilance' }).waitFor()
  assert.deepEqual(await page.locator('main a[href^="https://"]').evaluateAll((l) => l.map((x) => x.href)), a.sources)
  for (; n > ref; n--) await bouton('Diminuer : Portions').click()
  for (; n < ref; n++) await bouton('Augmenter : Portions').click()
  for (const t of a.textes) await page.getByText(t).first().waitFor()

  const ecran = page.viewportSize()
  await page.setViewportSize({ width: 360, height: 640 }) // petit téléphone
  await page.getByRole('link', { name: 'Cuisiner pas à pas' }).click()
  for (const [i, [titre, chrono, ingredients]] of a.etapes.entries()) {
    await page.getByText(`Étape ${i + 1} sur ${a.etapes.length}`).waitFor()
    assert.equal(await page.locator('.etape h2').textContent(), titre)
    assert.deepEqual(await lire('.etape .ligne'), ingredients, titre)
    assert.deepEqual(await page.locator('.chrono').allTextContents(), [chrono ?? []].flat(), titre)
    // Tous ensemble, avant tout appui : un clic ferait défiler la page et cacherait le défaut.
    const marges = await page.locator('.minuteur').evaluateAll((l) => l.map((m) => document.querySelector('.commandes').getBoundingClientRect().top - m.getBoundingClientRect().bottom))
    assert.ok(marges.every((m) => m >= 0), `minuteurs visibles sans défiler : ${titre} (marges ${marges.map(Math.round)})`)
    for (const [k, depart] of [chrono ?? []].flat().entries()) {
      const minuteur = page.locator('.minuteur').nth(k)
      await minuteur.getByRole('button', { name: 'Démarrer' }).click()
      await page.waitForFunction(([i, t]) => document.querySelectorAll('.chrono')[i].textContent !== t, [k, depart])
      await minuteur.getByRole('button', { name: 'Remettre à zéro' }).click()
    }
    await bouton(i < a.etapes.length - 1 ? 'Suivant' : 'Terminer').click()
  }

  await page.setViewportSize(ecran)
  if (a.choix) { // temps selon l'épaisseur : la fiche et le minuteur suivent
    const [critere, valeur, duree, depart] = a.choix
    await page.getByLabel(critere).selectOption(valeur)
    await page.locator('.mesures .duree', { hasText: net(duree) }).waitFor()
    await page.goto(`${adresse}#/cuisine/${a.id}`)
    for (let i = 0; !(await page.getByLabel(critere).count()); i++) { assert.ok(i < a.etapes.length); await bouton('Suivant').click() }
    assert.equal(await page.locator('.chrono').textContent(), depart)
    await page.goto(`${adresse}#/recette/${a.id}`)
  }
  await bouton('Ajouter aux courses').click()
  await page.getByRole('link', { name: 'Voir la liste de courses' }).click()
  await page.locator('.case').first().waitFor()
  assert.deepEqual((await page.locator('.case').allInnerTexts()).map(net), a.courses)
}

/** Reprise du mode cuisine et courses de plusieurs recettes ensemble. */
export async function verifierEnsemble(page, adresse) {
  const bouton = (name) => page.getByRole('button', { name, exact: true })
  await page.goto(`${adresse}#/recette/pates-tomate-basilic`)
  await bouton('Favori : Pâtes à la tomate et au basilic').click()
  await bouton('Augmenter : Portions').click()
  await bouton('Ajouter aux courses').click()
  await page.getByRole('link', { name: 'Cuisiner pas à pas' }).click()
  await page.getByText('Étape 1 sur 6').waitFor()
  assert.equal(await bouton('Recommencer').count(), 0) // rien à recommencer
  await page.getByRole('checkbox', { name: /Ail/ }).check()
  await bouton('Suivant').click()
  await bouton('Démarrer').click()
  await bouton('Pause').click()
  await bouton('Suivant').click()
  await bouton('Démarrer').click()
  await bouton('Suivant').click()
  assert.match(net(await page.locator('.etape').innerText()), /Réserver 290 à 310 ml d'eau de cuisson avant d'égoutter/)
  assert.doesNotMatch(await page.locator('.etape').innerText(), /étape 4/)

  await page.reload() // rouverte plus tard : même étape, mais on peut recommencer
  await page.getByText('Étape 4 sur 6 · 5 portions').waitFor()
  await bouton('Recommencer').click()
  await page.getByText('Étape 1 sur 6 · 5 portions').waitFor()
  assert.equal(await page.getByRole('checkbox', { name: /Ail/ }).isChecked(), false)
  assert.equal(await page.locator('.barre-minuteurs p').count(), 1) // celui en marche est gardé
  await bouton('Suivant').click()
  assert.equal(await page.locator('.chrono').textContent(), '02:00') // celui en pause est remis à zéro

  await page.goto(`${adresse}#/recette/pates-tomate-basilic`)
  assert.equal(await bouton('Favori : Pâtes à la tomate et au basilic').getAttribute('aria-pressed'), 'true')
  await page.getByRole('link', { name: 'Voir la liste de courses' }).click()
  await bouton('Diminuer : Portions : Pâtes à la tomate et au basilic').click()
  for (const nom of ["Haricots blancs à la tomate (fagioli all'uccelletto)", 'Pois chiches mijotés à la tomate et aux épices (chana masala)', 'Soupe de pois cassés', 'Ratatouille', 'Riz pilaf', 'Soupe de légumes', "Salade de lentilles vertes à l'échalote", 'Curry de légumes au lait de coco', 'Gâteau au yaourt']) {
    await page.getByLabel('Ajouter une recette').selectOption(nom)
  }
  const lignes = async (t) => (await page.locator('.case', { hasText: t }).allInnerTexts()).map(net)
  assert.deepEqual(await lignes('Huile'), ["Huile d'olive 330 ml + un filet pour servir", 'Huile neutre 90 ml'])
  assert.deepEqual(await lignes('Bouillon'), ['Bouillon de légumes (ou eau) 2,63 l'])
  assert.deepEqual(await lignes(/^Eau/), [])
}

/** Date du téléphone forcée : filtre de saison, recherche, catégorie, puis la ligne « Saison » de chaque fiche. */
export async function verifierSaisons(navigateur, adresse, menu, saisons) {
  const contexte = await navigateur.newContext(MOBILE)
  const page = await contexte.newPage()
  page.setDefaultTimeout(10000)
  const ids = () => page.locator('.cartes a').evaluateAll((l) => l.map((e) => e.getAttribute('href').split('/').at(-1)))
  const hiver = ['soupe-butternut', 'gratin-chou-fleur', 'poireaux-vinaigrette', 'endives-jambon', 'veloute-celeri-rave', 'pot-au-feu', 'soupe-lentilles-carottes', 'cabillaud-poireaux']
  const duMois = {
    1: ['soupe-pois-casses', 'blanquette-veau', 'boeuf-bourguignon', 'soupe-oignon', ...hiver],
    7: ['ratatouille', 'pates-tomate-basilic', 'chili-con-carne', 'saumon-four', 'taboule-semoule', 'poulet-basquaise'],
    10: ['soupe-pois-casses', 'soupe-legumes', 'curry-legumes-coco', 'blanquette-veau', 'saumon-four', 'boeuf-bourguignon', 'soupe-oignon', ...hiver],
  }
  const annee = menu.map((r) => r.id).filter((id) => !saisons[id])
  const filtre = page.getByRole('checkbox', { name: 'De saison ce mois-ci', exact: true })
  for (const [mois, nom] of [[1, 'janvier'], [7, 'juillet'], [10, 'octobre']]) {
    await page.clock.setFixedTime(new Date(2027, mois - 1, 15, 12))
    await page.goto('about:blank')
    await page.goto(`${adresse}#/plats`)
    await page.getByText(`Saison : ${nom}`, { exact: true }).waitFor()
    await filtre.check()
    assert.deepEqual(await page.locator('main h2').allTextContents(), [`De saison en ${nom}`, 'Toute l\'année'])
    assert.deepEqual(await ids(), [...duMois[mois], ...annee], nom)
    assert.ok((await page.locator('.pastilles span', { hasText: 'De saison' }).boundingBox()).height >= 44)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0)
  }
  await page.getByRole('searchbox').fill('carottes')
  await page.getByLabel('Catégorie').selectOption('Soupes')
  assert.deepEqual(await ids(), ['soupe-pois-casses', 'soupe-legumes', 'soupe-lentilles-carottes'])
  await page.getByRole('searchbox').fill('aubergines')
  await page.getByText('Aucun plat ne correspond.').waitFor()
  await page.getByRole('button', { name: 'Effacer les filtres' }).click()
  assert.equal(await filtre.isChecked(), false)
  for (const { id, nom } of menu) {
    await page.evaluate((x) => { location.hash = `#/recette/${x}` }, id)
    await page.getByRole('heading', { level: 1, name: nom, exact: true }).waitFor()
    await page.getByText(`Saison : ${saisons[id] ?? 'Toute l\'année'}`, { exact: true }).waitFor()
  }
  await contexte.close()
}
