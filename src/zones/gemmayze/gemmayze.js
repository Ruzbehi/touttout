// Quartier 11 : Gemmayzé, de jour (réglé pour L = 6800) : restaurants à commencer par Mayrig, maisons traditionnelles et daraj colorés,
// Collège du Sacré-Cœur, maison, immeuble et musée Sursock, ministère des Affaires étrangères.

// Rangée de façades au plan 0.8 : [sprite, échelle] ou ["#", vide en px]
const RANGEE_GM = [
  ["#", 60], ["gmMayrig", 1], ["gmChef", 1], ["gmLost", 1], ["gmCouqley", 1], ["#", 16],
  ["gmDarajCouleurs", 1], ["gmOcre", 1], ["gmEnab", 1], ["gmGraffiti", 1], ["gmDarajPierre", 1], ["gmPierre", 1],
  ["#", 60], ["gmSacreCoeur", 1], ["#", 70], ["gmSursockMaison", 1], ["#", 20], ["gmSursockTour", 0.78], ["#", 60],
  ["gmMusee", 1], ["#", 90], ["gmMinistere", 1],
];
const POS_GM = {}; // centre de chaque façade, en distance depuis le début de la zone
const FACADES_GM = [];
(() => {
  let q = 0;
  RANGEE_GM.forEach(([nom, e]) => {
    if (nom === "#") return void (q += e);
    const w = ASSETS[nom].w * e;
    POS_GM[nom] = 480 + (posZT(0.8, 0) + q + w / 2 - 480) / 0.8;
    FACADES_GM.push({ nom, e, q, w });
    q += w;
  });
})();
const FACADE_GM = (nom) => FACADES_GM.find((f) => f.nom === nom);
const RESTOS_GM = ["gmMayrig", "gmChef", "gmLost", "gmCouqley", "gmOcre", "gmEnab"];

// Collines d'Achrafieh derrière la rue (même dessin qu'à Achrafieh, sans la descente)
const COLLINES_GM = [
  { k: 0.35, haut: 118, amp: 70, f1: 0.0046, f2: 0.012, ph: 2.6, chute: 0, couleurs: ["#b9cbb0", "#9db192"], graine: 211, ech: [0.22, 0.32], noms: ["achB2", "tourCourbe", "achB1", "tourGradins", "achB4", "achB3"] },
  { k: 0.55, haut: 56, amp: 46, f1: 0.0038, f2: 0.0101, ph: 0.9, chute: 0, couleurs: ["#a8c095", "#86a272"], graine: 307, ech: [0.34, 0.46], noms: ["achB1", "achB3", "achB5", "achB2", "achB4"] },
];
COLLINES_GM.forEach((p) => {
  const r = mulberry32(p.graine);
  p.bats = [];
  let lx = -LARGEUR;
  while (lx < ZONES.find((z) => z.id === "gemmayze").largeur * p.k + LARGEUR) {
    const nom = p.noms[Math.floor(r() * p.noms.length)],
      e = p.ech[0] + r() * (p.ech[1] - p.ech[0]),
      w = ASSETS[nom].w * e;
    p.bats.push([nom, lx + w / 2, e, Math.floor(r() * 12)]);
    if (r() < 0.6) p.bats.push([r() < 0.5 ? "cypres" : "pin", lx + w + 8 + r() * 24, 0.3 + r() * 0.25, 8]);
    lx += w * (1 + r() * 1.1);
  }
});

const r_gm = mulberry32(1926);

// Terrasses des restaurants et serveurs
const TERRASSES_GM = [
  ["gmMayrig", -78, "#f4efe2", "#1c2a44"], ["gmMayrig", 80, "#e8c268", "#8c2e3a"], ["gmChef", 34, "#2c6fa8", "#f4efe2"],
  ["gmLost", -44, "#16181c", "#d9c7a3"], ["gmCouqley", 40, "#f2e6e0", "#2f5d50"], ["gmOcre", -70, "#7a8aa0", "#c0392b"], ["gmEnab", 20, "#e8e0d0", "#16181c"],
].map(([nom, d, haut1, haut2], i) => ({ dx: POS_GM[nom] + d, haut1, haut2, sansParasol: true, sansNarguile: i % 3 !== 1 }));
const SERVEURS_GM = ["gmMayrig", "gmLost", "gmOcre"].map((nom, i) =>
  figurant(r_gm, { dx: POS_GM[nom] + 10, haut: "#f8f8f4", bas: "#16181c", plateau: true, amp: 90, vit: 26, phase: i * 0.7 }),
);

// Passants, écoliers en uniforme devant le Sacré-Cœur, invités chics devant le musée Sursock
const PASSANTS_GM = [
  ...groupe(riche, 100, POS_GM.gmCouqley + 150, 7),
  ...groupe(figurant, POS_GM.gmDarajCouleurs - 200, POS_GM.gmPierre + 150, 11, () => ({ lunettes: false })),
  ...groupe(riche, POS_GM.gmSursockMaison - 220, POS_GM.gmSursockTour + 120, 6),
];
const ECOLIERS_GM = Array.from({ length: 16 }, (_, i) =>
  figurant(r_gm, {
    dx: POS_GM.gmSacreCoeur - 380 + i * 50 + r_gm() * 24,
    type: i % 3 === 2 ? 0 : 5,
    ech: i % 3 === 2 ? 0.74 : 1,
    haut: "#f4f4f0",
    bas: "#1c2a5a",
    sac: ["#c0392b", "#1f4e79", "#2e7d32"][i % 3],
    amp: i % 4 === 1 ? 50 : 0,
    saut: i % 5 === 3 ? 4 : undefined,
    vit: 24,
  }),
);
const INVITES_GM = [-330, -296, -236, -206, -150, -112, -54, -24, 46, 78, 142, 172, 236, 266, 322].map((d, i) =>
  invite(r_gm, { dx: POS_GM.gmMusee + d, type: i % 2 ? 2 : 4, dir: i % 2 ? -1 : 1 }),
);

// Partisans devant le ministère : ils applaudissent, brandissent des pancartes et scandent « Ya Rais Patrick »
const PARTISANS_GM = Array.from({ length: 20 }, (_, i) =>
  figurant(r_gm, {
    dx: POS_GM.gmMinistere - 250 + i * 29 + r_gm() * 14,
    type: [4, 2, 1, 4, 2][i % 5],
    dir: i % 4 === 3 ? -1 : 1,
    applaudit: i % 5 !== 2 && i % 5 !== 4,
    pancarte: i % 5 === 2 ? { t: ["PATRICK !", "YA RAIS !"][i % 2], c: ["#c8202c", "#1f6a3a"][i % 2] } : undefined,
    saut: i % 5 === 4 ? 4 : undefined,
  }),
);
const BULLES_RAIS = [[-200, -132], [20, -168], [240, -138]]; // [écart au centre du ministère, hauteur]

const GAREES_GM = [["gmPierre", -90, "renault5"], ["gmPierre", 40, "renault5"], ["gmPierre", 170, "sportRouge"], ["gmSursockMaison", 90, "berlineNoire"], ["gmMusee", 420, "gwagonNoir"], ["gmCouqley", 60, "suvBlanc"]];
const DECOR_PLAN_GM = [
  ["ficus", "gmMayrig", -185, 0.55], ["ficus", "gmLost", 130, 0.5], ["ficus", "gmEnab", -130, 0.55], ["arbreFin2", "gmSacreCoeur", -290, 0.8], ["arbreFin1", "gmSacreCoeur", -180, 0.7],
  ["arbreFin2", "gmSacreCoeur", 200, 0.75], ["arbreFin1", "gmSacreCoeur", 300, 0.8], ["palmier", "gmSursockMaison", -190, 0.9],
  ["arbreFin2", "gmSursockTour", 105, 0.8], ["palmier", "gmMusee", -370, 1], ["palmier", "gmMusee", 370, 1],
];

// Chats de Gemmayzé : [façade de référence, écart à son centre, options] ; sur le trottoir
const CHATS_GM = [
  ["gmMayrig", -105, { robe: "roux", ech: 1.2 }], // il attend les restes de sujuk
  ["gmMayrig", 128, { robe: "noir", pose: "marche", amp: 50, ech: 1.2, phase: 1 }],
  ["gmLost", 60, { robe: "tigre", pose: "dort", ech: 1.2 }],
  ["gmOcre", 40, { robe: "tricolore", ech: 1.2, dir: -1, phase: 2 }],
  ["gmGraffiti", -40, { robe: "smoking", pose: "marche", amp: 80, ech: 1.2 }],
  ["gmPierre", 40, { robe: "gris", ech: 1.2, phase: 4 }],
  ["gmSacreCoeur", 130, { robe: "blanc", pose: "marche", amp: 90, ech: 1.2, phase: 0.6 }],
  ["gmSursockMaison", -150, { robe: "noir", ech: 1.2, dir: -1, phase: 5 }],
  ["gmMinistere", -300, { robe: "roux", pose: "marche", amp: 60, ech: 1.2, phase: 1.2 }],
];
// sur les marches des daraj : [escalier, hauteur sur la volée (0 en bas), position en travers, options]
const CHATS_DARAJ_GM = [
  ["gmDarajCouleurs", 0.12, -0.32, { robe: "noir", phase: 1 }],
  ["gmDarajCouleurs", 0.4, 0.28, { robe: "blanc", pose: "dort" }],
  ["gmDarajCouleurs", 0.68, -0.1, { robe: "roux", dir: -1, phase: 3 }],
  ["gmDarajPierre", 0.2, 0.3, { robe: "tigre", dir: -1, phase: 2 }],
  ["gmDarajPierre", 0.55, -0.28, { robe: "smoking", pose: "dort" }],
];

function dessinerTrottoirGM(x0, L, apresLaNuit) {
  const t = SOL_Y - 34,
    a = Math.max(x0, cam - 20),
    b = Math.min(x0 + L, cam + LARGEUR + 20);
  if (b <= a) return;
  rect(a, t, b - a, 20, "#d6cbb4");
  ctx.fillStyle = "rgba(0,0,0,0.1)";
  for (let sx = Math.ceil(a / 40) * 40; sx < b; sx += 40) ctx.fillRect(sx, t, 1, 20);
  rect(a, t, b - a, 3, "#efe6d0");
  rect(a, SOL_Y - 14, b - a, 3, "#eee6d4");
  rect(a, SOL_Y - 11, b - a, 2, "#8f8674");
  rect(a, SOL_Y - 9, b - a, 9, "#77726a");
  // on quitte le trottoir nocturne de Mar Mikhaël
  if (apresLaNuit && a < x0 + 600) {
    const nuit = ctx.createLinearGradient(x0, 0, x0 + 600, 0);
    nuit.addColorStop(0, "rgba(81,76,94,1)");
    nuit.addColorStop(1, "rgba(81,76,94,0)");
    rect(a, t, Math.min(b, x0 + 600) - a, 34, nuit);
  }
}

// Tapis rouge et potelets dorés au pied du grand escalier du musée
function dessinerTapisRouge(cx) {
  if (cx + 420 < cam || cx - 420 > cam + LARGEUR) return;
  rect(cx - 300, SOL_Y - 26, 600, 12, "#a81c28");
  rect(cx - 300, SOL_Y - 26, 600, 2, "#d8b04a");
  for (let x = cx - 300; x <= cx + 300; x += 100) {
    rect(x - 1.5, SOL_Y - 48, 3, 26, "#c9a227");
    mains("#e8c64a", x, SOL_Y - 49, 3.4);
    if (x < cx + 300) {
      ctx.strokeStyle = "#8a1420";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, SOL_Y - 45);
      ctx.quadraticCurveTo(x + 50, SOL_Y - 30, x + 100, SOL_Y - 45);
      ctx.stroke();
    }
  }
}

// Garde en faction devant la guérite du ministère
function dessinerGarde(x) {
  if (x + 30 < cam || x - 30 > cam + LARGEUR) return;
  const y = SOL_Y - 20;
  rect(x - 6, y - 28, 5, 28, "#3a4a28");
  rect(x + 1, y - 28, 5, 28, "#3a4a28");
  rect(x - 8, y - 4, 7, 4, "#16141a");
  rect(x + 1, y - 4, 7, 4, "#16141a");
  rect(x - 8, y - 52, 16, 26, "#55663a");
  rect(x - 8, y - 32, 16, 3, "#2a2a20");
  mains("#d9a577", x, y - 59, 6.4);
  rect(x - 7, y - 68, 14, 6, "#8a1c24"); // béret
  rect(x + 2, y - 60, 1.8, 1.8, "#222");
  rect(x - 10, y - 50, 3, 34, "#22201c"); // fusil au repos
}

function dessinerGemmayze(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    monde = (k, q) => x0 * k + posZT(k, 0) + q + cam * (1 - k);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages et oiseaux ; plan 2 : les collines d'Achrafieh
  bande("nuage", 0.1, 54);
  bande("nuage", 0.2, 112);
  plan(x0, 0.4, (o) => [[900, 90, 20, 3], [3300, 75, 24, 1], [5700, 100, 22, 5]].forEach(([dx, y, n, g]) => dessinerNuee(o + posZT(0.4, dx), y, n, g)));
  plan(x0, COLLINES_GM[0].k, (o) => dessinerColline(o, COLLINES_GM[0].k, COLLINES_GM[0]));
  brume(0.18);
  plan(x0, COLLINES_GM[1].k, (o) => dessinerColline(o, COLLINES_GM[1].k, COLLINES_GM[1]));
  brume(0.08);
  fonduCiel(x0, 1, 520, ZONES.find((z) => z.id === "gemmayze").ciel); // même lever du jour qu'au bout de Mar Mikhaël : pas d'arête au raccord

  // Plan 3 (0.8) : la rue
  plan(x0, 0.8, (o) => {
    const base = o + posZT(0.8, 0),
      m = FACADE_GM("gmMinistere");
    FACADES_GM.forEach((f) => poser(f.nom, base + f.q, t, f.e));
    rect(base + m.q + 556, t - 290, 4, 150, "#8a8c90"); // mât et drapeau dans le jardin du ministère
    dessinerDrapeau(base + m.q + 560, t - 288, 66);
  });

  // grimpeurs des escaliers
  [["gmDarajCouleurs", DARAJ_COULEURS], ["gmDarajPierre", DARAJ_PIERRE]].forEach(([nom, geo]) => {
    const x = monde(0.8, FACADE_GM(nom).q),
      { h, cx, bas, haut, l0, l1 } = geo;
    dessinerGrimpeurs(x, geo);
    CHATS_DARAJ_GM.filter(([escalier]) => escalier === nom).forEach(([, u, ecart, c]) =>
      dessinerChat(x + cx + ecart * (l0 - (l0 - l1) * u), t - (h - (bas - u * (bas - haut))), { ech: 1.15 - 0.35 * u, ...c }),
    );
  });
  // un chat fait la sieste sur le mur du ministère
  dessinerChat(monde(0.8, FACADE_GM("gmMinistere").q + 610), t - (ASSETS.gmMinistere.h - 138), { robe: "gris", pose: "dort", ech: 1.1 });

  // Plan 4 (1.0) : trottoir, arbres, terrasses, passants et les scènes devant les monuments
  dessinerTrottoirGM(x0, L, true);
  const pied = SOL_Y - 14;
  DECOR_PLAN_GM.forEach(([nom, ref, d, e]) => poser(nom, x0 + POS_GM[ref] + d - (ASSETS[nom].w * e) / 2, t + 6, e));
  RESTOS_GM.forEach((nom, i) => {
    const f = FACADE_GM(nom);
    dessinerGuirlande(monde(0.8, f.q) + 6, monde(0.8, f.q) + f.w - 6, t - 116 - (i % 2) * 6);
  });
  [330, 1150, 1950, 2750, 3450, 4350, 5950].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  GAREES_GM.forEach(([ref, d, nom]) => poser(nom, x0 + POS_GM[ref] + d, SOL_Y - 17, 0.76));
  TERRASSES_GM.forEach((p) => dessinerTerrasse(p, x0));
  [...SERVEURS_GM, ...PASSANTS_GM, ...ECOLIERS_GM].forEach((p) => dessinerPassant(p, x0));
  dessinerTapisRouge(x0 + POS_GM.gmMusee);
  INVITES_GM.forEach((p) => dessinerPassant(p, x0));

  const ministere = x0 + POS_GM.gmMinistere;
  dessinerGarde(monde(0.8, FACADE_GM("gmMinistere").q + 292));
  PARTISANS_GM.forEach((p) => dessinerPassant(p, x0));
  CHATS_GM.forEach(([ref, d, c]) => dessinerChat(x0 + POS_GM[ref] + d, SOL_Y - 17, c));
  BULLES_RAIS.forEach(([d, h], i) => {
    if (Math.sin(temps * 2.6 + i * 2.1) > -0.45) bulle(["Ya Rais Patrick !"], ministere + d, SOL_Y + h + Math.sin(temps * 6 + i) * 2, 15);
  });

  dessinerCables(x0, 60, 3100);
  ctx.restore();
}

DECORS.gemmayze = dessinerGemmayze;
