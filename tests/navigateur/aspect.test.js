// Aspect de la version à publier, dans les deux modes et sur petit téléphone.
import test, { after, before, describe } from 'node:test'
import { MENU } from '../../src/menu.js'
import { verifierAspect } from '../aspect.js'
import { SAISONS } from '../attendus.js'
import { ouvrirNavigateur, servir, verifierSaisons } from '../outils.js'

let site, navigateur
before(async () => { [site, navigateur] = await Promise.all([servir('dist', 4495), ouvrirNavigateur()]) })
after(async () => { await navigateur.close(); await site.fermer() })
describe('aspect', { concurrency: 2 }, () => {
  test('saisons : filtre avec le mois forcé, recherche, catégorie, ligne sur chaque fiche', () => verifierSaisons(navigateur, site.url, MENU, SAISONS))
  for (const [mode, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
    for (const largeur of [320, 390]) {
      test(`aspect : mode ${nom}, ${largeur} px, contraste, zones tactiles, aucun débordement`, () => verifierAspect(navigateur, site.url, MENU.map((r) => r.id), mode, largeur))
    }
  }
})
