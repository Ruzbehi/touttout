// Boucle principale.

const PAS = 1 / 120; // pas de simulation fixe : le mouvement ne dépend plus des irrégularités de l'affichage

let dernier = 0,
  reste = 0;

function boucle(t) {
  const dt = Math.min((t - dernier) / 1000, 0.05); // plafonné pour éviter les sauts après un onglet inactif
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
