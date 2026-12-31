import { useEffect } from 'react'
import { useEtat, useRoute } from './crochets.js'
import { trouver } from './menu.js'
import { BarreMinuteurs } from './Minuteurs.jsx'
import Plats from './ecrans/Plats.jsx'
import Fiche from './ecrans/Fiche.jsx'
import Cuisine from './ecrans/Cuisine.jsx'
import Courses from './ecrans/Courses.jsx'
import Aide from './ecrans/Aide.jsx'

const ONGLETS = { plats: 'Plats', courses: 'Liste de courses', aide: 'Aide et sources' }

export default function App() {
  const { etat, maj, sauve } = useEtat()
  const { ecran, id } = useRoute()
  useEffect(() => { window.scrollTo(0, 0) }, [ecran, id])

  const recette = trouver(id)
  const props = { etat, maj }
  const parRecette = ecran === 'recette' || ecran === 'cuisine'
  const cuisine = ecran === 'cuisine' && recette
  const onglet = Object.hasOwn(ONGLETS, ecran) ? ecran : 'plats'
  let titre = onglet === 'plats' ? 'Cuisine' : ONGLETS[onglet]
  let contenu = { plats: <Plats {...props} />, courses: <Courses {...props} />, aide: <Aide {...props} /> }[onglet]
  if (parRecette) {
    titre = recette?.nom ?? 'Recette introuvable'
    if (cuisine) contenu = <Cuisine key={id} r={recette} {...props} />
    else if (recette) contenu = <Fiche key={id} r={recette} {...props} />
    else contenu = <section><p>Cette recette n'est pas au menu.</p><a className="bouton" href="#/plats">Voir les plats</a></section>
  }

  return (
    <div className={cuisine ? 'mode-cuisine' : undefined}>
      <header><h1>{titre}</h1></header>
      <main>
        {!sauve && <p className="avis danger" role="alert">Sauvegarde impossible dans ce navigateur : les réglages seront perdus à la fermeture.</p>}
        <BarreMinuteurs {...props} />
        {contenu}
        {!cuisine && <p className="version">Version {__APP_VERSION__}</p>}
      </main>
      {!cuisine && (
        <nav aria-label="Écrans">
          {Object.entries(ONGLETS).map(([k, nom]) => <a key={k} href={`#/${k}`} aria-current={k === onglet ? 'page' : undefined}>{nom}</a>)}
        </nav>
      )}
    </div>
  )
}
