import { ing, entier, selPoivre } from './commun.js'

export default {
  id: 'poireaux-vinaigrette',
  nom: 'Poireaux vinaigrette',
  categories: ['entrees-salades'],
  etiquettes: ['entrée', 'hiver', 'cuisine traditionnelle'],
  portions: 4,
  temps: { preparation: 15, cuisson: [15, 20], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: true },
  ustensiles: ['Grande casserole', 'Petite casserole pour l\'œuf', 'Écumoire', 'Torchon propre', 'Bol et fouet', 'Ficelle de cuisine, facultative'],
  ingredients: [
    ing('poireaux', 'Poireaux', 8, 'piece', 'Poireaux', 'fruits-legumes', { preparation: 'petits, ou moitié moins de gros' }),
    ing('oeuf', 'Œuf', 1, 'piece', 'Poireaux', 'cremerie', { preparation: 'dur', allergenes: ['oeufs'], regle: entier }),
    ing('moutarde', 'Moutarde', 1, 'cas', 'Vinaigrette', 'epices', { allergenes: ['moutarde'], allergenesPossibles: ['sulfites'] }),
    ing('vinaigre', 'Vinaigre de vin', 2, 'cas', 'Vinaigrette', 'epices', { allergenesPossibles: ['sulfites'] }),
    ing('huile', 'Huile', 6, 'cas', 'Vinaigrette', 'epicerie', { preparation: 'colza ou tournesol' }),
    ...selPoivre,
  ],
  etapes: [
    {
      titre: 'Parer et laver', phase: 'preparation', ingredients: ['poireaux'],
      texte: 'Couper les racines au ras et le vert foncé. Fendre le vert clair en croix, puis rincer tête en bas en écartant les feuilles. Ficeler en bottes, si on veut.',
    },
    {
      titre: 'Cuire poireaux et œuf', phase: 'cuisson', duree: [15, 20],
      minuteurs: [{ nom: 'Œuf', duree: 10 }, { nom: 'Poireaux', duree: 15 }],
      ingredients: ['poireaux', 'oeuf'],
      texte: 'Plonger les poireaux dans l\'eau bouillante salée. Cuire l\'œuf à part, à l\'eau bouillante, puis le passer à l\'eau froide.',
      signe: 'une lame entre dans le blanc sans résistance.',
    },
    {
      titre: 'Égoutter et presser', phase: 'preparation', ingredients: [],
      texte: 'Sortir les poireaux à l\'écumoire, retirer la ficelle et les presser doucement dans un torchon. Les laisser tiédir et écaler l\'œuf.',
    },
    {
      titre: 'Monter la vinaigrette', phase: 'preparation', ingredients: ['moutarde', 'vinaigre', 'huile', 'sel', 'poivre'],
      texte: 'Fouetter la moutarde avec le vinaigre, le sel et le poivre. Verser l\'huile en filet sans cesser de fouetter.',
      signe: 'la sauce est épaisse et opaque.',
    },
    {
      titre: 'Assaisonner et servir', phase: 'preparation', ingredients: [{ id: 'oeuf', mention: 'haché ou râpé' }],
      texte: 'Napper les poireaux encore tièdes de vinaigrette. Ajouter l\'œuf au moment de servir.',
    },
  ],
  vigilance: [
    'Le calibre fixe le temps : commencer à vérifier au couteau quand le minuteur sonne. De gros poireaux peuvent demander plus.',
    'Assaisonner tiède : les poireaux absorbent mieux la sauce.',
  ],
  erreurs: [
    'Ne pas assez cuire : le poireau reste filandreux et aucune sauce ne le rattrape.',
    'Mal presser : l\'eau rendue dilue la vinaigrette.',
  ],
  substitutions: [
    { ingredient: 'vinaigre', par: 'vinaigre de xérès', limites: 'La sauce est plus ronde.', allergenes: [] },
    { ingredient: 'huile', par: 'moitié huile d\'olive', limites: 'La sauce fige un peu au réfrigérateur.', allergenes: [] },
  ],
  conservation: { refrigerateur: '2 jours en boîte fermée, sans l\'œuf. Sortir 30 min avant de servir.', congelation: 'Déconseillée : les poireaux deviennent mous.' },
  sources: [
    { titre: 'Poireaux vinaigrette', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/poireaux-vinaigrette/' },
    { titre: 'Poireaux vinaigrette', auteur: 'SAQ', url: 'https://www.saq.com/fr/poireaux-vinaigrettes' },
  ],
  statut: 'validee',
  notes: [
    'Les 10 min de l\'œuf dur viennent de Ce qu\'on mange ce soir. Elles se passent pendant la cuisson des poireaux.',
    'Les deux sources mettent 2 œufs et une échalote. La SAQ cuit les poireaux à la vapeur et monte sa sauce avec un jaune d\'œuf cru et 250 ml d\'huile.',
  ],
}
