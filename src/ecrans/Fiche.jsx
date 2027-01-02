import { CATEGORIES } from '../donnees/categories.js'
import { ALLERGENES, DIFFICULTES, REGIMES } from '../donnees/referentiels.js'
import { Avis, Liste, Portions } from '../champs.jsx'
import { PORTIONS } from '../lib/etat.js'
import { fmtPlage, fmtQuantite } from '../lib/format.js'
import { avertissements, dureeEtape, fournees, parFournee, recalculer, repereMoule, texteEtape, ustensilesPour } from '../lib/recalcul.js'
import { CHAMPS_LEGUMES_SECS, allergenes, allergenesFacultatifs, allergenesPossibles, tempsPour } from '../lib/recettes.js'
import { ecrireMois, saisonDe } from '../lib/saisons.js'
import { Etoile } from './Plats.jsx'

const nomDe = (liste, id) => liste.find((x) => x.id === id)?.nom
const noms = (liste, ids) => ids.map((id) => nomDe(liste, id)).join(', ')
export const portionsDe = (etat, r) => etat.portions[r.id] ?? r.portions
export const cleEtape = (r, n) => `${r.id}|${n}`

export function Ingredient({ ing, calcul: { quantite, notes }, mention }) {
  const details = [mention, ing.preparation, ing.facultatif && 'facultatif', ...notes].filter(Boolean)
  return (
    <>
      <span>{ing.nom}{details.length > 0 && <small>{details.join(' · ')}</small>}</span>
      <b>{quantite ? fmtQuantite(quantite) : ing.mesure ?? 'selon le goût'}</b>
    </>
  )
}

/** Durée, température et repères d'une étape, communs à la fiche et au mode cuisine. */
export function Reperes({ r, n, etat, maj }) {
  const s = r.etapes[n]
  const portions = portionsDe(etat, r)
  const { duree, choix, surveiller } = dureeEtape(s, { portions, reference: r.portions, choix: etat.temps[cleEtape(r, n)] })
  const parFois = parFournee(r, s, portions)
  const moule = s.recipient && repereMoule(r, portions)
  return (
    <>
      {s.regleTemps && (
        <Liste label={s.regleTemps.critere} valeur={choix} options={s.regleTemps.valeurs.map((v, id) => ({ id, nom: v.nom }))}
          onChange={(v) => maj((e) => ({ temps: { ...e.temps, [cleEtape(r, n)]: Number(v) } }))} />
      )}
      {(duree || s.temperature) && (
        <p className="mesures">
          {duree && <span className="duree">{fmtPlage(duree)}{moule && ` pour ${moule.repere} cm`}{parFois && ` par ${parFois}`}{surveiller && ' · à surveiller'}</span>}
          {s.temperature && <span>{s.temperature.lieu} : {s.temperature.valeur} °C</span>}
        </p>
      )}
      {s.signe && <p className="signe"><b>C'est réussi quand :</b> {s.signe}</p>}
    </>
  )
}

const Puces = ({ titre, liste }) => liste?.length > 0 && (
  <section><h2>{titre}</h2><ul className="puces">{liste.map((x) => <li key={x}>{x}</li>)}</ul></section>
)
const Definitions = ({ paires }) => (
  <dl>{paires.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

export const Alertes = ({ r, portions }) => {
  const alertes = avertissements(r, portions)
  return alertes.length > 0 && <Avis niveau="attention" titre="Récipient et cuisson">{alertes.map((a) => <p key={a}>{a}</p>)}</Avis>
}

export default function Fiche({ r, etat, maj }) {
  const portions = portionsDe(etat, r)
  const regler = (n) => maj((e) => ({
    portions: { ...e.portions, [r.id]: n },
    courses: { ...e.courses, recettes: e.courses.recettes.map((x) => (x.id === r.id ? { ...x, portions: n } : x)) },
  }))
  const auxCourses = etat.courses.recettes.some((x) => x.id === r.id)
  const groupes = [...new Set(r.ingredients.map((i) => i.groupe ?? ''))]
  const presents = allergenes(r), facultatifs = allergenesFacultatifs(r), possibles = allergenesPossibles(r)
  const moule = repereMoule(r, portions)
  const { cuisson, total } = tempsPour(r, portions)
  const fois = fournees(r, portions)
  const pieces = r.capacites?.find((c) => c.type === 'pieces')
  const serie = pieces ? `pour ${fois} ${fois > 1 ? pieces.pluriel : pieces.piece}` : r.etapes.some((s) => s.fournee) && fois > 1 && `en ${fois} fournées`
  const temperatures = r.etapes.filter((s) => s.temperature)

  return (
    <>
      <section>
        <div className="entete">
          <p>{noms(CATEGORIES, r.categories)}</p>
          <Etoile r={r} etat={etat} maj={maj} />
        </div>
        <p><b>Saison :</b> {ecrireMois(saisonDe(r))}</p>
        <Definitions paires={[
          ['Préparation', fmtPlage(r.temps.preparation)], ['Cuisson', moule
            ? `à surveiller dans un moule de ${moule.conseille} cm (repère : ${fmtPlage(r.temps.cuisson)} pour ${moule.repere} cm)`
            : [fmtPlage(cuisson), r.temps.precision, serie].filter(Boolean).join(' ')],
          ['Repos', fmtPlage(r.temps.repos)], ['Total', moule ? `selon la cuisson (repère : ${fmtPlage(total)} pour ${moule.repere} cm)` : fmtPlage(total)],
          ['Difficulté', nomDe(DIFFICULTES, r.difficulte)],
          ['Régime', REGIMES.filter((x) => r.regimes[x.id]).map((x) => x.nom).join(', ')],
          ['Étiquettes', r.etiquettes?.join(', ')],
        ]} />
        <a className="bouton large" href={`#/cuisine/${r.id}`}>Cuisiner pas à pas</a>
      </section>

      <section>
        <h2>Ingrédients</h2>
        <div className="entete">
          <span>Portions<small>Référence : {r.portions}</small></span>
          <Portions valeur={portions} onChange={regler} {...PORTIONS} />
        </div>
        {portions !== r.portions && <button type="button" className="lien" onClick={() => regler(r.portions)}>Revenir à {r.portions} portions</button>}
        <Alertes r={r} portions={portions} />
        {groupes.map((g) => (
          <div key={g}>
            {g && <h3>{g}</h3>}
            <ul className="lignes">
              {r.ingredients.filter((i) => (i.groupe ?? '') === g).map((i) => <li key={i.id}><Ingredient ing={i} calcul={recalculer(i, portions, r.portions)} /></li>)}
            </ul>
          </div>
        ))}
        {auxCourses ? <a className="bouton large" href="#/courses">Voir la liste de courses</a> : (
          <button type="button" className="bouton large" onClick={() => maj((e) => ({ courses: { ...e.courses, recettes: [...e.courses.recettes, { id: r.id, portions }] } }))}>Ajouter aux courses</button>
        )}
      </section>

      <Puces titre="Ustensiles" liste={ustensilesPour(r, portions)} />
      {r.legumesSecs && (
        <section><h2>Légumes secs</h2><Definitions paires={Object.entries(CHAMPS_LEGUMES_SECS).map(([k, nom]) => [nom, r.legumesSecs[k]])} /></section>
      )}

      <section>
        <h2>Préparation</h2>
        <ol className="etapes">
          {r.etapes.map((s, n) => <li key={n}><h3>{s.titre}</h3><p>{texteEtape(r, n, portions)}</p><Reperes r={r} n={n} etat={etat} maj={maj} /></li>)}
        </ol>
      </section>

      {temperatures.length > 0 && (
        <section><h2>Températures</h2><Definitions paires={temperatures.map((s) => [s.titre, `${s.temperature.lieu} : ${s.temperature.valeur} °C`])} /></section>
      )}
      <Puces titre="Points de vigilance" liste={r.vigilance} />
      <Puces titre="Erreurs à éviter" liste={r.erreurs} />
      {r.substitutions?.length > 0 && (
        <section>
          <h2>Substitutions validées</h2>
          <ul className="puces">
            {r.substitutions.map((s) => (
              <li key={s.ingredient + s.par}><b>{r.ingredients.find((i) => i.id === s.ingredient).nom}</b> → {s.quantite && `environ ${fmtQuantite(recalculer(s, portions, r.portions).quantite)} ${/^[aeiouhéèêœ]/i.test(s.par) ? "d'" : 'de '}`}{s.par}. {s.limites}
                {s.allergenes.length > 0 && ` Allergènes : ${noms(ALLERGENES, s.allergenes)}.`}</li>
            ))}
          </ul>
        </section>
      )}
      {r.variantes?.length > 0 && (
        <section><h2>Variantes</h2>{r.variantes.map((v) => <div key={v.nom}><h3>{v.nom}</h3><p>{v.texte}</p></div>)}</section>
      )}
      {r.conservation && (
        <section><h2>Conservation</h2><Definitions paires={[
          ['Température ambiante', r.conservation.temperatureAmbiante], ['Réfrigérateur', r.conservation.refrigerateur], ['Congélation', r.conservation.congelation], ['Réchauffage', r.conservation.rechauffage]]} /></section>
      )}
      <section>
        <h2>Allergènes</h2>
        <p>{presents.length ? presents.map((id) => nomDe(ALLERGENES, id) + (facultatifs.includes(id) ? ' (ingrédient facultatif)' : '')).join(', ') : 'Aucun des 14 allergènes réglementaires dans les ingrédients déclarés.'}</p>
        {possibles.length > 0 && <p>Possibles selon le produit choisi : {noms(ALLERGENES, possibles)}.</p>}
        <p className="aide">Vérifier l'étiquette de chaque produit : la composition et les traces varient selon les marques.</p>
      </section>
      <section>
        <h2>Source</h2>
        <p><span className="statut">Recette validée</span></p>
        <Sources liste={r.sources} />
        {r.notes?.map((n) => <p key={n} className="aide">{n}</p>)}
      </section>
    </>
  )
}

export const Sources = ({ liste }) => (
  <ul className="puces">
    {liste.map((s) => (
      <li key={s.titre}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a> : s.titre}
        {[s.auteur, s.reference].filter(Boolean).map((x) => `, ${x}`)}{s.usage && <small>{s.usage}</small>}</li>
    ))}
  </ul>
)
