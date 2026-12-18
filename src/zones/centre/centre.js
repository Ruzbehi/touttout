// Quartier 7 : Centre-ville (réglé pour L = 7600) : place de l'Étoile et son horloge Rolex, Parlement, église grecque-orthodoxe, ruines romaines (presque déserts, gardés par l'armée et la police),
// puis An-Nahar, place des Martyrs et mosquée Mohammad el Amine, noirs de monde : la Thawra.

const CV_L = ZONES.find((z) => z.id === "centre").largeur;
const CV_ETOILE = 640, // distances depuis le début de la zone
  CV_PARLEMENT = 1850,
  CV_EGLISE = 2900,
  CV_RUINES = 3520,
  CV_THAWRA = 3960, // début de la foule, jusqu'à la cathédrale
  CV_NAHAR = 4560,
  CV_MARTYRS = 5650,
  CV_MOSQUEE = 6500,
  CV_CATHEDRALE = 7080;

// Nuées d'oiseaux : [distance, hauteur, nombre, graine] ; nombreuses dans les quartiers déserts
const NUEES_CV = [
  [250, 70, 38, 1],
  [700, 125, 26, 2],
  [1250, 60, 34, 3],
  [1900, 95, 40, 4],
  [2450, 58, 30, 5],
  [3000, 110, 36, 6],
  [3550, 70, 30, 7],
  [4100, 100, 20, 8],
  [5100, 70, 14, 9],
  [6000, 120, 14, 10],
  [6900, 80, 16, 11],
];

const r_cv = mulberry32(1982);

// Soldats (treillis vert) et policiers (treillis gris) : faction (amp 0) ou patrouille ; dir tourne le personnage
const FORCES_CV = [
  { type: "soldat", dx: 380, amp: 70 },
  { type: "policier", dx: 780, dir: -1, matraque: true },
  { type: "soldat", dx: 1010, amp: 60 },
  { type: "soldat", dx: 1330, dir: 1 },
  { type: "soldat", dx: 1600, amp: 45 },
  { type: "policier", dx: 1700, dir: 1, bouclier: true, matraque: true },
  { type: "policier", dx: 1775, dir: 1, bouclier: true, matraque: true },
  { type: "policier", dx: 1850, dir: -1, fusil: true },
  { type: "policier", dx: 1930, dir: -1, bouclier: true, matraque: true },
  { type: "soldat", dx: 2020, dir: -1 },
  { type: "soldat", dx: 2150, amp: 55 },
  { type: "policier", dx: 2480, amp: 60, fusil: true },
  { type: "soldat", dx: 2790, dir: 1 },
  { type: "policier", dx: 2960, dir: -1 },
  { type: "soldat", dx: 3180, amp: 70 },
  { type: "soldat", dx: 3360, dir: -1 },
  { type: "policier", dx: 3660, dir: 1, matraque: true },
  { type: "soldat", dx: 3760, amp: 60 },
  { type: "policier", dx: 3890, dir: 1, bouclier: true, matraque: true },
  { type: "soldat", dx: 3935, dir: 1 },
].map((f, i) => ({ amp: 0, phase: (i * 0.37) % 2, ech: 0.95, peau: ["#d9a577", "#e3b88f", "#b98059"][i % 3], ...f }));

// Quelques rares passants et des pigeons sur le trottoir
const PASSANTS_CV = [
  { dx: 530, type: 1, amp: 0, dir: 1 },
  { dx: 2640, type: 2, amp: 50, vit: 12 },
  { dx: 3300, type: 4, amp: 40, vit: 12 },
].map((o) => figurant(r_cv, { vit: 14, ...o }));
const PIGEONS_CV = [440, 468, 500, 1150, 1180, 2330, 2350, 2372, 3080, 3100, 3400].map((dx, i) => ({ dx, dir: i % 2 ? 1 : -1, phase: (i * 0.53) % 2 }));

// Foule des manifestants, d'An-Nahar à la cathédrale ; plus serrée à partir de la place des Martyrs
const FOULE_CV = fabriquerFoule(r_cv, CV_THAWRA, 5000, false).concat(fabriquerFoule(r_cv, 5000, CV_L - 40, true, [[CV_MARTYRS - 240, CV_MARTYRS + 240]]));
const CHANTS_CV = Array.from({ length: 13 }, (_, i) => ({ dx: 4100 + i * 265 + hachage(i) * 60, d: (i * 0.37) % 1 }));

// Trottoir de pavés clairs (place pavée) et chaussée
function dessinerTrottoirCentre(x0, L) {
  const t = SOL_Y - 34,
    a = Math.max(x0, cam - 20),
    b = Math.min(x0 + L, cam + LARGEUR + 20);
  rect(a, t, b - a, 20, "#cfc7b4");
  ctx.fillStyle = "rgba(90,80,60,0.22)";
  for (let sx = Math.ceil(a / 18) * 18; sx < b; sx += 18) {
    ctx.fillRect(sx, t + 4, 1, 6);
    ctx.fillRect(sx + 9, t + 14, 1, 6);
  }
  ctx.fillRect(a, t + 10, b - a, 1);
  rect(a, t, b - a, 3, "#ece6d4");
  rect(a, SOL_Y - 14, b - a, 3, "#e8e2d2");
  rect(a, SOL_Y - 11, b - a, 2, "#8f8a7a");
  rect(a, SOL_Y - 9, b - a, 9, "#6d6e71");
  for (let sx = Math.ceil(a / 12) * 12; sx < b; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Aiguilles de l'horloge, à l'heure réelle ; (cx, cy) = centre du cadran
function dessinerAiguilles(cx, cy, ech) {
  const d = new Date(),
    m = d.getMinutes() + d.getSeconds() / 60,
    h = (d.getHours() % 12) + m / 60;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#16181a";
  [[h * 30, 14, 2.4], [m * 6, 21, 1.6]].forEach(([deg, long, ep]) => {
    const a = (deg * Math.PI) / 180;
    ctx.lineWidth = ep * ech;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.sin(a) * long * ech, cy - Math.cos(a) * long * ech);
    ctx.stroke();
  });
  ctx.fillStyle = "#16181a";
  ctx.beginPath();
  ctx.arc(cx, cy, 2.2 * ech, 0, 7);
  ctx.fill();
}

// Massif de buis taillé au pied de la tour : îlot circulaire de la place de l'Étoile
function dessinerIlot(cx, t) {
  rect(cx - 112, t - 4, 224, 6, "#e3dcc8");
  ctx.fillStyle = "#2c6a33";
  ctx.beginPath();
  ctx.roundRect(cx - 108, t - 22, 216, 20, 9);
  ctx.fill();
  ctx.fillStyle = "#3f8744";
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc(cx - 100 + i * 12, t - 20 + (i % 2) * 2, 6, Math.PI, 0);
    ctx.fill();
  }
}

function dessinerCentre(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    k = 0.8;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages, nuées d'oiseaux
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  brume(0.22);
  plan(x0, 0.5, (o) => NUEES_CV.forEach(([dx, y, n, g]) => dessinerNuee(o + posZT(0.5, dx), y, n, g)));

  // Plan 2 (0.55) : rangée continue d'immeubles de pierre à l'italienne / ottomane (toits de tuiles, baies jumelées) derrière les monuments
  plan(x0, 0.55, (o) => {
    const noms = ["etoileD", "etoileA", "etoileF", "etoileE", "etoileB", "etoileC"];
    rangee(o, Array.from({ length: 26 }, (_, i) => noms[(i * 5) % noms.length]), posZT(0.55, -200), t - 14, 0.8, 8);
  });
  brume(0.1);

  // Plan 2b (0.65) : bâtiment aux tuiles rouges et clocher (ruines), UFA et Virgin Megastore derrière la statue
  plan(x0, 0.65, (o) => {
    const p = (nom, dx, ech) => poser(nom, o + posZT(0.65, dx) - (ASSETS[nom].w * ech) / 2, t, ech);
    p("seminaire", CV_RUINES - 120, 0.95);
    p("clocherRouge", CV_RUINES + 250, 0.95);
    p("ufa", CV_MARTYRS - 260, 0.95);
    p("virgin", CV_MARTYRS + 290, 0.95);
  });
  brume(0.06);

  // Plan 3 (0.8) : les monuments, du début à la fin
  plan(x0, k, (o) => {
    const p = (nom, dx, ech = 1) => poser(nom, o + posZT(k, dx) - (ASSETS[nom].w * ech) / 2, t, ech);
    // Place de l'Étoile : immeubles ocre autour de la tour de l'horloge et de son îlot
    p("etoileA", 270, 0.95);
    p("etoileC", 1010, 1);
    p("etoileB", 1310, 1);
    p("tourEtoile", CV_ETOILE, 1.05);
    dessinerIlot(o + posZT(k, CV_ETOILE), t);
    p("banian", CV_ETOILE - 270, 0.95);
    dessinerAiguilles(o + posZT(k, CV_ETOILE), t - 252 * 1.05 + 4, 1.05);
    // Parlement
    p("etoileA", 1520, 0.9);
    p("parlement", CV_PARLEMENT, 0.95);
    p("etoileB", 2230, 1);
    // Église grecque-orthodoxe
    p("etoileF", 2470, 0.85);
    p("egliseOrthodoxe", CV_EGLISE, 0.85);
    // Ruines romaines : vestiges à ras du sol et colonnes dressées
    p("ruinesRomaines", CV_RUINES + 90, 0.85);
    p("colonnesRomaines", CV_RUINES + 400, 0.95);
    // An-Nahar, Martyrs, mosquée et cathédrale
    p("anNahar", CV_NAHAR, 0.95);
    p("statueMartyrs", CV_MARTYRS, 0.92);
    p("mosqueeAmine", CV_MOSQUEE, 0.9);
    p("cathedraleStGeorges", CV_CATHEDRALE, 0.9);
  });
  brume(0.05);

  // Plan 3b (0.9) : arbres, lampadaires du Parlement, vestiges devant An-Nahar, murs de graffitis des Martyrs
  plan(x0, 0.9, (o) => {
    const p = (nom, dx, ech = 1) => poser(nom, o + posZT(0.9, dx) - (ASSETS[nom].w * ech) / 2, t, ech);
    [CV_PARLEMENT - 150, CV_PARLEMENT + 150].forEach((dx) => p("lampeCourbe", dx, 0.95));
    [CV_PARLEMENT - 100, CV_PARLEMENT + 100].forEach((dx) => p("ficus", dx, 0.55));
    [CV_EGLISE - 140, CV_EGLISE + 330].forEach((dx) => p("arbreRose", dx, 1));
    [CV_NAHAR - 120, CV_NAHAR + 150].forEach((dx) => p("ruinesRomaines", dx, 0.42));
    [CV_MARTYRS - 330, CV_MARTYRS + 330].forEach((dx) => p("murGraffiti", dx, 1.2));
    [CV_CATHEDRALE - 60, CV_CATHEDRALE + 150].forEach((dx) => p("ficus", dx, 0.8));
  });

  // Plan 4 (1.0) : trottoir, lampadaires, barrières devant le Parlement, pigeons, forces de l'ordre, foule
  dessinerTrottoirCentre(x0, L);
  const pied = SOL_Y - 14;
  [140, 540, 1000, 1500, 2260, 2700, 3250, 3700].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  [4200, 4700, 5250, 5800, 6300, 6850, 7350].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  [-130, -40, 50, 140].forEach((d) => poser("barriere", x0 + CV_PARLEMENT + d - 48, pied + 2, 1));
  [3050, 3720].forEach((dx) => poser("banc", x0 + dx, pied, 1));
  PIGEONS_CV.forEach((p) => dessinerPigeon(p, x0));
  PASSANTS_CV.forEach((p) => dessinerPassant(p, x0));
  FORCES_CV.forEach((p) => dessinerForce(p, x0));
  FOULE_CV.forEach((p) => dessinerManifestant(p, x0));
  CHANTS_CV.forEach((c) => dessinerChant(x0 + c.dx, SOL_Y - 172, c.d));
  ctx.restore();
}

DECORS.centre = dessinerCentre;
