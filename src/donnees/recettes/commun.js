/** Ingrédient sans allergène, sauf indication contraire dans « plus ». */
export const ing = (id, nom, quantite, unite, groupe, rayon, plus) => ({ id, nom, quantite, unite, groupe, rayon, allergenes: [], ...plus })

export const prudent = { type: 'prudent', gouter: true }
export const entier = { type: 'entier' }

/** Assaisonnement sans quantité dans la mission : « au goût », jamais chiffré. */
export const auGout = (id, nom, plus) => ing(id, nom, null, null, 'Assaisonnement', 'epices', { mesure: 'au goût', ...plus })
export const selPoivre = [auGout('sel', 'Sel fin'), auGout('poivre', 'Poivre noir moulu')]
