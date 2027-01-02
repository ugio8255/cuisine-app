import { useState } from 'react'
import { UNITES } from '../donnees/referentiels.js'
import { SOURCES } from '../donnees/sources.js'
import { exporter, fusionner, lireFichier } from '../lib/etat.js'
import { fmtN } from '../lib/format.js'
import { PARTS_LIQUIDE, PART_PRUDENTE } from '../lib/recalcul.js'
import { telecharger } from '../telecharger.js'
import { Avis } from '../champs.jsx'
import { Sources } from './Fiche.jsx'

const pct = (x) => `${fmtN(x * 100)} %`
const ML_CAC = 5 // contenance usuelle de la cuillère à café de mesure

function Transfert({ etat, maj }) {
  const [message, setMessage] = useState(null)
  const importer = async (e) => {
    const champ = e.target
    const fichier = champ.files[0]
    if (!fichier) return
    try {
      const { etat: suite, favorisAjoutes, recettesAjoutees } = fusionner(etat, lireFichier(await fichier.text()))
      maj(suite)
      setMessage({ titre: 'Importation faite', texte: `Favoris ajoutés : ${favorisAjoutes}. Recettes ajoutées aux courses : ${recettesAjoutees}. Rien n'a été écrasé.` })
    } catch (err) {
      setMessage({ niveau: 'attention', titre: 'Importation impossible', texte: err.message })
    }
    champ.value = '' // permet de choisir à nouveau le même fichier
  }
  return (
    <section>
      <h2>Exporter et importer</h2>
      <p>Favoris, liste de courses et portions réglées restent sur cet appareil. Un fichier permet de les garder ou de les reprendre ailleurs.</p>
      <div role="status">{message && <Avis niveau={message.niveau} titre={message.titre}>{message.texte}</Avis>}</div>
      <div className="actions">
        <button type="button" className="bouton" onClick={() => telecharger(exporter(etat), 'cuisine-sauvegarde.json', 'application/json')}>Exporter</button>
        <label className="bouton secondaire">Importer<input className="sr" type="file" accept=".json,application/json" onChange={importer} /></label>
      </div>
    </section>
  )
}

export default function Aide({ etat, maj }) {
  return (
    <>
      <section>
        <h2>Recalcul des portions</h2>
        <p>La recette de référence ne change jamais. Seules les quantités affichées suivent le nombre de portions.</p>
        <dl>
          <div><dt>Ingrédients principaux</dt><dd>Proportionnels au nombre de portions.</dd></div>
          <div><dt>Sel, épices, piment</dt><dd>À la hausse, {pct(PART_PRUDENTE)} seulement de l'augmentation est appliquée, sauf règle propre à la recette. À la baisse, la dose est proportionnelle. Goûter et ajuster quand c'est indiqué.</dd></div>
          <div><dt>Levure chimique, gélatine</dt><dd>Proportionnelles, à peser avec précision. Une dose réduite au hasard empêcherait de lever ou de prendre.</dd></div>
          <div><dt>Liquides de cuisson</dt><dd>Règle propre à la recette, sinon une fourchette : {pct(PARTS_LIQUIDE[0])} à {pct(PARTS_LIQUIDE[1])} de la variation. L'évaporation dépend surtout du récipient.</dd></div>
          <div><dt>Œufs et pièces entières</dt><dd>Arrondis à une quantité réaliste, avec le calcul exact à côté.</dd></div>
          <div><dt>Temps de cuisson</dt><dd>Jamais multipliés par les portions. Ils changent seulement si la recette donne des durées selon l'épaisseur, la taille ou le récipient. Sinon, la mention « à surveiller » apparaît.</dd></div>
        </dl>
        <p className="aide">Les pourcentages ci-dessus sont des choix de prudence de l'application, pas des mesures.</p>
      </section>
      <section>
        <h2>Saison</h2>
        <p>Les mois sont ceux des ingrédients frais principaux, en France métropolitaine. Le filtre « De saison ce mois-ci » suit la date du téléphone.</p>
        <ul className="puces">
          <li>Placard, crèmerie, viande, poisson et conserves ne comptent pas. Un plat sans ingrédient frais de saison est faisable toute l'année : le filtre le montre à part, après ceux du mois.</li>
          <li>Comptent : les légumes présents à 150 g au moins, et les herbes qui font le plat.</li>
          <li>Ne comptent pas : oignon, ail, échalote, citron et herbes qui parfument seulement.</li>
          <li>Un plat à plusieurs légumes est de saison quand ils le sont tous.</li>
          <li>Cinq plats suivent des mois choisis pour la recette, qui s'écartent d'un à trois mois du calendrier de l'ADEME : soupe de butternut, gratin de chou-fleur, endives au jambon, velouté de céleri-rave et pot-au-feu.</li>
          <li>Ce sont des repères : la récolte varie selon la région, la variété et l'année. Les mois des herbes viennent de calendriers d'Auvergne-Rhône-Alpes.</li>
        </ul>
      </section>
      <section>
        <h2>Conversions</h2>
        <table>
          <tbody>
            <tr><th scope="row">1 c. à café</th><td>{ML_CAC} ml</td></tr>
            <tr><th scope="row">1 c. à soupe</th><td>{UNITES.cas.facteur * ML_CAC} ml, soit {UNITES.cas.facteur} c. à café</td></tr>
            <tr><th scope="row">1 cl</th><td>{UNITES.cl.facteur} ml</td></tr>
            <tr><th scope="row">1 l</th><td>{UNITES.l.facteur / UNITES.cl.facteur} cl, soit {fmtN(UNITES.l.facteur)} ml</td></tr>
            <tr><th scope="row">1 kg</th><td>{fmtN(UNITES.kg.facteur)} g</td></tr>
            <tr><th scope="row">Thermostat 6</th><td>environ 180 °C</td></tr>
            <tr><th scope="row">Thermostat 7</th><td>environ 210 °C</td></tr>
          </tbody>
        </table>
        <p className="aide">Cuillères de mesure rases. Un volume ne donne pas un poids : cela dépend de l'ingrédient. Le thermostat varie d'un four à l'autre.</p>
      </section>
      <section>
        <h2>Conservation</h2>
        <ul className="puces">
          <li>Réfrigérateur : entre 0 et +4 °C.</li>
          <li>Plat cuisiné : au réfrigérateur dans les 2 heures, jamais une nuit à température ambiante.</li>
          <li>Grande quantité : la répartir en petites portions pour qu'elle refroidisse plus vite.</li>
          <li>Plat fait à domicile : moins de 3 jours au réfrigérateur, sauf indication plus courte.</li>
          <li>Repas de bébé : pas plus de 48 heures à 4 °C.</li>
        </ul>
        <p className="aide">Repères de la fiche Anses citée plus bas. La fiche d'une recette peut être plus stricte.</p>
      </section>
      <section>
        <h2>Minuteurs</h2>
        <p>Un minuteur garde l'heure exacte même si l'application se recharge. La sonnerie demande que l'application reste ouverte et l'écran allumé : le téléphone peut la bloquer en veille.</p>
      </section>
      <Transfert etat={etat} maj={maj} />
      <section>
        <h2>Sources et limites</h2>
        <Sources liste={SOURCES} />
        <ul className="puces">
          <li>Seules les recettes sourcées et validées entrent au menu. La source figure sur chaque fiche.</li>
          <li>Les allergènes viennent des ingrédients déclarés. L'application ne connaît ni les traces ni la composition des marques.</li>
          <li>Aucune valeur nutritionnelle n'est donnée.</li>
        </ul>
      </section>
    </>
  )
}
