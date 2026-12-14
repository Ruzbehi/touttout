// Quartier 5 : Zaytouna Bay (réglé pour L = 4600) : hôtel Phoenicia et statue de Hariri, marina et tours de verre, église Mar Elias, Wadi Abou Jamil.

// Position (dans un plan de parallaxe k) d'un objet qui s'aligne avec un objet du trottoir placé en dxg (distance depuis le début de la zone)
// quand ce dernier est au milieu de l'écran
const posZT = (k, dxg) => 480 + k * (dxg - 480);

// Limites de la marina : la baie occupe [BAIE_X0, BAIE_X1] (distance depuis le début de la zone)
const BAIE_X0 = 1110,
  BAIE_X1 = 2290;
const PORTE_SAAB = 3300; // porte de la maison Elie Saab
const MARIES_X = 2700; // le couple devant Mar Elias

// Personnages de la zone, du début (Phoenicia) à la fin (Wadi Abou Jamil) ; dx = distance depuis le début de la zone
const FOULE_ZAYTOUNA = (() => {
  const r = mulberry32(2024),
    f = (o) => figurant(r, o),
    foule = [],
    marche = (dx, type) => foule.push(f({ dx, amp: 40 + r() * 80, vit: 14 + r() * 10, type }));
  // Phoenicia : grévistes avec pancartes devant l'hôtel, passants
  [
    [300, "GRÈVE"],
    [372, "إضراب"],
    [445, "GRÈVE"],
    [520, "كفى!"],
  ].forEach(([dx, t], i) =>
    foule.push(f({ dx, type: 4, dir: i % 2 ? -1 : 1, pancarte: { t, c: i % 2 ? "#b3261e" : "#1f1f1f" } })),
  );
  [130, 230, 560].forEach((dx, i) => marche(dx, [1, 2, 0][i]));
  // Statue de Hariri : visiteurs qui se recueillent et déposent des fleurs
  [820, 870, 1005].forEach((dx, i) => foule.push(f({ dx, type: [2, 4, 3][i], dir: i === 2 ? -1 : 1 })));
  [640, 1070].forEach((dx, i) => marche(dx, [0, 3][i]));
  // Zaytouna Bay : joggeurs sur le ponton, promeneurs
  for (let i = 0; i < 6; i++)
    foule.push(f({ type: 6, dx: 1170 + i * 190 + r() * 60, amp: 150 + r() * 150, vit: 60 + r() * 20, cad: 12, bas: "#1b2631" }));
  [1230, 1550, 1860, 2160].forEach((dx, i) => marche(dx, [1, 2, 4, 3][i]));
  // Mar Elias : cortège de mariage (invités, enfants au ballon) ; le couple est dessiné à part
  [
    [2560, 2, 1],
    [2600, 4, 1],
    [2645, 3, 1],
    [2760, 1, -1],
    [2800, 2, -1],
    [2840, 4, -1],
    [2880, 3, -1],
  ].forEach(([dx, type, dir]) => foule.push(f({ dx, type, dir })));
  [2625, 2775].forEach((dx, i) => foule.push(f({ dx, type: 5, saut: 8, dir: i ? -1 : 1, ballon: i ? ["#fff", "#f8bbd0"] : ["#fff", "#fdd835"] })));
  [2300, 2430, 3000, 3120].forEach((dx, i) => marche(dx, [0, 2, 1, 3][i]));
  // Wadi Abou Jamil : promeneurs devant les demeures et la synagogue
  [3420, 3500, 3760, 3980, 4120, 4250].forEach((dx, i) => marche(dx, [2, 4, 3, 1, 0, 2][i]));
  return foule;
})();

// Personnages particuliers (mariés, agents, diva) et tables de terrasse
const SPECIAUX_ZAYTOUNA = [
  { special: "marie", dx: MARIES_X - 12, dir: 1, phase: 0.3 },
  { special: "mariee", dx: MARIES_X + 12, dir: -1, phase: 0.7 },
  { special: "agent", dx: 3000, dir: 1, phase: 0.1 },
  { special: "agent", dx: PORTE_SAAB + 40, dir: -1, phase: 0.6 },
  { special: "agent", dx: 3535, dir: 1, phase: 0.35 },
  { special: "agent", dx: 3722, dir: -1, phase: 0.85 },
  { special: "agent", dx: 3905, dir: 1, phase: 0.5 },
  { special: "agent", dx: 4085, dir: -1, phase: 0.2 },
  { special: "diva", dx: 3165, dx2: PORTE_SAAB, phase: 0.2 },
];
const TERRASSES_ZAYTOUNA = [
  { dx: 1400, c1: "#1d9aa0", haut1: "#c0392b", haut2: "#f4efe2" },
  { dx: 1700, c1: "#e0a82e", haut1: "#2c6fa8", haut2: "#8e44ad" },
  { dx: 2010, c1: "#c0392b", haut1: "#2e7d32", haut2: "#f1c40f" },
];

// Trottoir de pierre ; ponton de bois le long de la marina
function dessinerTrottoirZaytouna(x0, L) {
  const t = SOL_Y - 34;
  rect(x0, t, L, 20, "#d3cdbd");
  for (let sx = x0; sx < x0 + L; sx += 44) rect(sx, t, 1, 20, "rgba(0,0,0,0.08)");
  rect(x0, t, L, 3, "#ebe6d6");
  rect(x0 + BAIE_X0, t, BAIE_X1 - BAIE_X0, 20, "#b8895a");
  for (let sx = x0 + BAIE_X0; sx < x0 + BAIE_X1; sx += 9) rect(sx, t, 1, 20, "rgba(60,35,15,0.35)");
  rect(x0 + BAIE_X0, t, BAIE_X1 - BAIE_X0, 3, "#d4a674");
  rect(x0, SOL_Y - 14, L, 3, "#e8e2d2");
  rect(x0, SOL_Y - 11, L, 2, "#8f8a7a");
  rect(x0, SOL_Y - 9, L, 9, "#6d6e71");
  for (let sx = x0; sx < x0 + L; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Bassin de la marina : eau turquoise scintillante, quai d'en face, murs de pierre aux extrémités
function dessinerBaie(x0) {
  const t = SOL_Y - 34,
    xa = x0 + BAIE_X0,
    xb = x0 + BAIE_X1,
    y0 = t - 84,
    g = ctx.createLinearGradient(0, y0, 0, t - 8);
  g.addColorStop(0, "#43c4b8");
  g.addColorStop(1, "#1d8a97");
  rect(xa, y0, xb - xa, 76, g);
  rect(xa, y0 - 6, xb - xa, 6, "#d8d0bd");
  for (let i = 0; i < 60; i++) {
    const x = xa + hachage(i) * (xb - xa);
    if (x + 30 < cam || x > cam + LARGEUR) continue;
    ctx.globalAlpha = 0.2 + 0.2 * Math.sin(temps * 2 + i);
    rect(x, y0 + 8 + hachage(i + 90) * 58, 8 + hachage(i + 5) * 20, 1.6, "#fff");
  }
  ctx.globalAlpha = 1;
  rect(xa, t - 10, xb - xa, 4, "#e2dccb");
  rect(xa, t - 6, xb - xa, 2, "#a9a28f");
  rect(xa - 16, y0 - 8, 16, 86, "#bdb6a3");
  rect(xb, y0 - 8, 16, 86, "#bdb6a3");
}

function dessinerZaytouna(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages, skyline lointaine de tours récentes
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  bande("skylineZaytouna", 0.3, t - 40 - ASSETS.skylineZaytouna.h);
  brume(0.25);

  // Plan 2 (0.55) : Phoenicia en chantier et voiture qui brûle, tours de verre derrière la baie et l'église, Grand Sérail sur la colline
  plan(x0, 0.55, (o) => {
    const y = t - 14;
    poser("phoenicia", o + posZT(0.55, 140), y);
    dessinerVoitureBrulee(o + posZT(0.55, 610), y, 0.85);
    rangee(
      o,
      ["tourVerre2", "tourVerre1", "tourVerre3", "tourVerre5", "tourVerre4", "tourVerre1", "tourVerre2", "tourVerre3", "tourVerre5", "tourVerre1", "tourVerre4", "tourVerre3", "tourVerre2"],
      posZT(0.55, 1120),
      y,
      1,
      6,
    );
    // Colline du Grand Sérail : il domine le quartier, bien plus haut que le reste du second plan
    const colline = 90,
      cx = o + posZT(0.55, 3150),
      sol = ctx.createLinearGradient(0, y - colline, 0, y);
    sol.addColorStop(0, "#7c9a58");
    sol.addColorStop(1, "#5c7a45");
    ctx.fillStyle = sol;
    ctx.beginPath();
    ctx.moveTo(cx - 120, y);
    ctx.quadraticCurveTo(cx - 40, y - colline, cx + 20, y - colline);
    ctx.lineTo(cx + 1300, y - colline);
    ctx.lineTo(cx + 1300, y);
    ctx.fill();
    rect(cx, y - colline, 1300, 10, "#cdbf9d"); // mur de soutènement en pierre
    for (let sx = cx; sx < cx + 1300; sx += 26) rect(sx, y - colline, 1, 10, "rgba(0,0,0,0.15)");
    [3220, 3700].forEach((dx) => poser("grandSerail", o + posZT(0.55, dx), y - colline, 1));
    [3180, 3560, 3980].forEach((dx) => poser("cypres", o + posZT(0.55, dx), y - colline + 8, 0.8));
    [3330, 3830].forEach((dx) => poser("pin", o + posZT(0.55, dx), y - colline + 8, 0.6));
  });
  brume(0.14);

  dessinerBaie(x0);

  // Plan 3 (0.8) : stèle de pierre, pavillons de la marina, église Mar Elias, maison Elie Saab, demeures de Wadi Abou Jamil et synagogue
  plan(x0, 0.8, (o) => {
    poser("monumentHariri", o + posZT(0.8, 820) - 32, t, 1);
    [1190, 2230].forEach((dx) => poser("restoBaie", o + posZT(0.8, dx) - 115, t, 1));
    poser("marElias", o + posZT(0.8, MARIES_X) - 150, t, 1);
    poser("maisonSaab", o + posZT(0.8, PORTE_SAAB) - 135, t, 1);
    poser("maison2", o + posZT(0.8, 3606) - 100, t, 1);
    poser("maison4", o + posZT(0.8, 3875) - 105, t, 1);
    poser("synagogue", o + posZT(0.8, 4225) - 170, t, 1);
    [-135, 135].forEach((dx) => poser("palmier", o + posZT(0.8, 4225) + dx - 50, t + 2, 0.75)); // palmiers devant la façade
    [2490, 3430, 4480].forEach((dx) => poser("cypres", o + posZT(0.8, dx), t, 1));
    [2950, 3700].forEach((dx) => poser("palmier", o + posZT(0.8, dx), t + 2, 1));
  });
  brume(0.07);

  // Plan 4 (1.0) : trottoir, pelouse de la statue, lampadaires, personnages, voitures banalisées
  dessinerTrottoirZaytouna(x0, L);
  const pied = SOL_Y - 16;
  [100, 500, 1060, 1500, 1900, 2300, 2700, 3100, 3500, 3900, 4300].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  ctx.fillStyle = "#4f9a43"; // pelouse en dôme devant la stèle
  ctx.beginPath();
  ctx.roundRect(x0 + 710, t - 14, 330, 26, 10);
  ctx.fill();
  rect(x0 + 710, t + 8, 330, 5, "#cfc7b2");
  for (let k = 0; k < 4; k++) poser("touffe", x0 + 730 + k * 80, t + 8, 0.8);
  [690, 1050].forEach((dx) => poser("palmier", x0 + dx, SOL_Y - 14, 1));
  poser("statueHariri", x0 + 900, SOL_Y - 17, 1);
  poser("fleurs", x0 + 838, SOL_Y - 13, 1);
  [
    ["banc", 330],
    ["banc", 1030],
    ["banc", 2150],
    ["banc", 3380],
    ["arbreRouge", 1360],
    ["arbreRouge", 2240],
    ["arbreRouge", 2520],
    ["arbreRouge", 3760],
    ["jardiniere", 1110],
    ["jardiniere", 3200],
  ].forEach(([nom, dx]) => poser(nom, x0 + dx, SOL_Y - 14, nom === "jardiniere" ? 0.7 : 1));
  // Yachts et voiliers amarrés devant la marina (ils tanguent doucement)
  [
    ["yacht1", 1450, 1],
    ["voilier", 1660, 0.95],
    ["yacht2", 1750, 1],
    ["yacht3", 1920, 1],
    ["voilier", 2040, 1],
    ["yacht2", 2110, 0.9],
  ].forEach(([nom, dx, e], i) => poser(nom, x0 + dx, t - 7 + Math.sin(temps * 1.3 + i * 1.7) * 1.6, e));
  TERRASSES_ZAYTOUNA.forEach((p) => dessinerTerrasse(p, x0));
  // Voitures banalisées garées (le chauffeur reste à son volant, les agents veillent à côté)
  [
    ["berline", 3010, 0.85],
    ["suv", 3560, 0.85],
    ["suv", 3930, 0.85],
  ].forEach(([nom, dx, e]) => poser(nom, x0 + dx, SOL_Y - 11, e));
  FOULE_ZAYTOUNA.forEach((p) => dessinerPassant(p, x0));
  SPECIAUX_ZAYTOUNA.forEach((p) => dessinerSpecial(p, x0));
  dessinerPetales(x0 + MARIES_X);
  ctx.restore();
}

DECORS.zaytouna = dessinerZaytouna;
