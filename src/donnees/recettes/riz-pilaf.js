import { entier, ing, prudent } from './commun.js'

export default {
  id: 'riz-pilaf',
  nom: 'Riz pilaf',
  categories: ['cereales'],
  etiquettes: ['riz', 'accompagnement', 'pâtes et riz'],
  portions: 4,
  temps: { preparation: 10, cuisson: [20, 23], repos: 10 },
  difficulte: 'facile',
  // Sans gluten seulement avec de l'eau ou un bouillon certifié : non annoncé.
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Passoire fine', 'Casserole à fond épais avec couvercle', 'Petite casserole pour le bouillon', 'Fourchette'],
  ingredients: [
    ing('riz', 'Riz basmati ou long grain', 250, 'g', 'Riz', 'epicerie'),
    ing('bouillon', 'Bouillon de légumes', 375, 'ml', 'Riz', 'epicerie', { preparation: 'chaud, ou eau chaude', allergenesPossibles: ['gluten', 'celeri'] }),
    ing('oignon', 'Oignon jaune', 100, 'g', 'Riz', 'fruits-legumes', { preparation: 'ciselé' }),
    ing('beurre', 'Beurre', 30, 'g', 'Riz', 'cremerie', { allergenes: ['lait'] }),
    ing('laurier', 'Laurier', 1, 'feuille', 'Assaisonnement', 'epices', { facultatif: true, regle: entier }),
    ing('sel', 'Sel fin', 5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Rincer le riz', phase: 'preparation', ingredients: ['riz', 'bouillon'],
      texte: 'Rincer le riz jusqu\'à ce que l\'eau soit presque claire, puis l\'égoutter soigneusement. Chauffer le bouillon à part.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', duree: 3, minuteur: true, ingredients: ['beurre', 'oignon'],
      texte: 'Faire suer l\'oignon dans le beurre, sans le colorer.',
    },
    {
      titre: 'Nacrer le riz', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['riz'],
      texte: 'Ajouter le riz et remuer sans arrêt.', signe: 'grains translucides et luisants.',
    },
    {
      titre: 'Verser le bouillon', phase: 'cuisson', ingredients: ['bouillon', 'laurier', 'sel', 'poivre'],
      texte: 'Verser le bouillon chaud d\'un coup. Ajouter le laurier, le sel et le poivre, puis porter à frémissement.',
    },
    {
      titre: 'Cuire à couvert', phase: 'cuisson', duree: [15, 18], minuteur: true, ingredients: [],
      texte: 'Fermer hermétiquement et cuire à feu très doux, sans soulever le couvercle.',
      signe: 'liquide absorbé, petits trous à la surface.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Laisser reposer hors du feu, couvercle fermé, puis égrener à la fourchette.',
    },
  ],
  vigilance: [
    'Compter environ 1 volume de riz pour 1,5 volume de liquide, mais suivre d\'abord le paquet : cela dépend de la variété.',
    'Refroidir vite le riz cuit et ne pas le laisser à température ambiante : des bactéries peuvent s\'y développer, et le réchauffage ne détruit pas leurs toxines.',
  ],
  substitutions: [
    { ingredient: 'beurre', par: 'huile d\'olive', quantite: 30, unite: 'ml', limites: 'Avec de l\'eau ou un bouillon de légumes, le plat devient végétalien et sans lait.', allergenes: [] },
    { ingredient: 'bouillon', par: 'eau chaude', quantite: 375, unite: 'ml', limites: 'Goût plus neutre, sans le gluten ni le céleri possibles du bouillon.', allergenes: [] },
  ],
  conservation: { refrigerateur: 'À consommer sous 24 h.', rechauffage: 'Une seule fois, bien chaud.' },
  sources: [
    { titre: 'Riz pilaf', auteur: 'Aux Petits Chandeliers', url: 'https://aux-petits-chandeliers.fr/recette-riz-pilaf/' },
    { titre: 'Bien cuire le riz', auteur: 'OuiChef Academy', url: 'https://ouichefacademy.com/blog/bien-cuire-le-riz' },
  ],
  statut: 'validee',
  notes: [
    'Les 5 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ. Réduire le sel si le bouillon est déjà salé.',
    'Sans gluten seulement avec de l\'eau ou un bouillon certifié sans gluten.',
    'Les sources divergent sur le rinçage : Aux Petits Chandeliers le déconseille pour cette technique.',
  ],
}
