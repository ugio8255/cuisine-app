// Données gardées sur l'appareil : lecture tolérante, exportation, importation.
import { ALLERGENES, REGIMES } from '../donnees/referentiels.js'
import { FILTRES } from './recettes.js'

// Le stockage est commun à toutes les applications du domaine : clé propre à celle-ci.
export const CLE = 'cuisine-app-v1'
export const FORMAT = 'cuisine-app'
export const PORTIONS = { min: 1, max: 50 }

export const depart = () => ({
  favoris: [],
  courses: { recettes: [], coches: {} },
  portions: {}, // par recette
  temps: {}, // choix de taille ou d'épaisseur : « recette|étape » → rang
  cuisine: {}, // par recette : { etape, coches }
  minuteurs: {}, // « recette|étape » → { nom, duree, fin } ou { nom, duree, reste }
  filtres: { ...FILTRES },
})

const objet = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {})
const chaines = (x) => [...new Set((Array.isArray(x) ? x : []).filter((v) => typeof v === 'string' && v))]
const garder = (x, ok) => Object.fromEntries(Object.entries(objet(x)).filter(([, v]) => ok(v)))
const portionsOk = (n) => Number.isInteger(n) && n >= PORTIONS.min && n <= PORTIONS.max

function lireCourses(x) {
  const vus = new Set()
  return {
    recettes: (Array.isArray(x?.recettes) ? x.recettes : [])
      .filter((r) => typeof r?.id === 'string' && portionsOk(r.portions) && !vus.has(r.id) && vus.add(r.id))
      .map(({ id, portions }) => ({ id, portions })),
    coches: garder(x?.coches, (v) => typeof v === 'string'),
  }
}

/** Reprend les données lues en écartant seulement ce qui est illisible. */
export function reparer(lu) {
  const c = objet(lu), f = objet(c.filtres)
  return {
    favoris: chaines(c.favoris),
    courses: lireCourses(c.courses),
    portions: garder(c.portions, portionsOk),
    temps: garder(c.temps, (v) => Number.isInteger(v) && v >= 0),
    cuisine: Object.fromEntries(Object.entries(objet(c.cuisine)).map(([id, v]) => [id, {
      etape: Number.isInteger(v?.etape) && v.etape >= 0 ? v.etape : 0, coches: chaines(v?.coches),
    }])),
    minuteurs: garder(c.minuteurs, (m) => typeof m?.nom === 'string' && m.duree > 0 && (Number.isFinite(m.fin) || Number.isFinite(m.reste))),
    filtres: {
      categorie: typeof f.categorie === 'string' ? f.categorie : '',
      temps: Number.isFinite(f.temps) ? f.temps : 0,
      difficulte: typeof f.difficulte === 'string' ? f.difficulte : '',
      regimes: chaines(f.regimes).filter((id) => REGIMES.some((r) => r.id === id)),
      sans: chaines(f.sans).filter((id) => ALLERGENES.some((a) => a.id === id)),
      favoris: f.favoris === true,
      saison: f.saison === true,
    },
  }
}

export const exporter = ({ favoris, courses, portions, temps }) =>
  JSON.stringify({ format: FORMAT, version: 1, favoris, courses, portions, temps }, null, 2)

/** Lit un fichier exporté ; lève une erreur lisible s'il ne convient pas. */
export function lireFichier(texte) {
  let d
  try { d = JSON.parse(texte) } catch { throw new Error('Ce fichier n’est pas lisible.') }
  if (d?.format !== FORMAT || d.version !== 1) throw new Error('Ce fichier n’est pas une exportation de Cuisine.')
  return reparer(d)
}

/** Ajoute les données lues sans rien écraser : ce qui est déjà réglé ici est gardé. */
export function fusionner(etat, lu) {
  const favoris = chaines([...etat.favoris, ...lu.favoris])
  const nouvelles = lu.courses.recettes.filter((r) => !etat.courses.recettes.some((x) => x.id === r.id))
  return {
    etat: {
      ...etat,
      favoris,
      courses: { recettes: [...etat.courses.recettes, ...nouvelles], coches: { ...lu.courses.coches, ...etat.courses.coches } },
      portions: { ...lu.portions, ...etat.portions },
      temps: { ...lu.temps, ...etat.temps },
    },
    favorisAjoutes: favoris.length - etat.favoris.length,
    recettesAjoutees: nouvelles.length,
  }
}
