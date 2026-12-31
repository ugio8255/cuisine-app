// Liste de courses : regroupement par rayon et addition des quantités compatibles.
import { NOMS_COURSES, RAYONS, UNITES } from '../donnees/referentiels.js'
import { fmtQuantite, net } from './format.js'
import { recalculer } from './recalcul.js'
import { normaliser } from './recettes.js'

const BASE = { masse: 'g', volume: 'ml', cuillere: 'cac' }

/** selection : [{ id, portions }]. Une fourchette compte pour son maximum : mieux vaut en avoir assez. */
export function composerListe(selection, recettes) {
  const articles = new Map()
  for (const { id, portions } of selection) {
    const r = recettes.find((x) => x.id === id)
    if (!r) continue
    for (const ing of r.ingredients) {
      if (ing.achat === false) continue
      const nom = NOMS_COURSES[ing.nom] ?? ing.nom
      const cle = normaliser(nom)
      const a = articles.get(cle) ?? { cle, nom, rayon: ing.rayon, totaux: {}, facultatif: true, sansQuantite: new Set() }
      articles.set(cle, a)
      a.facultatif &&= !!ing.facultatif || ing.achat === 'facultatif'
      const { quantite: q } = recalculer(ing, portions, r.portions)
      if (!q) { a.sansQuantite.add(ing.mesure ? [ing.mesure, ing.preparation].filter(Boolean).join(' ') : 'selon le goût'); continue }
      const u = UNITES[q.unite]
      const unite = BASE[u.famille] ?? q.unite
      a.totaux[unite] = net((a.totaux[unite] ?? 0) + q.max * (u.facteur ?? 1))
    }
  }
  const lignes = [...articles.values()].map(({ totaux, sansQuantite, ...a }) => {
    const parts = Object.entries(totaux).map(([unite, n]) => (unite === 'cac' && n >= 3 && n % 1.5 === 0
      ? fmtQuantite({ min: n / 3, max: n / 3, unite: 'cas' }) : fmtQuantite({ min: n, max: n, unite })))
    parts.push(...sansQuantite)
    return { ...a, quantite: parts.join(' + ') }
  })
  return RAYONS
    .map((r) => ({ ...r, articles: lignes.filter((l) => l.rayon === r.id).sort((a, b) => a.nom.localeCompare(b.nom, 'fr')) }))
    .filter((r) => r.articles.length)
}

/** Une case cochée ne vaut que pour la quantité affichée alors : si elle change, l'article revient à acheter. */
export const estCoche = (coches, a) => coches[a.cle] === a.quantite

export const exporterTexte = (rayons, coches = {}) => ['Liste de courses', ...rayons.flatMap((r) => [
  '', r.nom, ...r.articles.map((a) => `${estCoche(coches, a) ? '[x]' : '[ ]'} ${a.nom}${a.quantite ? ` : ${a.quantite}` : ''}${a.facultatif ? ' (facultatif)' : ''}`),
])].join('\n') + '\n'
