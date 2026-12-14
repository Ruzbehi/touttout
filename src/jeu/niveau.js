// Construction du niveau (plateformes, cafés, ennemis) et démarrage d'une partie.

// Crée une voiture, un taxi ou un porteur qui fait des allers-retours dans sa zone (L = largeur de la zone)
function creerVoiture(type, x0, rnd, dx, dir, L = ZONE_LARGEUR) {
  const d = DEFS_VEHICULES[type];
  return {
    type,
    w: d.w,
    h: d.h,
    x: x0 + dx,
    dir,
    v: d.v * (0.9 + rnd() * 0.3),
    min: x0 + 300,
    max: x0 + L - 60,
  };
}

function construireNiveau() {
  const rnd = mulberry32(1975);
  plateformes = [{ x: 0, y: SOL_Y, w: FIN_MONDE, h: 100, sol: true }];
  cafes = [];
  voitures = [];
  blocus = [];
  feux = [];
  ZONES.forEach((z, i) => {
    const x0 = z.x0,
      L = z.largeur,
      ratio = L / ZONE_LARGEUR;
    // Plateformes (+ café dessus) et cafés au sol : quantité proportionnelle à la largeur
    for (let k = 0; k < Math.round(4 * ratio); k++) {
      const p = {
        x: x0 + 250 + k * 300 + rnd() * 60,
        y: SOL_Y - (90 + rnd() * 50),
        w: 130 + rnd() * 40,
        h: 18,
      };
      plateformes.push(p);
      cafes.push({ x: p.x + p.w / 2, y: p.y - 28, pris: false });
    }
    for (let k = 0; k < Math.round(3 * ratio); k++)
      cafes.push({ x: x0 + 150 + k * 450 + rnd() * 100, y: SOL_Y - 30, pris: false });
    if (i === ZONES.length - 1) return; // pas de danger chez Téta
    // Voitures : zone 1 = liste fixe, autres zones = 2 par tranche de 1400 px
    if (i === 0) {
      VOITURES_AEROPORT.forEach((type, k) =>
        voitures.push(
          creerVoiture(
            type,
            x0,
            rnd,
            550 + k * ECART_VOITURES_AEROPORT + rnd() * 100,
            k % 2 ? 1 : -1,
            L,
          ),
        ),
      );
    } else {
      for (let k = 0; k < Math.round(2 * ratio); k++)
        voitures.push(
          creerVoiture(rnd() > 0.5 ? "van" : "taxi", x0, rnd, 600 + rnd() * (L - 800), -1, L),
        );
    }
    // Blocus : un par tranche de 1400 px
    if (i > 0)
      for (let k = 0; k < Math.round(ratio); k++)
        blocus.push({
          x: x0 + 950 + k * ZONE_LARGEUR + rnd() * 150,
          w: 80,
          h: 48,
          t: rnd() * DELAI_FEU_ARTIFICE,
        });
  });
}

function nouvellePartie() {
  construireNiveau();
  joueur = {
    x: 80,
    y: SOL_Y - 60,
    w: 34,
    h: 60,
    vx: 0,
    vy: 0,
    auSol: false,
    dir: 1,
    charbons: CHARBONS_INIT,
    invincible: 0,
  };
  cam = 0;
  score = 0;
  etat = "jeu";
}
