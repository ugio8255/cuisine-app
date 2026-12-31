import { ing, prudent } from './commun.js'

export default {
  id: 'lasagnes-bolognaise',
  nom: 'Lasagnes à la bolognaise',
  categories: ['pates-riz'],
  etiquettes: ['bœuf', 'cuisine italienne'],
  portions: 4,
  temps: { preparation: 25, cuisson: [86, 91], repos: 10 },
  difficulte: 'moyenne',
  regimes: { vegetarien: false, sansGluten: false, sansLactose: false },
  ustensiles: ['Sauteuse', 'Casserole', 'Fouet', '{moule}'],
  ingredients: [
    ing('huile', 'Huile d\'olive', 30, 'ml', 'Bolognaise', 'epicerie'),
    ing('oignon', 'Oignon jaune', 120, 'g', 'Bolognaise', 'fruits-legumes'),
    ing('carottes', 'Carottes', 80, 'g', 'Bolognaise', 'fruits-legumes'),
    ing('celeri', 'Céleri branche', 50, 'g', 'Bolognaise', 'fruits-legumes', { allergenes: ['celeri'] }),
    ing('ail', 'Ail', 2, 'gousse', 'Bolognaise', 'fruits-legumes'),
    ing('boeuf', 'Bœuf haché', 500, 'g', 'Bolognaise', 'boucherie'),
    ing('tomates', 'Tomates concassées avec leur jus', 400, 'g', 'Bolognaise', 'conserves'),
    ing('concentre', 'Concentré de tomate', 20, 'g', 'Bolognaise', 'conserves'),
    ing('beurre', 'Beurre', 50, 'g', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('farine', 'Farine', 50, 'g', 'Béchamel', 'epicerie', { allergenes: ['gluten'] }),
    ing('lait', 'Lait', 600, 'ml', 'Béchamel', 'cremerie', { allergenes: ['lait'] }),
    ing('muscade', 'Muscade râpée', 0.5, 'g', 'Béchamel', 'epices', { regle: prudent }),
    ing('feuilles', 'Feuilles de lasagnes sèches', 250, 'g', 'Montage', 'epicerie', { preparation: 'sans précuisson', allergenes: ['gluten'], allergenesPossibles: ['oeufs'] }),
    ing('parmesan', 'Parmesan râpé', 60, 'g', 'Montage', 'cremerie', { allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 8, 'g', 'Assaisonnement', 'epices', { preparation: 'pour les deux sauces', regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
  ],
  etapes: [
    {
      titre: 'Cuire les légumes', phase: 'cuisson', duree: 6, minuteur: true, ingredients: ['huile', 'oignon', 'carottes', 'celeri', 'ail'],
      texte: 'Hacher finement les légumes et l\'ail. Les faire revenir dans l\'huile, sans les colorer.',
    },
    {
      titre: 'Dorer le bœuf', phase: 'cuisson', duree: 8, minuteur: true, ingredients: ['boeuf'],
      texte: 'Ajouter la viande et la dorer en l\'émiettant.', signe: 'viande sans partie rosée.',
    },
    {
      titre: 'Mijoter la bolognaise', phase: 'cuisson', duree: 30, minuteur: true, ingredients: ['tomates', 'concentre', { id: 'sel', mention: 'une partie seulement' }, 'poivre'],
      texte: 'Ajouter les tomates, le concentré, une partie du sel et le poivre. Laisser mijoter à feu doux en remuant de temps en temps.',
      signe: 'sauce encore souple, pas sèche.',
    },
    {
      titre: 'Préparer le roux', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['beurre', 'farine'],
      texte: 'Fondre le beurre, ajouter la farine et remuer au fouet, sans colorer. La béchamel peut se faire pendant que la viande mijote.',
    },
    {
      titre: 'Épaissir la béchamel', phase: 'cuisson', duree: 5, minuteur: true, ingredients: ['lait', 'muscade', { id: 'sel', mention: 'le reste, selon le goût' }],
      texte: 'Verser le lait peu à peu en fouettant, puis laisser épaissir. Ajouter la muscade et ajuster le sel.', signe: 'béchamel coulante.',
    },
    {
      titre: 'Monter en trois couches', phase: 'preparation', recipient: true, ingredients: ['feuilles', 'parmesan'],
      texte: 'Préchauffer le four à 180 °C. Étaler un peu de sauce au fond du plat, puis alterner trois fois feuilles, bolognaise et béchamel. Couvrir entièrement les feuilles de sauce et finir par le parmesan.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', duree: [35, 40], minuteur: true, ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner et vérifier la cuisson au centre du plat.', signe: 'un couteau traverse les feuilles sans résistance et le dessus est doré.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', duree: 10, minuteur: true, ingredients: [],
      texte: 'Attendre avant de découper : les couches se tiennent mieux.',
    },
  ],
  vigilance: [
    'Les feuilles sèches cuisent dans l\'humidité des sauces : garder des sauces assez liquides et couvrir toute la pâte.',
    'Si la bolognaise a trop réduit, l\'allonger d\'un peu d\'eau chaude avant le montage.',
  ],
  moule: { nom: 'Plat à four', longueur: 25, largeur: 18, note: 'Vérifier la cuisson au couteau, au centre.' },
  substitutions: [
    { ingredient: 'boeuf', par: 'moitié bœuf, moitié porc haché', limites: 'Même poids total, viande bien cuite.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 jours en boîte fermée.', congelation: 'Possible, en parts.', rechauffage: 'À couvert au four, avec une cuillerée d\'eau.' },
  sources: [
    { titre: 'Lasagnes bolognaises', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/lasagne.html' },
    { titre: 'Lasagnes à la bolognaise maison', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/lasagnes/' },
  ],
  statut: 'validee',
  notes: [
    'Les 8 g de sel, 1 g de poivre et 0,5 g de muscade pour 4 personnes sont des quantités de départ, à ajuster.',
    'Pour la même quantité de feuilles, les deux sources mettent 800 g de tomates et un peu d\'eau : surveiller que la sauce reste assez liquide.',
  ],
}
