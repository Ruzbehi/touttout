// Quartier 8 : Saifi, rue de Damas et rue Monot (réglé pour L = 9400) : Paul, maisons de Saifi Village et Dermapro, église arménienne Saint-Grégoire à la sortie de la messe,
// falafels populaires, cafés à narguilé et tawlé, Falamanki caché derrière ses arbres (voituriers, 4x4 de luxe), maison jaune, tour Sodeco, restaurants de la rue Monot.
// Tout le monde est très aisé, sauf chez les falafels.

const DM_L = ZONES.find((z) => z.id === "damas").largeur;
const DM_FALA = 6750; // centre du parc du Falamanki : mur, arbres, parking (distance depuis le début de la zone)

// Rangée continue de façades au plan 0.8 : [sprite, échelle] ou ["#", vide en px]. Chaque façade est posée contre la précédente,
// POS_DM donne la position « nominale » de son centre (celle où le joueur passe devant elle)
const RANGEE_DM = [
  ["#", 60], ["saifiOrange", 0.95], ["#", 40], ["paul", 1], ["#", 60], ["saifiCreme", 0.95], ["#", 60],
  ["saifiJaune", 1], ["saifiRose", 1], ["dermapro", 1], ["saifiOcre", 1], ["saifiCreme", 0.95],
  ["saifiOcre", 0.9], ["#", 20], ["stGregoire", 0.9], ["#", 20], ["oeuf", 0.9], ["#", 70],
  ["falafelSahyoun", 0.9], ["falafelFreiha", 0.9], ["#", 60],
  ["cafeAmbar", 0.95], ["#", 120], ["cafeQahwa", 0.95], ["#", 60],
  ["#", 720],
  ["#", 120], ["maisonJaune", 0.95], ["#", 130],
  ["monotPierre", 0.95], ["monotEntrecote", 0.95], ["#", 30], ["monotRose", 0.95],
];
const POS_DM = {};
const FACADES_DM = [];
(() => {
  let q = 0;
  RANGEE_DM.forEach(([nom, e]) => {
    if (nom === "#") return void (q += e);
    const w = ASSETS[nom].w * e;
    (POS_DM[nom] = POS_DM[nom] || []).push(480 + (posZT(0.8, 0) + q + w / 2 - 480) / 0.8); // retour du plan 0.8 vers la position nominale
    FACADES_DM.push({ nom, e, q, w });
    q += w;
  });
})();
const P_DM = (nom, i = 0) => POS_DM[nom][i];

// Passants : générateur de groupes répartis entre deux distances (types : 1 = mallette, 2 = femme, 4 = homme, 5 = enfant)
const r_dm = mulberry32(1975);
function groupe(fabrique, de, a, n, extra = () => ({}), types = [2, 4, 1, 2, 4]) {
  return Array.from({ length: n }, (_, i) => {
    const dx = de + ((a - de) * (i + r_dm() * 0.7)) / n,
      type = types[i % types.length],
      marche = r_dm() < 0.55;
    return fabrique(r_dm, {
      dx,
      type,
      amp: marche ? 30 + r_dm() * 80 : 0,
      dir: r_dm() < 0.5 ? 1 : -1,
      courses: type === 2 && r_dm() < 0.6 ? [["#16181c", "#f2ead6", "#b3a07a"][Math.floor(r_dm() * 3)], "#e8e0d0"].slice(0, 1 + Math.floor(r_dm() * 2)) : undefined,
      telephone: type !== 5 && r_dm() < 0.12,
      ...extra(i),
    });
  });
}

const PORTE_EGLISE = P_DM("stGregoire") + 45;
const PASSANTS_DAMAS = [
  ...groupe(riche, 120, 1250, 8),
  ...groupe(riche, 1300, 2850, 11),
  // Sortie de messe : paroissiens endimanchés devant le portail, quelques enfants
  ...groupe(paroissien, PORTE_EGLISE - 230, PORTE_EGLISE + 250, 17, (i) => ({ amp: i % 3 === 0 ? 28 : 0, vit: 8 }), [2, 4, 2, 4, 5, 2, 4]),
  // Falafels : clientèle populaire, ouvriers en pause
  ...groupe(figurant, P_DM("falafelSahyoun") - 80, P_DM("falafelFreiha") + 120, 9, () => ({ vit: 16 }), [4, 9, 4, 0, 4, 2, 9]),
  ...groupe(riche, 5000, 6300, 6),
  ...groupe(riche, 6300, 7200, 5, () => ({ amp: 0 })),
  ...groupe(riche, 7250, 8200, 5),
  ...groupe(riche, 8250, 9350, 9),
].map((p) => ({ ...p, ech: Math.min(p.ech, 0.95) }));

// Voituriers : polos rouges qui courent entre les 4x4
const VOITURIERS_DM = [
  { dx: DM_FALA - 330, amp: 120, vit: 52, phase: 0.2 },
  { dx: DM_FALA + 20, amp: 180, vit: 44, phase: 1.1 },
  { dx: DM_FALA + 330, amp: 90, vit: 38, phase: 0.6 },
].map((o) => voiturier(r_dm, o));

// Tables de tawlé et de narguilé devant les cafés
const TAWLES_DM = [
  { dx: P_DM("cafeAmbar") - 90, haut1: "#f4efe2", haut2: "#1c2a44" },
  { dx: P_DM("cafeAmbar") + 140, haut1: "#d9c7a3", haut2: "#16181c" },
  { dx: P_DM("cafeQahwa") - 190, haut1: "#e8e0d0", haut2: "#7a8aa0" },
  { dx: P_DM("cafeQahwa") + 70, haut1: "#8c2e3a", haut2: "#f4efe2" },
];

// Terrasses chics de la rue Monot
const TERRASSES_DM = [
  { dx: P_DM("monotEntrecote") - 135, c1: "#c0392b", haut1: "#1c2a44", haut2: "#f2e6e0", sansNarguile: true },
  { dx: P_DM("monotRose") + 110, c1: "#c0392b", haut1: "#f4efe2", haut2: "#16181c", sansNarguile: true },
];

// Voitures de luxe du Falamanki : [sprite, position, échelle] ; rangée d'arrière-plan (sur le trottoir) et de premier plan (sur la chaussée)
const LOT_ARRIERE_DM = [["rangeBlanc", -300], ["gwagonBlanc", -150], ["bentayga", 0], ["rangeNoir", 150], ["gwagonNoir", 300], ["rangeBlanc", 450]];
const LOT_AVANT_DM = [["gwagonNoir", -330], ["rangeBlanc", -190], ["gwagonBlanc", -20], ["rangeNoir", 130], ["bentayga", 280], ["gwagonNoir", 430]];

const PIGEONS_DM = [P_DM("stGregoire") - 140, P_DM("stGregoire") - 112, P_DM("stGregoire") + 170, 1600, 1632, 2300, 5480, 5510].map((dx, i) => ({ dx, dir: i % 2 ? 1 : -1, phase: (i * 0.53) % 2 }));
const NUEES_DM = [[300, 80, 24, 1], [2100, 110, 30, 2], [3400, 70, 34, 3], [5200, 100, 20, 4], [7000, 75, 26, 5], [8600, 115, 22, 6]];

// Trottoirs : dalles claires, briques rouges à Saifi, pavés gris autour de l'église
const SEG_TROTTOIR_DM = [[0, 1250, "dalle"], [1250, 2850, "brique"], [2850, 4000, "pave"], [4000, DM_L, "dalle"]];
const STYLES_TROTTOIR_DM = {
  dalle: ["#d3cdbd", "#ebe6d6", "rgba(0,0,0,0.08)"],
  brique: ["#b5614a", "#d68b6e", "rgba(50,15,8,0.32)"],
  pave: ["#aaa89f", "#d0cec5", "rgba(0,0,0,0.2)"],
};

function dessinerTrottoirDamas(x0, L) {
  const t = SOL_Y - 34,
    vA = cam - 20,
    vB = cam + LARGEUR + 20;
  SEG_TROTTOIR_DM.forEach(([d0, d1, style]) => {
    const a = Math.max(x0 + d0, vA),
      b = Math.min(x0 + d1, vB);
    if (b <= a) return;
    const [base, bord, joint] = STYLES_TROTTOIR_DM[style];
    rect(a, t, b - a, 20, base);
    ctx.fillStyle = joint;
    if (style === "dalle") for (let sx = Math.ceil(a / 44) * 44; sx < b; sx += 44) ctx.fillRect(sx, t, 1, 20);
    else {
      const pas = style === "brique" ? 16 : 12;
      for (let sx = Math.ceil(a / pas) * pas; sx < b; sx += pas) {
        ctx.fillRect(sx, t + 3, 1, 7);
        ctx.fillRect(sx + pas / 2, t + 13, 1, 7);
      }
      ctx.fillRect(a, t + 10, b - a, 1);
    }
    rect(a, t, b - a, 3, bord);
  });
  const a = Math.max(x0, vA),
    b = Math.min(x0 + L, vB);
  rect(a, SOL_Y - 14, b - a, 3, "#e8e2d2");
  rect(a, SOL_Y - 11, b - a, 2, "#8f8a7a");
  rect(a, SOL_Y - 9, b - a, 9, "#6d6e71");
  for (let sx = Math.ceil(a / 12) * 12; sx < b; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Grille de fer forgé noir, pointes de lance au sommet (autour de l'église)
function dessinerGrille(x, w, y) {
  if (x + w < cam || x > cam + LARGEUR) return;
  ctx.fillStyle = "#1c1c20";
  ctx.fillRect(x, y - 30, w, 2.4);
  ctx.fillRect(x, y - 7, w, 2.4);
  for (let sx = x; sx <= x + w; sx += 8) {
    ctx.fillRect(sx, y - 34, 1.6, 34);
    ctx.beginPath();
    ctx.moveTo(sx - 1.4, y - 34);
    ctx.lineTo(sx + 0.8, y - 39);
    ctx.lineTo(sx + 3, y - 34);
    ctx.fill();
  }
}

// Ondes sonores des cloches : arcs qui s'éloignent du clocher
function dessinerCloches(x, y) {
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    const u = (temps * 0.55 + i / 3) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - u)})`;
    for (const d of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(x, y, 16 + u * 52, d < 0 ? Math.PI - 0.8 : -0.8, d < 0 ? Math.PI + 0.8 : 0.8);
      ctx.stroke();
    }
  }
}

// Vapeur qui s'échappe d'une friteuse à falafels
function dessinerVapeur(x, y) {
  if (x + 40 < cam || x - 40 > cam + LARGEUR) return;
  for (let i = 0; i < 6; i++) {
    const u = (temps * 0.5 + i / 6) % 1;
    ctx.fillStyle = `rgba(245,245,245,${0.45 * (1 - u)})`;
    ctx.beginPath();
    ctx.arc(x + Math.sin(u * 5 + i * 2) * 8, y - u * 46, 3 + u * 8, 0, 7);
    ctx.fill();
  }
}

function dessinerDamas(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34;
  const pose = (o, k) => (nom, dx, ech = 1, dy = 0) => poser(nom, o + posZT(k, dx) - (ASSETS[nom].w * ech) / 2, t + dy, ech);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages, skyline lointaine, nuées d'oiseaux
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  bande("skylineZaytouna", 0.3, t - 40 - ASSETS.skylineZaytouna.h);
  brume(0.22);
  plan(x0, 0.5, (o) => NUEES_DM.forEach(([dx, y, n, g]) => dessinerNuee(o + posZT(0.5, dx), y, n, g)));

  // Plan 2 (0.55) : rangée continue d'immeubles et de tours de verre
  plan(x0, 0.55, (o) => {
    const noms = ["saifiOcre", "tourVerre2", "saifiRose", "saifiCreme", "tourVerre3", "saifiJaune", "saifiOrange", "tourVerre1", "saifiCreme", "tourVerre5"];
    rangee(o, Array.from({ length: 32 }, (_, i) => noms[(i * 3) % noms.length]), posZT(0.55, -200), t - 14, 0.8, 8);
  });
  brume(0.12);

  // Plan 2b (0.65) : tours de verre derrière l'église, tour Sodeco derrière la maison jaune
  plan(x0, 0.65, (o) => {
    const p = pose(o, 0.65);
    p("tourVerre1", P_DM("stGregoire") - 250, 1);
    p("tourVerre4", P_DM("stGregoire") + 290, 1);
    p("sodeco", P_DM("maisonJaune") + 330, 0.9);
    p("tourVerre3", P_DM("monotRose") + 250, 1);
  });
  brume(0.07);

  // Plan 3a (0.8) : arbres du Falamanki, qui masquent entièrement le restaurant
  plan(x0, 0.8, (o) => {
    const p = pose(o, 0.8);
    p("pergola", DM_FALA, 1.2, -40);
    p("arbreDense3", DM_FALA - 330, 1.05);
    p("arbreDense1", DM_FALA - 150, 1.1);
    p("arbreDense2", DM_FALA + 20, 1.1);
    p("arbreDense3", DM_FALA + 190, 1.05);
    p("arbreDense1", DM_FALA + 370, 1);
    p("arbreDense2", DM_FALA - 430, 0.95);
    p("arbreDense1", DM_FALA + 520, 0.95);
    // Rangée de façades
    const base = o + posZT(0.8, 0);
    FACADES_DM.forEach((f) => {
      poser(f.nom, base + f.q, t, f.e);
      if (f.nom === "dermapro") [20, 130, 300].forEach((dx) => poser("lanterneMur", base + f.q + dx, t - 98, 0.95));
      if (f.nom === "saifiRose" || f.nom === "saifiOcre") poser("lanterneMur", base + f.q + 8, t - 96, 0.95);
      if (f.nom === "stGregoire") dessinerCloches(base + f.q + 54 * f.e, t - (ASSETS.stGregoire.h - 143) * f.e);
      if (f.nom === "falafelSahyoun") dessinerVapeur(base + f.q + 290 * f.e, t - 80 * f.e);
    });
  });
  brume(0.05);

  // Plan 3b (0.9) : arbre nu et feu de la rue Gouraud, haies, grille de l'église, mur du Falamanki couvert de bougainvillier, feux du carrefour Sodeco
  plan(x0, 0.9, (o) => {
    const p = pose(o, 0.9);
    p("arbreNu", P_DM("paul") - 250, 1);
    p("feuTricolore", P_DM("paul") - 170, 1);
    p("haie", P_DM("paul") - 200, 1);
    p("haie", P_DM("paul") - 70, 0.8);
    p("panneauStop", 1280, 1);
    [1500, 2250, 2600].forEach((dx) => p("jardiniereRonde", dx, 1));
    [-250, -165].forEach((d) => p("haie", P_DM("stGregoire") + d, 0.95));
    [P_DM("stGregoire") + 175, P_DM("stGregoire") + 255].forEach((dx) => p("haie", dx, 0.95));
    [-360, -60].forEach((d) => p("murFalamanki", DM_FALA + d, 1));
    [DM_FALA + 190, DM_FALA + 400].forEach((dx) => p("murFalamanki", dx, 1));
    p("enseigneFalamanki", DM_FALA + 20, 1, -76);
    [-260, 120, 410].forEach((d) => p("bougainvillier", DM_FALA + d, 0.8));
    p("feuTricolore", P_DM("maisonJaune") - 300, 1);
    p("feuTricolore", P_DM("maisonJaune") + 330, 1);
    LOT_ARRIERE_DM.forEach(([n, d]) => p(n, DM_FALA + d - 10, 0.78, -1));
    [P_DM("stGregoire") - 262, P_DM("stGregoire") + 168].forEach((dx) => dessinerGrille(o + posZT(0.9, dx), 110, t));
  });

  // Plan 4 (1.0) : trottoir, lampadaires, bornes de Saifi, voitures, voituriers, personnages et tables
  dessinerTrottoirDamas(x0, L);
  const pied = SOL_Y - 14;
  [200, 900, 1500, 2400, 3050, 3650, 4120, 5000, 5780, 6280, 7240, 7900, 8350, 9100].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  [1690, 1730, 1770, 2180, 2220, 2260, 2560].forEach((dx) => poser("boulePierre", x0 + dx, pied + 3, 0.7));
  [[1340, 1], [2810, 1], [3960, 1]].forEach(([dx]) => poser("banc", x0 + dx, pied, 1));
  poser("cabineValet", x0 + DM_FALA - 480, pied, 0.9);
  for (let i = 0; i < 9; i++) poser("cone", x0 + DM_FALA - 440 + i * 130, pied + 2, 0.9);
  LOT_AVANT_DM.forEach(([n, d]) => poser(n, x0 + DM_FALA + d, SOL_Y - 8, 0.92));
  poser("renault5", x0 + P_DM("monotEntrecote") + 230, SOL_Y - 8, 1);
  poser("rangeNoir", x0 + P_DM("monotRose") + 100, SOL_Y - 8, 0.92);
  PIGEONS_DM.forEach((p) => dessinerPigeon(p, x0));
  PASSANTS_DAMAS.forEach((p) => dessinerPassant(p, x0));
  VOITURIERS_DM.forEach((p) => dessinerPassant(p, x0));
  dessinerPretre({ dx: PORTE_EGLISE - 6, phase: 0.4, dir: -1 }, x0);
  TAWLES_DM.forEach((p) => dessinerTawle(p, x0));
  TERRASSES_DM.forEach((p) => dessinerTerrasse(p, x0));
  ctx.restore();
}

DECORS.damas = dessinerDamas;
