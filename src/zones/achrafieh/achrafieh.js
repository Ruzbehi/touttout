// Quartier 9 : Achrafieh (réglé pour L = 7400) : place Sassine et son immense drapeau, ABC Mall, Château Musar et sa dame en bleu Dior, maison Frida, glacier Hanna Mitri.
// Le quartier est vallonné : en arrière-plan, trois lignes de collines couvertes d'immeubles s'étagent et s'abaissent peu à peu, comme la rue qui descend vers Mitri.

const AC_L = ZONES.find((z) => z.id === "achrafieh").largeur;

// Rangée continue de façades au plan 0.8 : [sprite, échelle, id facultatif] ou ["#", vide en px, id facultatif]
const RANGEE_AC = [
  ["#", 60],
  ["achB2", 0.9], ["achB1", 0.95], ["sassineRond", 1], ["achB3", 0.9],
  ["#", 560, "carrefour"],
  ["sassineTour", 1], ["achB4", 0.9],
  ["#", 40],
  ["abcVerre", 1], ["abcRotonde", 1], ["abcPierre", 1],
  ["#", 50],
  ["achB5", 0.9], ["#", 10], ["chateauMusar", 1], ["achB2", 0.95, "achB2b"],
  ["tourCourbe", 1], ["#", 10], ["fridaMaison", 1], ["achB3", 0.9, "achB3b"],
  ["#", 30], ["mitriMaison", 1], ["achB1", 0.9, "achB1b"],
  ["#", 30], ["tourGradins", 1], ["achB4", 0.9, "achB4b"], ["achB5", 0.85, "achB5b"],
  ["#", 80],
];
const POS_AC = {}; // centre de chaque élément, en distance depuis le début de la zone
const FACADES_AC = [];
(() => {
  let q = 0;
  RANGEE_AC.forEach(([nom, e, id]) => {
    if (nom === "#") {
      if (id) POS_AC[id] = 480 + (posZT(0.8, 0) + q + e / 2 - 480) / 0.8;
      q += e;
      return;
    }
    const w = ASSETS[nom].w * e;
    POS_AC[id || nom] = 480 + (posZT(0.8, 0) + q + w / 2 - 480) / 0.8; // retour du plan 0.8 vers la position nominale
    FACADES_AC.push({ nom, e, q, w });
    q += w;
  });
})();
const P_AC = (id) => POS_AC[id];

// Collines : hauteur du sol au-dessus de la ligne de base selon la position locale lx (haut = niveau moyen, amp = relief, f1/f2 = ondulations, chute = descente totale)
const COLLINES_AC = [
  { k: 0.35, haut: 120, amp: 90, f1: 0.0042, f2: 0.011, ph: 0.6, chute: 70, couleurs: ["#b4c6a6", "#98ae8a"], graine: 41, ech: [0.2, 0.3], noms: ["achB2", "achB4", "achB1", "tourCourbe", "achB5", "tourGradins", "achB3"] },
  { k: 0.55, haut: 62, amp: 55, f1: 0.0034, f2: 0.0097, ph: 2.1, chute: 55, couleurs: ["#a5bd92", "#86a074"], graine: 77, ech: [0.3, 0.42], noms: ["achB1", "achB3", "achB5", "achB2", "achB4", "fridaMaison"] },
  { k: 0.7, haut: 22, amp: 26, f1: 0.0029, f2: 0.0083, ph: 4.0, chute: 30, couleurs: ["#9db985", "#789a68"], graine: 113, ech: [0.42, 0.55], noms: ["achB3", "achB5", "achB1", "achB4", "achB2"] },
];
const hauteurColline = (lx, p) => Math.max(6, p.haut + p.amp * (0.5 + 0.3 * Math.sin(lx * p.f1 + p.ph) + 0.2 * Math.sin(lx * p.f2 + p.ph * 2.3)) - (p.chute * lx) / (AC_L * p.k));

// Immeubles et arbres posés sur chaque colline : [sprite, centre lx, échelle, enfoncement en px] (déterministe)
COLLINES_AC.forEach((p) => {
  const r = mulberry32(p.graine);
  p.bats = [];
  let lx = -LARGEUR;
  while (lx < AC_L * p.k + LARGEUR) {
    const nom = p.noms[Math.floor(r() * p.noms.length)],
      e = p.ech[0] + r() * (p.ech[1] - p.ech[0]),
      w = ASSETS[nom].w * e;
    p.bats.push([nom, lx + w / 2, e, Math.floor(r() * 16)]);
    if (r() < 0.55) p.bats.push([r() < 0.5 ? "cypres" : "pin", lx + w + 8 + r() * 24, 0.35 + r() * 0.25, 8]);
    lx += w * (1 + r() * 0.9);
  }
});

function dessinerColline(o, k, p) {
  const base = SOL_Y - 34 - 14,
    a = cam * k - o - 60,
    b = a + LARGEUR + 120,
    y = (lx) => base - hauteurColline(lx, p),
    g = ctx.createLinearGradient(0, base - p.haut - p.amp, 0, base);
  g.addColorStop(0, p.couleurs[0]);
  g.addColorStop(1, p.couleurs[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(o + a, base + 40);
  for (let lx = Math.floor(a / 24) * 24; lx <= b + 24; lx += 24) ctx.lineTo(o + lx, y(lx));
  ctx.lineTo(o + b + 24, base + 40);
  ctx.fill();
  p.bats.forEach(([nom, lx, e, enfonce]) => {
    const w = ASSETS[nom].w * e;
    if (lx + w / 2 < a || lx - w / 2 > b) return;
    const sol = Math.max(y(lx - w / 2), y(lx), y(lx + w / 2)); // le pied suit le point le plus bas de la pente
    poser(nom, o + lx - w / 2, sol + enfonce, e);
  });
}

// Grand drapeau libanais qui flotte : (x, y) = point d'attache en haut du mât, w = largeur ; bandes rouge-blanc-rouge et cèdre vert
function dessinerDrapeau(x, y, w) {
  const h = (w * 2) / 3,
    pas = 4,
    n = Math.ceil(w / pas);
  for (let i = 0; i < n; i++) {
    const u = i / n,
      ph = u * 6 - temps * 3.2,
      dy = Math.sin(ph) * 7 * u + Math.sin(temps * 1.3) * 2 * u,
      px = x + i * pas;
    rect(px, y + dy, pas + 0.6, h * 0.25, "#d3202c");
    rect(px, y + dy + h * 0.25, pas + 0.6, h * 0.5, "#fff");
    rect(px, y + dy + h * 0.75, pas + 0.6, h * 0.25, "#d3202c");
    rect(px, y + dy, pas + 0.6, h, `rgba(0,0,0,${(0.07 + 0.09 * Math.cos(ph)).toFixed(3)})`);
  }
  const cx = x + w / 2,
    cy = y + Math.sin(0.5 * 6 - temps * 3.2) * 3.5 + Math.sin(temps * 1.3);
  rect(cx - 1.6, cy + h * 0.5 - 8, 3.2, 12, "#6b4a2a");
  ctx.fillStyle = "#2e8b3e";
  [[h * 0.2, 0.2], [h * 0.15, 0.36], [h * 0.1, 0.5]].forEach(([hw, ty], i) => {
    ctx.beginPath();
    ctx.moveTo(cx - hw, cy + h * (0.58 - i * 0.12));
    ctx.lineTo(cx, cy + h * (0.28 - i * 0.05));
    ctx.lineTo(cx + hw, cy + h * (0.58 - i * 0.12));
    ctx.fill();
  });
}

// Trottoir de dalles claires ; au carrefour, la bordure est peinte en jaune et noir
function dessinerTrottoirAch(x0, L) {
  const t = SOL_Y - 34,
    a = Math.max(x0, cam - 20),
    b = Math.min(x0 + L, cam + LARGEUR + 20),
    c0 = x0 + P_AC("carrefour") - 380,
    c1 = x0 + P_AC("carrefour") + 380;
  rect(a, t, b - a, 20, "#d3cdbd");
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  for (let sx = Math.ceil(a / 44) * 44; sx < b; sx += 44) ctx.fillRect(sx, t, 1, 20);
  rect(a, t, b - a, 3, "#ebe6d6");
  rect(a, SOL_Y - 14, b - a, 3, "#e8e2d2");
  const ja = Math.max(a, c0),
    jb = Math.min(b, c1);
  if (jb > ja) {
    rect(ja, SOL_Y - 14, jb - ja, 3, "#f2c317");
    ctx.fillStyle = "#1c1c1c";
    for (let sx = Math.ceil(ja / 18) * 18; sx < jb; sx += 18) ctx.fillRect(sx, SOL_Y - 14, 6, 3);
  }
  rect(a, SOL_Y - 11, b - a, 2, "#8f8a7a");
  rect(a, SOL_Y - 9, b - a, 9, "#6d6e71");
  for (let sx = Math.ceil(a / 12) * 12; sx < b; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Reflet de vitrine par-dessus un personnage (bandes claires inclinées) ; (x, y, w, h) = ouverture
function dessinerReflet(x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  [[0.1, 0.2], [0.55, 0.12]].forEach(([u, v]) => {
    ctx.beginPath();
    ctx.moveTo(x + w * u, y);
    ctx.lineTo(x + w * (u + v), y);
    ctx.lineTo(x + w * (u + v) - 22, y + h);
    ctx.lineTo(x + w * u - 22, y + h);
    ctx.fill();
  });
  ctx.restore();
}

// Passants aisés : groupes répartis entre deux positions (fabrique `riche` et `groupe` viennent de la zone de la rue de Damas)
const r_ac = mulberry32(1990);
const PASSANTS_AC = [
  ...groupe(riche, 140, P_AC("carrefour") - 300, 7),
  ...groupe(riche, P_AC("carrefour") - 300, P_AC("carrefour") + 420, 6, () => ({ amp: 70 })),
  ...groupe(riche, P_AC("sassineTour") + 60, P_AC("abcVerre") - 100, 5),
  ...groupe(riche, P_AC("abcVerre") - 80, P_AC("abcPierre") + 200, 12, () => ({ courses: ["#16181c", "#f2ead6"] })),
  ...groupe(riche, P_AC("achB5") - 120, P_AC("chateauMusar") - 150, 4),
  ...groupe(riche, P_AC("chateauMusar") + 150, P_AC("tourCourbe") + 100, 5),
  ...groupe(riche, P_AC("fridaMaison") - 200, P_AC("fridaMaison") + 400, 6),
  ...groupe(riche, P_AC("tourGradins") - 150, AC_L - 80, 7),
].map((p) => ({ ...p, ech: Math.min(p.ech, 0.95) }));

// Enfants du glacier : ils font la queue devant le comptoir ou repartent avec leur cornet ; parents derrière
const C_MITRI = P_AC("mitriMaison") + (MITRI_COMPTOIR - ASSETS.mitriMaison.w / 2) / 0.8; // abscisse du comptoir
const GLACES = [["#f4a6c0"], ["#6b3f2a", "#f6e08a"], ["#a8d89a"], ["#f6e08a", "#f4a6c0"], ["#e87a5a"], ["#fff3d6", "#6b3f2a"], ["#7ad0c4", "#f4a6c0"]];
const ENFANTS_MITRI = [
  { dx: C_MITRI - 34, dir: 1, saut: 2.4, glace: null },
  { dx: C_MITRI - 8, dir: 1, glace: 0 },
  { dx: C_MITRI + 18, dir: -1, saut: 1.6, glace: 1 },
  { dx: C_MITRI + 46, dir: -1, glace: 2 },
  { dx: C_MITRI - 120, amp: 50, vit: 11, dir: 1, glace: 3 },
  { dx: C_MITRI + 150, amp: 70, vit: 12, dir: -1, glace: 4 },
  { dx: C_MITRI + 260, amp: 60, vit: 11, dir: 1, glace: 5 },
  { dx: C_MITRI - 210, amp: 40, vit: 10, dir: 1, glace: 6 },
].map((o, i) => figurant(r_ac, { type: 5, ech: 1.02, amp: 0, courses: undefined, ...o, glace: o.glace === null ? undefined : GLACES[o.glace], phase: i * 0.7 }));
const PARENTS_MITRI = [
  { dx: C_MITRI - 70, type: 2, dir: 1 },
  { dx: C_MITRI + 82, type: 4, dir: -1, telephone: true },
].map((o) => riche(r_ac, { amp: 0, ...o }));

const NUEES_AC = [[400, 90, 22, 1], [1800, 115, 26, 2], [3200, 75, 30, 3], [4800, 105, 22, 4], [6200, 80, 24, 5]];

function dessinerAchrafieh(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    pose = (o, k) => (nom, dx, ech = 1, dy = 0) => poser(nom, o + posZT(k, dx) - (ASSETS[nom].w * ech) / 2, t + dy, ech);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages, nuées d'oiseaux
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  plan(x0, 0.4, (o) => NUEES_AC.forEach(([dx, y, n, g]) => dessinerNuee(o + posZT(0.4, dx), y, n, g)));

  // Plans 2 : les trois collines d'Achrafieh, de la plus lointaine et haute à la plus proche et basse
  plan(x0, COLLINES_AC[0].k, (o) => dessinerColline(o, COLLINES_AC[0].k, COLLINES_AC[0]));
  brume(0.2);
  plan(x0, COLLINES_AC[1].k, (o) => dessinerColline(o, COLLINES_AC[1].k, COLLINES_AC[1]));
  brume(0.12);
  plan(x0, COLLINES_AC[2].k, (o) => dessinerColline(o, COLLINES_AC[2].k, COLLINES_AC[2]));
  brume(0.06);

  // Plan 3 (0.8) : la rangée de façades, du carrefour Sassine à Hanna Mitri
  plan(x0, 0.8, (o) => {
    const base = o + posZT(0.8, 0);
    FACADES_AC.forEach((f) => {
      poser(f.nom, base + f.q, t, f.e);
      if (f.nom === "chateauMusar") {
        const px = base + f.q + MUSAR_PORTE.x;
        dessinerDameDior(px, t - (ASSETS.chateauMusar.h - MUSAR_PORTE.y) - 2, 1.12);
        dessinerReflet(px - 36, t - 70, 72, 70);
      }
    });
  });
  brume(0.05);

  // Plan 3b (0.9) : mât du grand drapeau au centre du carrefour, poteaux jaune et noir, arbres de l'ABC, palmiers de la maison Frida
  plan(x0, 0.9, (o) => {
    const p = pose(o, 0.9),
      ech = 0.86,
      mx = o + posZT(0.9, P_AC("carrefour")) - (44 * ech) / 2;
    poser("matDrapeau", mx, t, ech);
    dessinerDrapeau(mx + 26 * ech, t - ASSETS.matDrapeau.h * ech + 38 * ech, 140);
    [-250, 250].forEach((d) => p("poteauJaune", P_AC("carrefour") + d, 1));
    [-330, -150, 40].forEach((d) => p("arbreFin1", P_AC("abcRotonde") + d, 1));
    [-130, 100].forEach((d) => p("arbreFin2", P_AC("abcPierre") + d, 1));
    [-60, 130].forEach((d) => p("palmier", P_AC("fridaMaison") + d, 0.8));
    [-340, 340].forEach((d) => p("ficus", P_AC("mitriMaison") + d, 0.7));
  });

  // Plan 4 (1.0) : trottoir, lampadaires, voitures garées, passants, enfants au glacier
  dessinerTrottoirAch(x0, L);
  const pied = SOL_Y - 14;
  [200, 700, 1500, 2200, 2800, 3500, 4150, 4800, 5400, 6100, 6800].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  [[P_AC("abcVerre") - 140, "berline"], [P_AC("abcPierre") + 190, "suv"], [P_AC("fridaMaison") + 420, "berline"], [P_AC("tourGradins") + 100, "suv"]].forEach(([dx, nom]) => poser(nom, x0 + dx, SOL_Y - 8, 0.85));
  [[P_AC("sassineTour") - 260, 1], [P_AC("mitriMaison") - 330, 1]].forEach(([dx]) => poser("banc", x0 + dx, pied, 1));
  PASSANTS_AC.forEach((p) => dessinerPassant(p, x0));
  PARENTS_MITRI.forEach((p) => dessinerPassant(p, x0));
  ENFANTS_MITRI.forEach((p) => dessinerPassant(p, x0));
  ctx.restore();
}

DECORS.achrafieh = dessinerAchrafieh;
