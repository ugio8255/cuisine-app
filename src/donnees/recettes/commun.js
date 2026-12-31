/** Ingrédient sans allergène, sauf indication contraire dans « plus ». */
export const ing = (id, nom, quantite, unite, groupe, rayon, plus) => ({ id, nom, quantite, unite, groupe, rayon, allergenes: [], ...plus })

export const prudent = { type: 'prudent', gouter: true }
export const entier = { type: 'entier' }
