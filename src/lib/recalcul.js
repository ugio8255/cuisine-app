// Recalcul des portions. La recette de référence n'est jamais modifiée.
import { UNITES } from '../donnees/referentiels.js'
import { fmtN, fmtQuantite, net } from './format.js'

/**
 * Règles de recalcul d'un ingrédient (champ « regle ») :
 *  proportionnel  par défaut
 *  prudent        sel, épices, piment : { part } de la hausse appliquée, proportionnel à la baisse
 *  agent          levure chimique, gélatine… : proportionnel, à peser, avec avertissement
 *  liquide        { fixe } part qui s'évapore quel que soit le nombre de portions, ou { parts: [a, b] } fourchette
 *  entier         œufs, pièces entières : arrondi au { pas }, 1 par défaut, jamais sous { min }
 *  fixe           quantité inchangée
 * { note } : consigne de la recette, toujours affichée.
 * « part » et « parts » par défaut sont des conventions de prudence de l'application, pas des valeurs de recette.
 */
export const REGLES = ['proportionnel', 'prudent', 'agent', 'liquide', 'entier', 'fixe']
export const PART_PRUDENTE = 0.75
export const PARTS_LIQUIDE = [0.7, 1]

const bornes = (q) => (Array.isArray(q) ? q : [q, q])
const amorti = (f, part) => 1 + (f - 1) * part
const auPas = (x, pas) => net(Math.max(1, Math.round(net(x / pas))) * pas)

/** Arrondi lisible d'une masse ou d'un volume, dans l'unité de la recette. */
function arrondirMesure(x, unite, large) {
  const k = UNITES[unite]?.facteur ?? 1
  const base = x * k
  let pas = base < 10 ? 0.1 : 1
  if (large) pas = base < 2 ? 0.1 : base < 10 ? 0.5 : base < 100 ? 1 : base < 1000 ? 10 : 50
  return net((Math.round(net(base / pas)) * pas) / k)
}

export function recalculer(ing, portions, reference) {
  const f = portions / reference
  const regle = ing.regle ?? {}
  const type = regle.type ?? 'proportionnel'
  const notes = []
  if (regle.note) notes.push(regle.note)
  const gouter = () => { if (regle.gouter) notes.push('goûter et ajuster') }
  if (ing.quantite == null) {
    gouter()
    return { quantite: null, notes }
  }
  const { unite } = ing
  const ref = bornes(ing.quantite)
  if (f === 1) {
    gouter()
    return { quantite: { min: ref[0], max: ref[1], unite }, notes }
  }

  let brut
  if (type === 'fixe') brut = ref
  else if (type === 'prudent') brut = ref.map((q) => q * (f > 1 ? amorti(f, regle.part ?? PART_PRUDENTE) : f))
  else if (type === 'liquide' && regle.fixe != null) brut = ref.map((q) => regle.fixe + (q - regle.fixe) * f)
  else if (type === 'liquide') {
    const k = (regle.parts ?? PARTS_LIQUIDE).map((p) => amorti(f, p)).sort((a, b) => a - b)
    brut = [ref[0] * k[0], ref[1] * k[1]]
  } else brut = ref.map((q) => q * f)

  const pas = type === 'entier' ? regle.pas ?? 1 : UNITES[unite]?.pas
  let valeurs
  if (type === 'fixe') valeurs = brut
  else if (pas && (type === 'entier' || brut[0] >= pas)) {
    valeurs = brut.map((x) => Math.max(auPas(x, pas), regle.min ?? 0))
    if (valeurs.some((v, i) => Math.abs(v - brut[i]) > 0.005)) {
      notes.push(`arrondi, calcul exact : ${[...new Set(brut.map((x) => fmtN(x)))].join(' à ')}`)
    }
  } else valeurs = brut.map((x) => arrondirMesure(x, unite, type === 'prudent' || type === 'liquide'))

  if (type === 'fixe') notes.push('quantité inchangée')
  if (type === 'prudent' && f > 1) notes.push('hausse volontairement réduite')
  if (type === 'agent') notes.push('à peser avec précision, résultat à surveiller')
  if (type === 'liquide') notes.push('pas proportionnel aux portions : le besoin dépend aussi du récipient')
  if (type === 'liquide' && !regle.note) notes.push('commencer par le moins, ajouter au besoin')
  gouter()
  return { quantite: { min: valeurs[0], max: valeurs[1], unite }, notes }
}

/**
 * Ingrédients d'une étape. Entrée : un identifiant, ou { id } avec
 *  quantite  part de la quantité de référence utilisée ici
 *  solde     ce qui reste après les autres étapes, pour que la somme égale le total affiché
 *  mention   précision affichée, la quantité restant celle du total
 */
export function ingredientsEtape(recette, n, portions) {
  const calculer = (ing, quantite) => recalculer({
    ...ing, quantite, regle: ing.regle && quantite !== ing.quantite ? { ...ing.regle, min: undefined } : ing.regle, // minimum : sur le total seulement
  }, portions, recette.portions)
  const parts = recette.etapes.flatMap((s) => s.ingredients ?? []).filter((x) => x.quantite != null)
  return (recette.etapes[n].ingredients ?? []).map((x) => {
    const { id, quantite, solde, mention } = typeof x === 'string' ? { id: x } : x
    const ing = recette.ingredients.find((i) => i.id === id)
    const calcul = calculer(ing, quantite ?? ing.quantite)
    if (solde) {
      const pris = parts.filter((p) => p.id === id).reduce((t, p) => t + calculer(ing, p.quantite).quantite.max, 0)
      const reste = (v) => Math.max(0, net(v - pris))
      calcul.quantite = { ...calcul.quantite, min: reste(calcul.quantite.min), max: reste(calcul.quantite.max) }
    }
    // L'arrondi exact n'a de sens que sur le total.
    if (solde || quantite != null) calcul.notes = calcul.notes.filter((t) => !t.startsWith('arrondi'))
    // Une part décrite par sa mention n'a pas besoin de la précision générale (« prélevée à l'étape 4 »).
    return { ing: mention && quantite != null ? { ...ing, preparation: undefined } : ing, calcul, mention }
  })
}

/** Texte d'une étape : « {identifiant} » devient la quantité de cet ingrédient à cette étape. */
export function texteEtape(recette, n, portions) {
  const ingredients = ingredientsEtape(recette, n, portions)
  return recette.etapes[n].texte.replace(/\{([\w-]+)\}/g, (_, id) => fmtQuantite(ingredients.find((x) => x.ing.id === id).calcul.quantite))
}

/**
 * Durée d'une étape. Le nombre de portions ne la multiplie jamais : il la signale « à surveiller ».
 * Seule une table fournie par la recette (épaisseur, taille, récipient) peut la changer.
 */
export function dureeEtape(etape, { portions, reference, choix }) {
  const regle = etape.regleTemps
  const i = Number.isInteger(choix) && regle?.valeurs[choix] ? choix : regle?.reference
  return {
    duree: regle ? regle.valeurs[i].duree : etape.duree ?? null,
    choix: regle ? i : null,
    surveiller: etape.phase === 'cuisson' && portions !== reference,
  }
}

/** Minuteur d'une étape, en minutes : le bas de la fourchette, pour vérifier à temps. */
export function dureeMinuteur(etape, contexte) {
  if (!etape.minuteur) return null
  if (typeof etape.minuteur === 'number' && !etape.regleTemps) return etape.minuteur
  return bornes(dureeEtape(etape, contexte).duree)[0]
}

/** Minuteurs d'une étape : celui de sa durée, ou la liste « minuteurs » quand elle enchaîne plusieurs temps. */
export function minuteursEtape(etape, contexte) {
  if (etape.minuteurs) return etape.minuteurs.map((m) => ({ nom: m.nom, minutes: m.duree }))
  const minutes = dureeMinuteur(etape, contexte)
  return minutes ? [{ nom: null, minutes }] : []
}

/** Moule ou plat de même épaisseur : la surface suit les portions, donc les côtés suivent leur racine carrée. */
const coteMoule = (cm, recette, portions) => Math.round(cm * Math.sqrt(portions / recette.portions))

const tailleMoule = (r, portions) => (r.moule.diametre ? `${coteMoule(r.moule.diametre, r, portions)} cm`
  : `${coteMoule(r.moule.longueur, r, portions)} × ${coteMoule(r.moule.largeur, r, portions)} cm`)

/** Ustensiles pour ces portions : « {moule} » devient le moule à la taille conseillée. */
export const ustensilesPour = (r, portions) => (r.ustensiles ?? [])
  .map((u) => u.replace('{moule}', () => `${r.moule.nom} de ${tailleMoule(r, portions)}`))

/** Temps de cuisson donné pour un seul moule : moule conseillé et moule du repère, si les portions ont changé. */
export const repereMoule = (r, portions) => (r.temps.selonMoule && portions !== r.portions
  ? { conseille: coteMoule(r.moule.diametre, r, portions), repere: r.moule.diametre } : null)

function conseilMoule(recette, portions) {
  const { moule, portions: reference } = recette
  if (!moule || portions === reference) return []
  const cote = (cm) => coteMoule(cm, recette, portions)
  const taille = moule.diametre ? `${cote(moule.diametre)} cm de diamètre` : `${cote(moule.longueur)} × ${cote(moule.largeur)} cm`
  return [`${moule.nom} : environ ${taille}, pour garder la même épaisseur. ${moule.note}`]
}

/** Avertissements de récipient et conseils selon les portions, seulement si la recette les donne. */
export const avertissements = (recette, portions) => [
  ...(recette.conseilsPortions ?? []).filter((c) => portions >= (c.min ?? 0) && portions <= (c.max ?? Infinity)).map((c) => c.texte),
  ...conseilMoule(recette, portions),
  ...pieces(recette, portions),
  ...depassements(recette, portions),
]

/** Nombre de cuissons successives : fournées, ou pièces cuites une par une. */
export function fournees(recette, portions) {
  const c = (recette.capacites ?? []).find((x) => ['fournees', 'pieces'].includes(x.type))
  if (!c) return 1
  return c.type === 'pieces' ? Math.ceil(portions * c.parPortion) : Math.ceil(portions / c.portionsMax)
}

/** Ce qui est cuit à chaque fois, si l'étape se répète : « par crêpe », « par fournée ». */
export function parFournee(recette, etape, portions) {
  if (!etape.fournee || fournees(recette, portions) < 2) return null
  return recette.capacites.find((x) => x.type === 'pieces')?.piece ?? 'fournée'
}

const pieces = (recette, portions) => (recette.capacites ?? []).filter((c) => c.type === 'pieces').map((c) => {
  const n = fournees(recette, portions)
  return `${c.nom} : ${c.environ ? 'environ ' : ''}${n} ${n > 1 ? `${c.pluriel}, à cuire une par une` : c.piece}.${c.note ? ` ${c.note}` : ''}`
})

const depassements = (recette, portions) => (recette.capacites ?? [])
  .filter((c) => portions > c.portionsMax)
  .map((c) => (c.type === 'fournees'
    ? `${c.nom} : cuire en ${Math.ceil(portions / c.portionsMax)} fois, ${c.portionsMax} portion${c.portionsMax > 1 ? 's' : ''} au plus à chaque fois.`
    : `${c.nom} : prévoir un récipient plus grand au-delà de ${c.portionsMax} portions.`) + (c.note ? ` ${c.note}` : ''))
