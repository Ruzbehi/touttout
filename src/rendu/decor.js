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
  adoucirDecor(x0, z.largeur, z.nuit);
  texte(z.nom, x0 + 20, 140, 20, z.nuit ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.35)");
}

// Dégradé horizontal d'une zone de nuit : réglage de jour aux deux bords (raccord avec les voisines), réglage de nuit au milieu
function degradeNuit(x0, L, jour, nuit) {
  const g = ctx.createLinearGradient(x0, 0, x0 + L, 0);
  g.addColorStop(0, jour);
  g.addColorStop(900 / L, nuit);
  g.addColorStop(1 - 420 / L, nuit);
  g.addColorStop(1, jour);
  return g;
}

// Désature et éclaircit légèrement tout le décor de la zone (le sol et les éléments de jeu, dessinés ensuite, gardent leurs couleurs)
// De nuit, les lumières restent vives et le voile est sombre
function adoucirDecor(x0, L, nuit) {
  const gris = `rgba(128,128,128,${DESATURATION_DECOR})`,
    voile = `rgba(225,229,232,${VOILE_DECOR})`;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip();
  ctx.globalCompositeOperation = "saturation";
  ctx.fillStyle = nuit ? degradeNuit(x0, L, gris, "rgba(128,128,128,0.12)") : gris;
  ctx.fillRect(x0, 0, L, SOL_Y);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = nuit ? degradeNuit(x0, L, voile, "rgba(8,10,35,0.1)") : voile;
  ctx.fillRect(x0, 0, L, SOL_Y);
  ctx.restore();
}
