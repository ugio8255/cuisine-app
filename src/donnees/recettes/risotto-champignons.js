import { entier, ing, prudent } from './commun.js'

export default {
  id: 'risotto-champignons',
  nom: 'Risotto aux champignons',
  categories: ['cereales'],
  etiquettes: ['cuisine italienne'],
  portions: 4,
  temps: { preparation: 15, cuisson: [34, 36], repos: 2 },
  difficulte: 'moyenne',
  // Sans gluten seulement avec un bouillon certifié : non annoncé.
  regimes: { vegetarien: true, sansGluten: false, sansLactose: false },
  ustensiles: ['Poêle', 'Sauteuse large avec couvercle', 'Casserole pour le bouillon', 'Louche', 'Cuillère en bois'],
  ingredients: [
    ing('riz', 'Riz arborio ou carnaroli', 320, 'g', 'Risotto', 'epicerie'),
    ing('bouillon', 'Bouillon de légumes', 1.2, 'l', 'Risotto', 'epicerie', { preparation: 'chaud', allergenesPossibles: ['gluten', 'celeri'] }),
    ing('oignon', 'Oignon jaune', 100, 'g', 'Risotto', 'fruits-legumes'),
    ing('ail', 'Ail', 1, 'gousse', 'Risotto', 'fruits-legumes', { regle: entier }),
    ing('vin', 'Vin blanc sec', 100, 'ml', 'Risotto', 'boissons', { facultatif: true, allergenes: ['sulfites'] }),
    ing('huile', 'Huile d\'olive', 30, 'ml', 'Risotto', 'epicerie'),
    ing('champignons', 'Champignons de Paris', 400, 'g', 'Garniture', 'fruits-legumes'),
    ing('beurre', 'Beurre', 50, 'g', 'Pour lier', 'cremerie', { allergenes: ['lait'] }),
    ing('parmesan', 'Parmesan râpé', 60, 'g', 'Pour lier', 'cremerie', { allergenes: ['lait'] }),
    ing('sel', 'Sel fin', 6, 'g', 'Assaisonnement', 'epices', { preparation: 'après avoir goûté le bouillon', regle: prudent }),
    ing('poivre', 'Poivre noir moulu', 1, 'g', 'Assaisonnement', 'epices', { regle: prudent }),
    ing('persil', 'Persil plat', 10, 'g', 'Assaisonnement', 'fruits-legumes', { facultatif: true }),
  ],
  etapes: [
    {
      titre: 'Sauter les champignons', phase: 'cuisson', duree: 8, minuteur: true, ingredients: [{ id: 'huile', quantite: 15 }, 'champignons'],
      texte: 'Émincer les champignons et les dorer dans la moitié de l\'huile, puis les réserver. Pendant ce temps, chauffer le bouillon à part et le garder frémissant.',
    },
    {
      titre: 'Faire suer l\'oignon', phase: 'cuisson', duree: 4, minuteur: true, ingredients: [{ id: 'huile', solde: true }, 'oignon', 'ail'],
      texte: 'Faire revenir l\'oignon et l\'ail hachés dans le reste d\'huile, sans les colorer.',
    },
    {
      titre: 'Nacrer le riz', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['riz'],
      texte: 'Ajouter le riz sans le rincer et remuer.', signe: 'grains brillants et translucides sur les bords.',
    },
    {
      titre: 'Évaporer le vin', phase: 'cuisson', duree: 2, minuteur: true, ingredients: ['vin'],
      texte: 'Verser le vin et remuer jusqu\'à ce qu\'il soit absorbé. Sans vin, passer directement à l\'étape suivante.',
    },
    {
      titre: 'Mouiller louche par louche', phase: 'cuisson', duree: [18, 20], minuteur: true, ingredients: [{ id: 'bouillon', mention: 'au fur et à mesure' }],
      texte: 'Ajouter une louche de bouillon chaud et remuer. Verser la suivante quand le riz a presque tout absorbé, et ainsi de suite.',
      signe: 'riz crémeux, encore légèrement ferme au centre.',
    },
    {
      titre: 'Lier et laisser reposer', phase: 'repos', duree: 2, minuteur: true, ingredients: ['beurre', 'parmesan', { id: 'champignons', mention: 'cuits, poids cru' }, 'sel', 'poivre', 'persil'],
      texte: 'Hors du feu, incorporer le beurre, le parmesan et les champignons. Goûter, puis saler et poivrer. Couvrir pendant le repos et parsemer de persil si on le souhaite.',
    },
  ],
  vigilance: [
    'Garder le bouillon toujours chaud : froid, il arrête la cuisson du riz.',
    'Ne pas rincer le riz : son amidon rend le risotto crémeux.',
    'Servir aussitôt : le risotto épaissit en attendant.',
  ],
  substitutions: [
    { ingredient: 'vin', par: 'rien, il est facultatif', limites: 'Le risotto est moins acide et cuit 2 min de moins.', allergenes: [] },
  ],
  conservation: { refrigerateur: '24 heures en boîte fermée, après un refroidissement rapide.', rechauffage: 'Avec un peu d\'eau, jusqu\'à ce que le riz soit très chaud.' },
  sources: [
    { titre: 'Risotto aux champignons', auteur: 'Cuisineo', url: 'https://www.cuisineo.com/recettes/risotto-champignons.html' },
    { titre: 'Risotto aux champignons crémeux', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/risotto-aux-champignons/' },
  ],
  statut: 'validee',
  notes: [
    'Les 6 g de sel et 1 g de poivre pour 4 personnes sont des quantités de départ. Saler seulement après avoir goûté le bouillon.',
    'Le parmesan est fabriqué avec de la présure animale : pour un repas végétarien strict, choisir un fromage adapté.',
  ],
}
