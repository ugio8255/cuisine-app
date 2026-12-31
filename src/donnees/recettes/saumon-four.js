import { entier, ing, prudent } from './commun.js'

export default {
  id: 'saumon-four',
  nom: 'Pavés de saumon au four, citron et aneth',
  categories: ['poissons'],
  etiquettes: ['rapide'],
  portions: 4,
  temps: { preparation: 10, cuisson: [12, 16], precision: 'selon l\'épaisseur', repos: 17 },
  difficulte: 'facile',
  regimes: { vegetarien: false, sansGluten: true, sansLactose: true },
  ustensiles: ['Plat à four', 'Papier absorbant', 'Couteau', 'Thermomètre à sonde, facultatif'],
  ingredients: [
    ing('saumon', 'Pavés de saumon avec peau', 4, 'piece', 'Saumon', 'poissonnerie', { preparation: '150 g chacun', allergenes: ['poissons'], regle: entier }),
    ing('citron', 'Citron', 1, 'piece', 'Saumon', 'fruits-legumes'),
    ing('huile', 'Huile d\'olive', 15, 'ml', 'Saumon', 'epicerie'),
    ing('aneth', 'Aneth frais', 10, 'g', 'Saumon', 'fruits-legumes'),
    ing('sel', 'Sel fin', 4, 'g', 'Saumon', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 0.5, 'g', 'Saumon', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Tempérer le saumon', phase: 'repos', duree: 15, minuteur: true, ingredients: ['saumon'],
      texte: 'Sortir les pavés du réfrigérateur et les sécher avec du papier absorbant. Préchauffer le four à 180 °C en chaleur tournante, ou à 200 °C en chaleur statique.',
    },
    {
      titre: 'Assaisonner', phase: 'preparation', ingredients: ['saumon', 'huile', 'sel', 'poivre', { id: 'citron', mention: 'une moitié en rondelles' }],
      texte: 'Poser les pavés dans le plat, peau en dessous. Ajouter l\'huile, le sel et le poivre, puis les rondelles de citron. Garder le reste du citron pour le service.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', minuteur: true, recipient: true, fournee: true, ingredients: [], temperature: { valeur: 180, lieu: 'Four à chaleur tournante' },
      regleTemps: { critere: 'Épaisseur des pavés', reference: 0, valeurs: [{ nom: '2,5 cm', duree: 12 }, { nom: '3,5 cm', duree: [15, 16] }] },
      texte: 'Mesurer le pavé à l\'endroit le plus épais, choisir cette épaisseur ci-dessous, puis enfourner et lancer le minuteur.',
      signe: 'chair nacrée qui se sépare en lamelles, environ 50 à 55 °C à cœur selon le goût.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 2, minuteur: true, ingredients: [],
      texte: 'Laisser reposer les pavés hors du four.',
    },
    {
      titre: 'Finir et servir', phase: 'preparation', ingredients: [{ id: 'citron', mention: 'l\'autre moitié, en jus' }, 'aneth'],
      texte: 'Arroser de jus de citron et parsemer d\'aneth ciselé au moment de servir, pas avant la cuisson.',
    },
  ],
  vigilance: [
    'L\'épaisseur fixe le temps, pas le nombre de pavés ni leur poids.',
    'Un dépôt blanc abondant sur le poisson signale une cuisson trop forte.',
    'Entre 50 et 55 °C à cœur, le poisson reste peu cuit : pour une personne fragile, le cuire davantage.',
  ],
  capacites: [{ nom: 'Plat à four', type: 'fournees', portionsMax: 4, note: 'Une portion correspond à un pavé.' }],
  substitutions: [
    { ingredient: 'aneth', par: 'rien', limites: 'Le goût change, pas la cuisson.', allergenes: [] },
  ],
  conservation: { refrigerateur: '24 heures en boîte fermée.' },
  sources: [
    { titre: 'Saumon au four', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/saumon-au-four/' },
    { titre: 'Pavé de saumon au four', auteur: 'Plat et Recette', url: 'https://www.platetrecette.fr/pave-de-saumon-au-four/' },
  ],
  statut: 'validee',
  notes: ['Les 4 g de sel et 0,5 g de poivre pour 4 personnes sont des quantités de départ, à ajuster.'],
}
