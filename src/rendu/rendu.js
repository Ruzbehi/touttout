// Rendu d'une image complète.

function draw() {
  ctx.setTransform(RES, 0, 0, RES, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.clearRect(0, 0, LARGEUR, HAUTEUR);
  if (etat === "titre") {
    dessinerTitre();
    return;
  }
  ctx.save();
  ctx.translate(-Math.round(cam), 0);
  ZONES.forEach((z) => {
    if (z.x0 + z.largeur > cam && z.x0 < cam + LARGEUR) dessinerFond(z);
  });

  dessinerSol();
  dessinerTeta();
  bonus.forEach((b) => {
    if (!b.pris) dessinerBonus(b);
  });
  blocus.forEach(dessinerBlocus);
  voitures.forEach(dessinerVoiture);
  avions.forEach(dessinerAvion);
  dessinerJoueur();
  ctx.restore();
  dessinerHUD();
  if (etat === "perdu" || etat === "gagne") dessinerFin();
}
