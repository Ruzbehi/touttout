// Personnages et effets de Mar Mikhaël : fêtards, mange-debout, halos, guirlandes, câbles électriques et fumée du silo.

const VERRES_MM = ["#f2a93a", "#c0345a", "#e8f4f8", "#6ad08a", "#8a2432"];

// Fêtard : tenue de sortie, souvent un verre à la main ; `saut` le fait danser les bras en l'air
function fetard(r, o) {
  const choix = (t) => t[Math.floor(r() * t.length)];
  return figurant(r, {
    haut: choix(["#f4efe2", "#16181c", "#e0475a", "#2fb3a4", "#f2b632", "#8a4ac8", "#3a6ad0", "#f07ab0"]),
    bas: choix(["#1b1b24", "#2c3e70", "#c9b79a", "#3a2a4a"]),
    verre: r() < 0.65 ? choix(VERRES_MM) : undefined,
    telephone: r() < 0.08,
    vit: 13,
    ...o,
  });
}

// Lueur ronde (lampadaire, enseigne, devanture) en coordonnées du monde ; couleur au format "r,g,b"
function halo(x, y, rayon, couleur, alpha = 0.35) {
  if (x + rayon < cam || x - rayon > cam + LARGEUR) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, rayon);
  g.addColorStop(0, `rgba(${couleur},${alpha})`);
  g.addColorStop(1, `rgba(${couleur},0)`);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = g;
  ctx.fillRect(x - rayon, y - rayon, rayon * 2, rayon * 2);
  ctx.restore();
}

// Passants qui montent ou s'assoient sur des escaliers : x = bord gauche du sprite (monde), geo = géométrie des marches,
// grimpeurs = { u (hauteur sur la volée, 0 en bas), v (vitesse), ecart (en travers, -0,5 à 0,5), p (figurant) }
function dessinerGrimpeurs(x, geo, grimpeurs = GRIMPEURS_MM) {
  const t = SOL_Y - 34,
    { h, cx, bas, haut, l0, l1 } = geo;
  grimpeurs
    .map((g) => ({ ...g, u: (g.u + temps * g.v) % 1 }))
    .sort((a, b) => b.u - a.u)
    .forEach(({ u, ecart, p }) => {
      const y = t - (h - (bas - u * (bas - haut)));
      ctx.save();
      ctx.translate(0, y - (SOL_Y - 20));
      dessinerPassant({ ...p, dx: x + cx + ecart * (l0 - (l0 - l1) * u), ech: 0.95 - 0.45 * u }, 0);
      ctx.restore();
    });
}

// Mange-debout : plateau rond, bouteilles de bière, verre et bougie
function dessinerMangeDebout(x) {
  if (x + 40 < cam || x - 40 > cam + LARGEUR) return;
  const y = SOL_Y - 20;
  rect(x - 1.5, y - 34, 3, 34, "#8d8a96");
  rect(x - 9, y - 2, 18, 2, "#8d8a96");
  rect(x - 17, y - 37, 34, 4, "#c9b79a");
  [[-12, "#2e7d4a"], [-6, "#8a5a1a"], [10, "#2e7d4a"]].forEach(([dx, c]) => {
    rect(x + dx, y - 47, 4, 10, c);
    rect(x + dx + 1, y - 51, 2, 4, c);
  });
  rect(x + 1, y - 43, 5, 6, "rgba(242,169,58,0.95)");
  rect(x - 3, y - 40, 2, 3, "#f4efe2");
  halo(x - 2, y - 42, 18 + Math.sin(temps * 9 + x) * 2, "255,170,70", 0.5);
}

// Guirlande d'ampoules tendue entre deux points, qui pend au milieu
function dessinerGuirlande(x1, x2, y, fleche = 14) {
  if (x2 < cam || x1 > cam + LARGEUR) return;
  ctx.strokeStyle = "rgba(20,18,28,0.9)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.quadraticCurveTo((x1 + x2) / 2, y + 2 * fleche, x2, y);
  ctx.stroke();
  const n = Math.floor((x2 - x1) / 24);
  for (let i = 1; i < n; i++) {
    const u = i / n,
      px = x1 + (x2 - x1) * u,
      py = y + 4 * fleche * u * (1 - u) + 3;
    if (px < cam - 10 || px > cam + LARGEUR + 10) continue;
    ctx.fillStyle = `rgba(255,190,80,${0.2 + 0.06 * Math.sin(temps * 3 + i * 2)})`;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, 7);
    ctx.fill();
    mains("#fff0b8", px, py, 2.2);
  }
}

// Poteaux électriques et enchevêtrement de câbles au-dessus de la rue ; de/a = distances depuis le début de la zone
function dessinerCables(x0, de, a, pas = 520) {
  const base = SOL_Y - 22;
  for (let d = de, i = 0; d < a; d += pas, i++) {
    const x = x0 + d,
      suivant = Math.min(x0 + a, x + pas);
    if (suivant < cam - 20 || x - 20 > cam + LARGEUR) continue;
    ctx.strokeStyle = "rgba(8,8,16,0.85)";
    for (let c = 0; c < 6; c++) {
      const y1 = base - 238 + c * 9 + (i % 2) * 6,
        y2 = base - 232 + ((c * 17) % 46),
        fleche = 14 + hachage(i * 7 + c) * 34;
      ctx.lineWidth = c % 3 ? 0.9 : 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.quadraticCurveTo((x + suivant) / 2, (y1 + y2) / 2 + fleche * 2, suivant, y2);
      ctx.stroke();
    }
    rect(x - 2.5, base - 246, 5, 246, "#2b2630");
    rect(x - 14, base - 240, 28, 3, "#2b2630");
    rect(x - 12, base - 216, 24, 3, "#2b2630");
    rect(x - 8, base - 204, 14, 18, "#4a4652"); // boîtier et pelote de fils
    ctx.lineWidth = 0.9;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(x + (k - 1) * 4, base - 182 + k * 3, 9 - k * 2, 0, Math.PI * 1.6);
      ctx.stroke();
    }
  }
}

// Fumée du silo : volutes qui montent et dérivent avec le vent ; (x, y) = foyer, ech = taille
function dessinerFumeeSilo(x, y, ech) {
  for (let i = 0; i < 22; i++) {
    const u = (temps * 0.07 + i / 22) % 1,
      px = x + (u * 150 + Math.sin(u * 9 + i * 2) * 12) * ech,
      py = y - u * 190 * ech;
    ctx.fillStyle = `rgba(${170 - u * 50},${160 - u * 45},${176 - u * 40},${0.45 * (1 - u)})`;
    ctx.beginPath();
    ctx.arc(px, py, (7 + u * 34) * ech, 0, 7);
    ctx.fill();
  }
}
