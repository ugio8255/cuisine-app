import { ing, prudent } from './commun.js'

export default {
  id: 'puree-pommes-de-terre',
  nom: 'Purée de pommes de terre',
  categories: ['legumes'],
  etiquettes: ['accompagnement'],
  portions: 4,
  temps: { preparation: 15, cuisson: [22, 27], repos: 0 },
  difficulte: 'facile',
  regimes: { vegetarien: true, sansGluten: true, sansLactose: false },
  ustensiles: ['Grande casserole', 'Petite casserole', 'Passoire', 'Presse-purée', 'Cuillère en bois'],
  ingredients: [
    ing('pommes-de-terre', 'Pommes de terre farineuses', 1, 'kg', 'Purée', 'fruits-legumes'),
    ing('lait', 'Lait entier', 200, 'ml', 'Purée', 'cremerie', { preparation: 'chaud', allergenes: ['lait'] }),
    ing('beurre', 'Beurre', 80, 'g', 'Purée', 'cremerie', { allergenes: ['lait'] }),
    ing('muscade', 'Muscade râpée', 0.5, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Cuire les pommes de terre', phase: 'cuisson', duree: [20, 25], minuteur: true, ingredients: ['pommes-de-terre', { id: 'sel', mention: 'une partie, dans l\'eau' }],
      texte: 'Éplucher les pommes de terre et les couper en morceaux de même taille. Les couvrir d\'eau froide salée, porter à frémissement, puis lancer le minuteur. Le temps dépend de la taille des morceaux.',
      signe: 'un couteau entre sans résistance.',
    },
    {
      titre: 'Égoutter et sécher', phase: 'cuisson', duree: 2, minuteur: true, ingredients: [],
      texte: 'Égoutter, remettre dans la casserole et sécher à feu doux en remuant. Pendant ce temps, chauffer le lait à part.',
    },
    {
      titre: 'Écraser et lier', phase: 'preparation', ingredients: ['beurre', 'lait', 'muscade', { id: 'sel', mention: 'le reste, selon le goût' }, 'poivre'],
      texte: 'Écraser au presse-purée. Incorporer le beurre, puis le lait chaud peu à peu, jusqu\'à la texture voulue. Ajouter la muscade et le poivre, puis ajuster le sel.',
      signe: 'purée lisse et souple.',
    },
  ],
  vigilance: [
    'Jamais de mixeur : la purée devient élastique.',
    'Bien sécher les pommes de terre : l\'eau restante rend la purée fade et liquide.',
  ],
  substitutions: [
    { ingredient: 'muscade', par: 'rien', limites: 'Le goût est plus neutre, la texture ne change pas.', allergenes: [] },
  ],
  conservation: { refrigerateur: '48 heures en boîte fermée.', rechauffage: 'À feu doux, avec un peu de lait si besoin.' },
  sources: [
    { titre: 'Purée maison', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/puree-maison.html' },
    { titre: 'Purée de pommes de terre maison', auteur: 'Gustant', url: 'https://gustant.fr/blogs/recettes-saison/puree-de-pommes-de-terre' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel, 1 g de poivre et 0,5 g de muscade pour 4 personnes sont des quantités de départ, à ajuster.',
    'Gustant cuit les pommes de terre avec leur peau et met 200 g de beurre pour 1 kg.',
  ],
}
