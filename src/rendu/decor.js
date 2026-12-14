// Rendu du fond de chaque quartier : ciel, décor propre au quartier (registre DECORS) et voile qui l'adoucit.

const DESATURATION_DECOR = 0.4; // 0 = couleurs d'origine, 1 = décor en gris ; fait ressortir le plan de jeu
const VOILE_DECOR = 0.1; // voile clair qui adoucit le contraste du décor

function dessinerFond(z) {
  const x0 = z.x0,
    g = ctx.createLinearGradient(0, 0, 0, SOL_Y);
  g.addColorStop(0, z.ciel[0]);
  g.addColorStop(1, z.ciel[1]);
  ctx.fillStyle = g;
  ctx.fillRect(x0, 0, z.largeur + 1, SOL_Y);
  dessinerDecor(z.id, x0, z.largeur);
  adoucirDecor(x0, z.largeur);
  texte(z.nom, x0 + 20, 140, 20, "rgba(0,0,0,0.35)");
}

// Désature et éclaircit légèrement tout le décor de la zone (le sol et les éléments de jeu, dessinés ensuite, gardent leurs couleurs)
function adoucirDecor(x0, L) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip();
  ctx.globalCompositeOperation = "saturation";
  ctx.fillStyle = `rgba(128,128,128,${DESATURATION_DECOR})`;
  ctx.fillRect(x0, 0, L, SOL_Y);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = `rgba(225,229,232,${VOILE_DECOR})`;
  ctx.fillRect(x0, 0, L, SOL_Y);
  ctx.restore();
}
