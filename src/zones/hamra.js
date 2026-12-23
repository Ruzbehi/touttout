// Quartier 3 : Hamra (immeubles années 60/70, cafés, campus de l'AUB, passants).

// Passants de Hamra : cheminent d'avant en arrière sur le trottoir (amp = 0 : à l'arrêt)
const PASSANTS = (() => {
  const r = mulberry32(1961),
    choix = (t) => t[Math.floor(r() * t.length)];
  return Array.from({ length: 28 }, (_, i) => ({
    dx: 90 + i * 98 + r() * 60,
    amp: r() < 0.25 ? 0 : 40 + r() * 90,
    vit: 14 + r() * 16,
    phase: r() * 2,
    type: i % 6, // 0 étudiant, 1 homme à mallette, 2 femme en robe, 3 femme voilée, 4 homme, 5 enfant
    haut: choix([
      "#c0392b",
      "#2c6fa8",
      "#f4efe2",
      "#2e7d32",
      "#f1c40f",
      "#8e44ad",
      "#e67e22",
      "#34495e",
    ]),
    bas: choix(["#2c3e50", "#5d4037", "#34495e", "#7f8c8d", "#1b2631"]),
    peau: choix(["#f0c8a0", "#d9a577", "#b98059"]),
    cheveux: choix(["#1c1c1c", "#4a3220", "#7a5230", "#b8a07a"]),
    sac: choix(["#1f4e79", "#7b241c", "#2e4a2a", "#444"]),
    ech: 0.82 + r() * 0.12,
  }));
})();

// Chats autour de l'AUB : [distance, options de dessinerChat] ; sur le mur (plan 0.9) et sur le trottoir (plan 1.0)
const CHATS_MUR_AUB = [
  [770, { robe: "roux", pose: "dort", ech: 1.1 }],
  [880, { robe: "smoking", ech: 1.1, dir: -1, phase: 1 }],
  [1960, { robe: "tigre", ech: 1.1, phase: 2 }],
  [2160, { robe: "blanc", pose: "dort", ech: 1.1, dir: -1, phase: 3 }],
  [2300, { robe: "noir", pose: "marche", amp: 80, ech: 1.1, phase: 0.4 }],
  [2450, { robe: "roux", ech: 1.1, dir: -1, phase: 4 }],
];
const CHATS_HAMRA = [
  [640, { robe: "tigre", pose: "marche", amp: 90, ech: 1.2 }],
  [980, { robe: "roux", ech: 1.2, phase: 2 }],
  [1015, { robe: "blanc", ech: 1, dir: -1, phase: 5 }],
  [1420, { robe: "smoking", pose: "marche", amp: 130, ech: 1.2, phase: 0.9 }],
  [1760, { robe: "gris", pose: "dort", ech: 1.2 }],
  [2180, { robe: "tricolore", pose: "marche", amp: 70, ech: 1.2, phase: 1.5 }],
  [2620, { robe: "noir", ech: 1.2, dir: -1, phase: 3 }],
];

// Trottoir en dalles, bordure, puis chaussée pavée (les immeubles et l'AUB sont posés dessus)
function dessinerTrottoirHamra(x0, L) {
  const t = SOL_Y - 34;
  rect(x0, t, L, 20, "#cfc6b0");
  for (let sx = x0; sx < x0 + L; sx += 36) rect(sx, t, 1, 20, "rgba(0,0,0,0.09)");
  rect(x0, t, L, 3, "#e8e0cb");
  rect(x0, SOL_Y - 14, L, 3, "#e8e2d2");
  rect(x0, SOL_Y - 11, L, 2, "#8f8a7a");
  rect(x0, SOL_Y - 9, L, 9, "#6d6e71");
  for (let sx = x0; sx < x0 + L; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Quartier de Hamra (réglé pour L = 2800) : skyline, immeubles 60/70 en deux rangées, campus de l'AUB, trottoir animé
function dessinerHamra(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34; // ligne du trottoir, où se posent les immeubles
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages et skyline lointaine avec sa grue
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  bande("skylineHamra", 0.3, t - 30 - ASSETS.skylineHamra.h);
  brume(0.25);

  // Plan 2 (0.55) : rangée d'immeubles du fond, bâtiments du campus entre les pins
  plan(x0, 0.55, (o) => {
    const y = t - 14;
    rangee(o, ["immVerre", "immBeige", "immSlim", "immBrise", "immRose"], 0, y, 0.7);
    poser("pin", o + 690, y, 0.6);
    poser("batimentAUB", o + 800, y, 0.7);
    poser("cypres", o + 1130, y, 0.7);
    poser("batimentAUB", o + 1170, y, 0.7);
    poser("pin", o + 1500, y, 0.6);
    rangee(o, ["immMural", "immBeige", "immVerre", "immBrise", "immSlim", "immRose"], 1620, y, 0.7);
  });
  brume(0.15);

  // Plan 3 (0.75) : façades proches avec cafés et restaurants, avant et après le campus
  plan(x0, 0.75, (o) => {
    rangee(o, ["immBeige", "restoVerre", "immMural", "cafeTerrasse"], 10, t, 0.95);
    rangee(
      o,
      ["immRose", "kiosque", "immBrise", "cafeTerrasse", "immSlim", "restoVerre"],
      1560,
      t,
      0.95,
    );
  });
  brume(0.07);

  // Plan 4 (0.9) : platanes, mur et portail de l'AUB, College Hall, palmiers, pins
  plan(x0, 0.9, (o) => {
    const hall = o + 1000;
    poser("ficus", o + 240, t + 4, 0.9);
    poser("ficus", o + 500, t + 4, 0.9);
    poser("pin", o + 820, t, 0.95);
    poser("cypres", o + 1010, t, 1);
    poser("cypres", o + 2060, t, 1);
    for (let dx = 600; dx < 2520; dx += 240) poser("murAUB", o + dx, t, 1);
    poser("porteAUB", o + 640, t, 1);
    sprite("collegeHall", hall, t - 330);
    [330, 425, 560, 650, 735].forEach((px, k) =>
      poser("palmier", hall + px - 72, t + 2, k % 2 ? 1 : 1.08),
    );
    [150, 300, 780, 930].forEach((jx) => poser("jardiniere", hall + jx, t + 4, 0.8));
    poser("pin", o + 2020, t + 2, 1.05);
    poser("ficus", o + 2540, t + 4, 0.9);
    // les chats de l'AUB, perchés sur le mur du campus et au pied des jardinières
    const mur = t - ASSETS.murAUB.h + 3;
    CHATS_MUR_AUB.forEach(([dx, c]) => dessinerChat(o + dx, mur, c));
    [[125, "gris"], [320, "tricolore"], [905, "noir"]].forEach(([dx, robe], i) => dessinerChat(hall + dx, t + 4, { robe, dir: i % 2 ? -1 : 1, ech: 1.15, phase: i }));
  });

  // Plan 5 (1.0) : trottoir, lampadaires reliés par des fils, scooters garés, passants
  dessinerTrottoirHamra(x0, L);
  const pied = SOL_Y - 16;
  for (let k = 0; k < 7; k++) {
    const lx = x0 + 100 + k * 380;
    poser("lampeVille", lx, pied, 0.9);
    ctx.strokeStyle = "rgba(30,30,30,0.5)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx + 31, pied - 190 + 13);
    ctx.quadraticCurveTo(lx + 31 + 190, pied - 190 + 44, lx + 31 + 380, pied - 190 + 13);
    ctx.stroke();
  }
  [260, 1180, 1980, 2560].forEach((sx, n) => {
    for (let k = 0; k < 3; k++)
      poser((k + n) % 2 ? "scooterBleu" : "scooterRouge", x0 + sx + k * 46, SOL_Y - 11, 0.62);
  });
  PASSANTS.forEach((p) => dessinerPassant(p, x0));
  CHATS_HAMRA.forEach(([dx, c]) => dessinerChat(x0 + dx, SOL_Y - 17, c));
  ctx.restore();
}

DECORS.hamra = dessinerHamra;
