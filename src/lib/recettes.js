// Contrôle des recettes, menu, recherche et filtres.
import { CATEGORIES } from '../donnees/categories.js'
import { ALLERGENES, DIFFICULTES, RAYONS, REGIMES, UNITES } from '../donnees/referentiels.js'
import { REGLES, fournees } from './recalcul.js'
import { deSaison } from './saisons.js'

const texte = (x) => typeof x === 'string' && x.trim() !== ''
const positif = (x) => Number.isFinite(x) && x > 0
const quantite = (q) => q === null || positif(q) || (Array.isArray(q) && q.length === 2 && q.every(positif) && q[0] <= q[1])
const duree = (d) => d !== null && quantite(d)
const connu = (liste, id) => liste.some((x) => x.id === id)
const liste = (x) => (Array.isArray(x) ? x : [])
const allergenesConnus = (a) => Array.isArray(a) && a.every((id) => connu(ALLERGENES, id))

export const CHAMPS_LEGUMES_SECS = {
  variete: 'Variété', trempage: 'Trempage', rincage: 'Rinçage', cuisson: 'Temps de cuisson',
  sel: 'Ajout du sel', acides: 'Ajout des ingrédients acides', signes: 'Signes de cuisson complète',
}

export const sourceValable = (s) => texte(s?.titre) && (/^https:\/\/\S+$/.test(s.url ?? '') || texte(s.reference))

/** Liste des défauts d'une recette, vide si elle est complète et cohérente. */
export function defauts(r, categories = CATEGORIES) {
  const e = []
  const exiger = (ok, message) => { if (!ok) e.push(message) }
  exiger(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id ?? ''), 'identifiant invalide')
  exiger(texte(r.nom), 'nom absent')
  exiger(liste(r.categories).length > 0 && r.categories.every((c) => connu(categories, c)), 'catégorie absente ou inconnue')
  exiger(positif(r.portions), 'portions de référence absentes')
  exiger(['preparation', 'cuisson', 'repos'].every((k) => r.temps?.[k] === 0 || duree(r.temps?.[k] ?? null)), 'temps incomplets')
  exiger(connu(DIFFICULTES, r.difficulte), 'difficulté inconnue')
  exiger(REGIMES.every(({ id }) => typeof r.regimes?.[id] === 'boolean'), 'régimes incomplets')
  exiger(liste(r.sources).length > 0 && r.sources.every(sourceValable), 'source absente ou incomplète')

  const ingredients = liste(r.ingredients), etapes = liste(r.etapes)
  const ids = ingredients.map((i) => i.id)
  exiger(ids.length > 0 && new Set(ids).size === ids.length && ids.every(texte), 'ingrédients absents ou en double')
  for (const i of ingredients) {
    const nom = i.nom ?? i.id
    exiger(texte(i.nom), `ingrédient ${i.id} : nom absent`)
    exiger(quantite(i.quantite), `${nom} : quantité invalide`)
    exiger(i.quantite === null || Object.hasOwn(UNITES, i.unite), `${nom} : unité inconnue`)
    exiger(connu(RAYONS, i.rayon), `${nom} : rayon inconnu`)
    exiger(allergenesConnus(i.allergenes), `${nom} : allergènes non renseignés`)
    exiger(i.allergenesPossibles == null || allergenesConnus(i.allergenesPossibles), `${nom} : allergènes possibles inconnus`)
    const g = i.regle
    exiger(!g || REGLES.includes(g.type), `${nom} : règle de recalcul inconnue`)
    exiger(g?.part == null || (g.part >= 0 && g.part <= 1), `${nom} : part invalide`)
    exiger(g?.parts == null || (g.parts.length === 2 && g.parts.every((p) => p >= 0 && p <= 1)), `${nom} : parts invalides`)
    exiger(g?.fixe == null || (g.fixe >= 0 && g.fixe <= [i.quantite].flat()[0]), `${nom} : part fixe invalide`)
    exiger([g?.pas, g?.min].every((x) => x == null || positif(x)), `${nom} : pas ou minimum invalide`)
  }
  exiger(!(r.regimes?.sansGluten && [...allergenes(r), ...allergenesPossibles(r)].includes('gluten')), 'annoncée sans gluten avec un ingrédient qui en contient')

  exiger(etapes.length > 0, 'étapes absentes')
  etapes.forEach((s, n) => {
    const nom = `étape ${n + 1}`
    exiger(texte(s.titre) && texte(s.texte), `${nom} : titre ou texte absent`)
    exiger(liste(s.ingredients).every((x) => ids.includes(x.id ?? x)), `${nom} : ingrédient inconnu`)
    exiger(liste(s.ingredients).every((x) => x.quantite == null || quantite(x.quantite)), `${nom} : quantité invalide`)
    exiger([...(s.texte ?? '').matchAll(/\{([^}]*)\}/g)].every(([, id]) => liste(s.ingredients).some((x) => (x.id ?? x) === id)), `${nom} : quantité inconnue dans le texte`)
    exiger(s.duree == null || duree(s.duree), `${nom} : durée invalide`)
    exiger(['preparation', 'cuisson', 'repos'].includes(s.phase), `${nom} : phase inconnue`)
    exiger(!s.temperature || (positif(s.temperature.valeur) && texte(s.temperature.lieu)), `${nom} : température invalide`)
    const t = s.regleTemps
    exiger(!t || (texte(t.critere) && liste(t.valeurs).length > 1 && t.valeurs.every((v) => texte(v.nom) && duree(v.duree)) && !!t.valeurs[t.reference]), `${nom} : règle de temps invalide`)
    exiger(!s.minuteur || positif(s.minuteur) || (s.minuteur === true && (s.duree || t)), `${nom} : minuteur sans durée`)
    exiger(!s.minuteurs || (!s.minuteur && s.minuteurs.length > 1 && s.minuteurs.every((m) => texte(m.nom) && positif(m.duree))), `${nom} : minuteurs invalides`)
  })

  // L'eau mise de côté peut dépasser celle qui sert ensuite.
  for (const i of ingredients.filter((x) => x.achat !== false)) {
    const parts = etapes.flatMap((s) => liste(s.ingredients)).filter((x) => x.id === i.id && x.quantite != null)
    const somme = parts.reduce((t, x) => t + x.quantite, 0)
    exiger(!parts.length || somme <= [i.quantite].flat().at(-1), `${i.nom} : les étapes en utilisent plus que le total`)
  }
  exiger(liste(r.variantes).every((v) => texte(v.nom) && texte(v.texte)), 'variante incomplète')

  for (const s of liste(r.substitutions)) {
    exiger(s.quantite == null || (positif(s.quantite) && Object.hasOwn(UNITES, s.unite)), 'substitution : quantité invalide')
    exiger(ids.includes(s.ingredient) && texte(s.par) && texte(s.limites) && allergenesConnus(s.allergenes), 'substitution incomplète')
  }
  for (const c of liste(r.capacites)) {
    exiger(texte(c.nom) && (c.type === 'pieces' ? positif(c.parPortion) && texte(c.piece) && texte(c.pluriel)
      : positif(c.portionsMax) && ['recipient', 'fournees'].includes(c.type)), 'capacité invalide')
  }
  exiger(liste(r.conseilsPortions).every((c) => texte(c.texte) && (c.min != null || c.max != null)), 'conseil de portions invalide')
  exiger(!r.temps?.selonMoule || positif(r.moule?.diametre), 'diamètre du moule absent')
  exiger(!liste(r.ustensiles).some((u) => `${u}`.includes('{moule}')) || r.moule, 'moule absent')
  exiger(!etapes.some((s) => s.fournee) || liste(r.capacites).some((c) => ['fournees', 'pieces'].includes(c.type)), 'fournée sans capacité')
  exiger(!r.moule || (texte(r.moule.nom) && texte(r.moule.note) && (positif(r.moule.diametre) || (positif(r.moule.longueur) && positif(r.moule.largeur)))), 'moule invalide')
  exiger(!r.legumesSecs || Object.keys(CHAMPS_LEGUMES_SECS).every((k) => texte(r.legumesSecs[k])), 'légumes secs : champs incomplets')
  return e
}

/** Au menu : statut « validee », au moins une source, aucun défaut. */
export const composerMenu = (recettes, categories = CATEGORIES) =>
  recettes.filter((r) => r.statut === 'validee' && defauts(r, categories).length === 0)

/** Allergènes de la recette, ingrédients facultatifs compris, dans l'ordre du référentiel. */
export function allergenes(r) {
  const presents = new Set(liste(r.ingredients).flatMap((i) => liste(i.allergenes)))
  return ALLERGENES.map((a) => a.id).filter((id) => presents.has(id))
}

/** Allergènes qui dépendent du produit choisi, comme un bouillon. */
export function allergenesPossibles(r) {
  const surs = allergenes(r)
  const possibles = new Set(liste(r.ingredients).flatMap((i) => liste(i.allergenesPossibles)))
  return ALLERGENES.map((a) => a.id).filter((id) => possibles.has(id) && !surs.includes(id))
}

/** Allergènes apportés seulement par des ingrédients facultatifs. */
export const allergenesFacultatifs = (r) => allergenes(r)
  .filter((id) => r.ingredients.every((i) => i.facultatif || !i.allergenes.includes(id)))

/** Total [min, max] ; les filtres retiennent le maximum. */
export const plageTotale = ({ temps }) => (temps.total != null ? [temps.total, temps.total].flat().slice(0, 2)
  : [0, 1].map((i) => [temps.preparation, temps.cuisson, temps.repos].reduce((t, d) => t + (Array.isArray(d) ? d[i] : d), 0)))
/** Cuisson et total pour ces portions : l'étape marquée « fournee » compte autant de fois qu'elle est refaite. */
export function tempsPour(r, portions) {
  const enPlus = fournees(r, portions) - fournees(r, r.portions)
  const duree = liste(r.etapes).filter((s) => s.fournee).map((s) => [s.regleTemps ? s.regleTemps.valeurs.flatMap((v) => v.duree) : s.duree].flat())
  const ajout = [0, -1].map((i) => enPlus * duree.reduce((t, d) => t + d.at(i), 0))
  const plus = (d) => [[d].flat()[0] + ajout[0], [d].flat().at(-1) + ajout[1]]
  return { cuisson: plus(r.temps.cuisson), total: plus(plageTotale(r)) }
}
export const tempsTotal = (r) => plageTotale(r)[1]

export const normaliser = (s) => s.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

export const FILTRES = { categorie: '', temps: 0, difficulte: '', regimes: [], sans: [], favoris: false, saison: false }

/** mois (1 à 12) : lu par le filtre de saison seulement. */
export function filtrer(menu, { recherche = '', favorisIds = [], mois, ...choix } = {}) {
  const f = { ...FILTRES, ...choix }
  const mots = normaliser(recherche).split(' ').filter(Boolean)
  return menu.filter((r) => {
    const contenu = normaliser([r.nom, ...liste(r.etiquettes), ...r.ingredients.map((i) => i.nom)].join(' '))
    const presents = [...allergenes(r), ...allergenesPossibles(r)]
    return mots.every((m) => contenu.includes(m))
      && (!f.categorie || r.categories.includes(f.categorie))
      && (!f.temps || tempsTotal(r) <= f.temps)
      && (!f.difficulte || r.difficulte === f.difficulte)
      && f.regimes.every((k) => r.regimes[k])
      && !f.sans.some((a) => presents.includes(a))
      && (!f.favoris || favorisIds.includes(r.id))
      && (!f.saison || deSaison(r, mois))
  })
}
