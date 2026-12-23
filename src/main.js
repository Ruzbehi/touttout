// Boucle principale.

const PAS = 1 / 120; // pas de simulation fixe : le mouvement ne dépend plus des irrégularités de l'affichage

let dernier = 0,
  reste = 0;

// Les horodatages de requestAnimationFrame fluctuent de quelques ms autour de la période réelle de l'écran.
// Un ennemi à 600 px/s transforme 1 ms d'erreur en 0,6 px de tremblement : on lisse donc la durée des images
// (médiane des dernières) tant que l'écart reste faible, sinon on garde la vraie durée (ralentissement, onglet inactif)
const recentes = [];

function dureeLissee(dt) {
  recentes.push(dt);
  if (recentes.length > 15) recentes.shift();
  const med = [...recentes].sort((a, b) => a - b)[recentes.length >> 1];
  return Math.abs(dt - med) < med * 0.25 ? med : dt;
}

function boucle(t) {
  const brut = Math.min((t - dernier) / 1000, 0.05); // plafonné pour éviter les sauts après un onglet inactif
  const dt = dureeLissee(brut);
  dernier = t;
  reste += dt;
  while (reste >= PAS) {
    if (joueur) {
      joueur.xPrec = joueur.x;
      joueur.yPrec = joueur.y;
    }
    update(PAS);
    reste -= PAS;
  }
  interpolerJoueur(reste / PAS);
  draw();
  requestAnimationFrame(boucle);
}

requestAnimationFrame((t) => {
  dernier = t;
  boucle(t);
});

charger();
