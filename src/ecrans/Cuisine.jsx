import { useEcranAllume } from '../crochets.js'
import { Case } from '../champs.jsx'
import { Minuteur } from '../Minuteurs.jsx'
import { ingredientsEtape, minuteursEtape } from '../lib/recalcul.js'
import { Ingredient, Reperes, cleEtape, portionsDe } from './Fiche.jsx'

export default function Cuisine({ r, etat, maj }) {
  useEcranAllume()
  const { etape = 0, coches = [] } = etat.cuisine[r.id] ?? {}
  const n = Math.min(etape, r.etapes.length - 1)
  const s = r.etapes[n]
  const portions = portionsDe(etat, r)
  const cle = cleEtape(r, n)
  const regler = (v) => maj((e) => ({ cuisine: { ...e.cuisine, [r.id]: { etape: n, coches, ...e.cuisine[r.id], ...v } } }))
  const aller = (i) => { regler({ etape: i }); window.scrollTo(0, 0) }
  const basculer = (k) => regler({ coches: coches.includes(k) ? coches.filter((x) => x !== k) : [...coches, k] })
  const minuteurs = minuteursEtape(s, { portions, reference: r.portions, choix: etat.temps[cle] })
  const ingredients = ingredientsEtape(r, n, portions)
  const finir = () => {
    maj((e) => ({ cuisine: Object.fromEntries(Object.entries(e.cuisine).filter(([id]) => id !== r.id)) }))
    window.location.hash = `#/recette/${r.id}`
  }

  return (
    <>
      <div className="entete">
        <p>Étape {n + 1} sur {r.etapes.length} · {portions} portions</p>
        <a className="lien" href={`#/recette/${r.id}`}>Quitter</a>
      </div>
      <progress value={n + 1} max={r.etapes.length} aria-label="Avancement" />
      <section className="etape">
        <h2>{s.titre}</h2>
        {/* En tête : visible sans défiler, même sur un petit téléphone. */}
        {minuteurs.map(({ nom, minutes }, i) => (
          <Minuteur key={`${cle}-${i}-${minutes}`} cle={nom ? `${cle}|${i}` : cle} nom={nom ? `${s.titre} : ${nom}` : s.titre} etiquette={nom} minutes={minutes} etat={etat} maj={maj} />
        ))}
        {ingredients.length > 0 && (
          <div>
            <h3>Ingrédients de l'étape</h3>
            {ingredients.map(({ ing: i, ...calcule }) => (
              <Case key={i.id} coche={coches.includes(`${n}:${i.id}`)} onChange={() => basculer(`${n}:${i.id}`)}>
                <span className="ligne"><Ingredient ing={i} {...calcule} /></span>
              </Case>
            ))}
          </div>
        )}
        <p className="grand">{s.texte}</p>
        <Reperes r={r} n={n} etat={etat} maj={maj} />
        <Case coche={coches.includes(`${n}`)} onChange={() => basculer(`${n}`)}>Étape faite</Case>
      </section>
      <div className="commandes">
        <button type="button" className="bouton secondaire" disabled={n === 0} onClick={() => aller(n - 1)}>Précédent</button>
        {n < r.etapes.length - 1
          ? <button type="button" className="bouton" onClick={() => aller(n + 1)}>Suivant</button>
          : <button type="button" className="bouton" onClick={finir}>Terminer</button>}
      </div>
    </>
  )
}
