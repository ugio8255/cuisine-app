// Parcours dans un vrai navigateur, avec la version « essai » (données génériques) puis la version publiée.
import test, { after, before, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { preview } from 'vite'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { MOBILE, ouvrirNavigateur, verifierMenuVide, verifierPwa } from '../outils.js'
import { MENU } from '../../src/menu.js'

let navigateur, essai, reel, page, erreurs
const servir = async (outDir, port) => {
  const s = await preview({ build: { outDir }, preview: { port, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })
  return { url: `http://127.0.0.1:${port}/`, fermer: () => new Promise((ok) => { s.httpServer.close(ok); s.httpServer.closeAllConnections() }) }
}
before(async () => {
  navigateur = await ouvrirNavigateur()
  essai = await servir('dist-essai', 4391)
  reel = await servir('dist', 4392)
})
after(async () => { await navigateur.close(); await essai.fermer(); await reel.fermer().catch(() => {}) })
beforeEach(async () => {
  page = await (await navigateur.newContext({ ...MOBILE, permissions: ['clipboard-read', 'clipboard-write'] })).newPage()
  page.setDefaultTimeout(5000)
  erreurs = []
  page.on('pageerror', (e) => erreurs.push(e.message))
  page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()))
})
afterEach(async () => { await page.context().close(); assert.deepEqual(erreurs, []) })

const ouvrir = (chemin = '') => page.goto(`${essai.url}${chemin}`)
const cartes = () => page.locator('.cartes b').allTextContents()
const ligne = async (nom) => (await page.locator('.lignes li', { hasText: nom }).innerText()).replace(/[\s\u00a0\u202f]+/g, ' ')
const bouton = (name, exact = true) => page.getByRole('button', { name, exact })

test('plats : recherche, filtres, nouvelle catégorie, recettes sans source absentes', async () => {
  await ouvrir()
  assert.equal(await page.locator('main h2').last().textContent(), 'Catégorie essai')
  assert.ok(!(await page.locator('body').innerText()).match(/Sans source|Non validée/))
  const champ = page.getByRole('searchbox')
  await champ.fill('beta')
  assert.deepEqual(await cartes(), ['Essai Bêta'])
  await champ.fill('ingredient liquide')
  assert.deepEqual(await cartes(), ['Essai Alpha'])
  await champ.fill('')
  await page.getByLabel('Catégorie').selectOption('Desserts')
  await page.getByText('Recettes à venir').waitFor()
  await page.getByLabel('Catégorie').selectOption('Catégorie essai')
  assert.deepEqual(await cartes(), ['Essai Bêta'])
  await bouton('Effacer les filtres').click()
  await page.locator('summary').click()
  await page.getByRole('checkbox', { name: 'Lait', exact: true }).check()
  assert.deepEqual(await cartes(), ['Essai Alpha'])
  await page.getByRole('checkbox', { name: 'Œufs', exact: true }).check()
  await page.getByText('Aucun plat ne correspond.').waitFor()
})

test('fiche : toutes les rubriques, portions recalculées, temps inchangé', async () => {
  await ouvrir('#/recette/essai-alpha')
  assert.deepEqual(await page.locator('main h2').allTextContents(), ['Ingrédients', 'Ustensiles', 'Préparation', 'Températures',
    'Erreurs à éviter', 'Substitutions validées', 'Conservation', 'Allergènes', 'Source'])
  assert.equal(await ligne('Ingrédient un'), 'Ingrédient un 300 g')
  for (let i = 0; i < 4; i++) await bouton('Augmenter : Portions').click()
  assert.equal(await ligne('Ingrédient un'), 'Ingrédient un 600 g')
  assert.match(await ligne('Ingrédient sel'), /goûter et ajuster 18 g$/)
  assert.match(await ligne('Ingrédient liquide'), /1,7 à 2 l$/)
  const lignes = await page.locator('.lignes li > b').evaluateAll((l) => l.map((b) => {
    const texte = document.createRange()
    texte.selectNodeContents(b)
    return new Set([...texte.getClientRects()].map((r) => r.top)).size
  }))
  assert.deepEqual([...new Set(lignes)], [1], 'une quantité courte tient sur une ligne')
  await page.getByText('20 min à 25 min · à surveiller').waitFor()
  await page.getByText('Plaque essai : cuire en 2 fois').waitFor()
  await page.getByText('prévoir un récipient plus grand').waitFor()
  await page.getByLabel('Épaisseur').selectOption('2 cm')
  await page.getByText('9 min · à surveiller').waitFor()
  await page.goto(`${essai.url}#/recette/essai-beta`)
  await page.getByText('Signes de cuisson complète').waitFor()
})

test('mode cuisine : étapes, ingrédients rappelés, cases, minuteur, reprise', async () => {
  await page.clock.install()
  await ouvrir('#/recette/essai-alpha')
  await page.getByRole('link', { name: 'Cuisiner pas à pas' }).click()
  await page.getByText('Étape 1 sur 3').waitFor()
  assert.ok(await bouton('Précédent').isDisabled())
  assert.equal(await page.locator('.etape .ligne').count(), 2)
  await page.getByRole('checkbox', { name: /Ingrédient un/ }).check()
  await bouton('Suivant').click()
  await page.getByText('Texte essai deux.').waitFor()
  assert.match(await page.locator('.etape .ligne').innerText(), /Ingrédient liquide/)
  const taille = await page.locator('.grand').evaluate((e) => parseFloat(getComputedStyle(e).fontSize))
  assert.ok(taille >= 24)

  await bouton('Démarrer').click()
  await page.clock.runFor(60000)
  assert.equal(await page.locator('.chrono').textContent(), '19:00')
  await bouton('Pause').click()
  await page.clock.runFor(60000)
  assert.equal(await page.locator('.chrono').textContent(), '19:00')
  await bouton('Reprendre').click()
  await page.reload()
  await page.getByText('Étape 2 sur 3').waitFor()
  await bouton('Précédent').click()
  assert.ok(await page.getByRole('checkbox', { name: /Ingrédient un/ }).isChecked())
  await page.clock.fastForward(19 * 60000)
  await page.getByRole('alert').getByText('Terminé : Étape essai deux').waitFor()
  await page.getByRole('alert').getByRole('button', { name: 'Arrêter' }).click()
  assert.equal(await page.getByRole('alert').count(), 0)
  await bouton('Suivant').click(); await bouton('Suivant').click()
  await bouton('Terminer').click()
  await page.getByRole('heading', { name: 'Ustensiles' }).waitFor()
})

test('courses et favoris : addition, cases, texte, rechargement, export et import', async () => {
  await ouvrir()
  await bouton('Favori : Essai Alpha').click()
  await page.getByRole('link', { name: 'Liste de courses' }).click()
  await page.getByLabel('Ajouter une recette').selectOption('Essai Alpha')
  await page.getByLabel('Ajouter une recette').selectOption('Essai Bêta')
  const un = page.locator('.case', { hasText: 'Ingrédient un' })
  assert.match(await un.innerText(), /1,3\skg/)
  await un.getByRole('checkbox').check()

  await page.reload()
  assert.ok(await un.getByRole('checkbox').isChecked())
  await bouton('Copier la liste').click()
  await page.getByText('Liste copiée.').waitFor()
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /\[x\] Ingrédient un : 1,3\skg/)
  const [texte] = await Promise.all([page.waitForEvent('download'), bouton('Enregistrer en texte').click()])
  assert.equal(texte.suggestedFilename(), 'liste-de-courses.txt')

  await page.getByRole('link', { name: 'Aide et sources' }).click()
  const [fichier] = await Promise.all([page.waitForEvent('download'), bouton('Exporter').click()])
  const contenu = readFileSync(await fichier.path())
  await page.evaluate(() => localStorage.clear())
  await page.goto('about:blank')
  await ouvrir('#/aide')
  await page.locator('input[type=file]').setInputFiles({ name: 's.json', mimeType: 'application/json', buffer: contenu })
  await page.getByText('Favoris ajoutés : 1. Recettes ajoutées aux courses : 2.').waitFor()
  await page.getByRole('link', { name: 'Plats', exact: true }).click()
  assert.equal(await bouton('Favori : Essai Alpha').getAttribute('aria-pressed'), 'true')
  await page.getByRole('link', { name: 'Liste de courses' }).click()
  assert.ok(await un.getByRole('checkbox').isChecked())
})

test('aucun débordement horizontal, du petit téléphone à la tablette', async () => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 800 })
    for (const ecran of ['plats', 'recette/essai-alpha', 'recette/essai-beta', 'cuisine/essai-alpha', 'courses', 'aide']) {
      await ouvrir(`#/${ecran}`)
      const trop = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      assert.equal(trop, 0, `${ecran} à ${width}`)
    }
  }
})

test('version à publier : aucune donnée de test, version visible', async () => {
  for (const f of readdirSync('dist', { recursive: true, withFileTypes: true }).filter((x) => x.isFile())) {
    assert.doesNotMatch(readFileSync(`${f.parentPath}/${f.name}`, 'utf8'), /essai-|Essai Alpha|example\.org/, f.name)
  }
  await page.goto(reel.url)
  if (!MENU.length) await verifierMenuVide(page, CATEGORIES)
  assert.match(await page.locator('.version').textContent(), new RegExp(`Version ${JSON.parse(readFileSync('package.json')).version}`))
})

test('PWA : installable, puis utilisable serveur éteint', async () => {
  await page.goto(reel.url)
  await verifierPwa(page, reel.url)
  await reel.fermer()
  await page.reload()
  await page.getByRole('heading', { name: 'Pâtes et riz' }).waitFor()
  await page.getByRole('link', { name: 'Aide et sources' }).click()
  await page.getByRole('heading', { name: 'Recalcul des portions' }).waitFor()
})
