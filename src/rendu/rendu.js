// Rendu d'une image complète.

// Position du héros entre deux pas de simulation (a = avancement dans le pas, 0..1) et caméra qui en découle,
// alignée sur les pixels écran : décor, ennemis et héros restent rigoureusement synchrones
function interpolerJoueur(a) {
  if (!joueur) return;
  const j = joueur;
  xRendu = j.xPrec === undefined ? j.x : j.xPrec + (j.x - j.xPrec) * a;
  yRendu = j.yPrec === undefined ? j.y : j.yPrec + (j.y - j.yPrec) * a;
  cam = aligner(calculerCam(xRendu));
}

// Décors des quartiers visibles, bulles, sol et Téta : tout ce qui ne dépend pas de la partie en cours
function dessinerMonde() {
  ZONES.forEach((z) => {
    if (z.x0 + z.largeur > cam && z.x0 < cam + LARGEUR) dessinerFond(z);
  });
  dessinerBulles();
  dessinerSol();
  dessinerTeta();
}

function draw() {
  ctx.setTransform(RES, 0, 0, RES, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.clearRect(0, 0, LARGEUR, HAUTEUR);
  if (etat === "chargement") {
    dessinerChargement();
    return;
  }
  if (etat === "titre") {
    dessinerTitre();
    return;
  }
  ctx.save();
  ctx.translate(-cam, 0);
  dessinerMonde();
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
