// Dernier quartier : Chez Téta (réglé pour L = 2200) : l'immeuble Hochar et son homme au parapluie, puis l'immeuble de Téta,
// qui sort à son balcon du premier étage, entre les toiles. TETA_X (config.js) marque l'arrivée : l'immeuble est alors au milieu de l'écran.

const FENETRE_TETA_X = TETA_X + 345; // axe de la baie de Téta (plan 1.0)

const RANGEE_TT = [
  ["#", 146], ["gmHochar", 1], ["#", 30], ["achB5", 0.9], ["#", 20], ["gmPierre", 0.9], ["#", 30], ["achB1", 0.95], ["#", 20], ["achB3", 0.9], ["#", 20], ["achB2", 0.9], ["#", 20], ["achB4", 0.9],
];
const FACADES_TT = [];
(() => {
  let q = 0;
  RANGEE_TT.forEach(([nom, e]) => {
    if (nom === "#") return void (q += e);
    const w = ASSETS[nom].w * e;
    FACADES_TT.push({ nom, e, q, w });
    q += w;
  });
})();

const r_tt = mulberry32(2026);
const VOISINS_TT = [
  figurant(r_tt, { dx: 180, amp: 60 }),
  figurant(r_tt, { dx: 820, type: 2, amp: 40, courses: ["#e8e0d0"] }),
  figurant(r_tt, { dx: 1040, amp: 80 }),
];

// Les chats du quartier de Téta : [distance, options] sur le trottoir
const CHATS_TT = [
  [250, { robe: "tricolore", ech: 1.2 }],
  [590, { robe: "roux", pose: "marche", amp: 50, ech: 1.2 }],
  [830, { robe: "noir", ech: 1.2, dir: -1, phase: 2 }],
  [1080, { robe: "tigre", pose: "dort", ech: 1.2, phase: 1 }],
  [1330, { robe: "blanc", pose: "marche", amp: 60, ech: 1.2, phase: 0.7 }],
  [1430, { robe: "roux", ech: 1.2, phase: 4 }],
  [1460, { robe: "gris", ech: 0.9, dir: -1, phase: 1 }],
  [1790, { robe: "smoking", ech: 1.2, phase: 3 }],
  [2020, { robe: "tigre", pose: "marche", amp: 60, ech: 1.2, phase: 1.4 }],
];
// sur l'immeuble de Téta : [x, y dans le sprite, options]
const CHATS_BEIT_TETA = [
  [150, TETA_FENETRE.y - TETA_FENETRE.rambarde, { robe: "blanc", ech: 1, dir: -1, phase: 2 }],
  [96, TETA_FENETRE.y + 52, { robe: "roux", pose: "dort", ech: 1 }],
  [372, 504, { robe: "noir", ech: 1.1, dir: -1, phase: 5 }],
];

function dessinerChezTeta(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    pied = SOL_Y - 14;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip();

  bande("nuage", 0.1, 54);
  bande("nuage", 0.2, 112);
  plan(x0, COLLINES_GM[0].k, (o) => dessinerColline(o, COLLINES_GM[0].k, COLLINES_GM[0]));
  brume(0.18);
  plan(x0, COLLINES_GM[1].k, (o) => dessinerColline(o, COLLINES_GM[1].k, COLLINES_GM[1]));
  brume(0.08);
  plan(x0, 0.8, (o) => FACADES_TT.forEach((f) => poser(f.nom, o + posZT(0.8, 0) + f.q, t, f.e)));
  brume(0.05);

  dessinerTrottoirGM(x0, L);
  poser("gmBeitTeta", FENETRE_TETA_X - TETA_FENETRE.x, t, 1);
  [["ficus", 250, 0.5], ["arbreFin1", 800, 0.8], ["arbreFin2", 1120, 0.9], ["arbreFin1", 2110, 0.9]].forEach(([nom, dx, e]) => poser(nom, x0 + dx - (ASSETS[nom].w * e) / 2, t + 6, e));
  [120, 900, 1250].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  poser("renault5", x0 + 660, SOL_Y - 17, 0.76);
  VOISINS_TT.forEach((p) => dessinerPassant(p, x0));
  CHATS_TT.forEach(([dx, c]) => dessinerChat(x0 + dx, SOL_Y - 17, c));
  // chez Téta : sur la rambarde du balcon voisin, sur le climatiseur et sur la grille du muret
  const bord = FENETRE_TETA_X - TETA_FENETRE.x,
    haut = t - ASSETS.gmBeitTeta.h;
  CHATS_BEIT_TETA.forEach(([sx, sy, c]) => dessinerChat(bord + sx, haut + sy, c));
  dessinerHommeParapluie(x0 + 470, SOL_Y - 18);
  dessinerCables(x0, 80, 1200, 640);
  ctx.restore();
}

DECORS.teta = dessinerChezTeta;

// Les deux grandes toiles beiges de la baie, sous leur lambrequin : ouverture = 0 (fermées) à 1 (écartées), elles ondulent à peine
function dessinerToiles(ouverture) {
  const bord = 40 * ouverture,
    vent = Math.sin(temps * 1.7) * 1.5 * ouverture;
  [
    [-1, "#cbc0a8"],
    [1, "#d6ccb5"],
  ].forEach(([d, couleur]) => {
    ctx.fillStyle = couleur;
    ctx.strokeStyle = "#8f826a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(d * 66, -69);
    ctx.lineTo(d * bord, -69);
    ctx.quadraticCurveTo(d * (bord + 5) + vent, -32, d * bord + vent, 8);
    ctx.lineTo(d * 68 + vent, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#aa9d82"; // plis
    ctx.lineWidth = 1.6;
    [0.35, 0.7].forEach((u) => {
      const px = d * (bord + (66 - bord) * u);
      ctx.beginPath();
      ctx.moveTo(px, -64);
      ctx.quadraticCurveTo(px + d * 4, -30, px + vent, 6);
      ctx.stroke();
    });
  });
}

// Téta sort sur son balcon du premier étage, entre les toiles qui s'écartent à l'approche du héros :
// petite, brune aux yeux marrons, tout de noir vêtue, son chapelet à la main, elle fait signe ; le taboulé attend sur la rambarde
function dessinerTeta() {
  const x = FENETRE_TETA_X,
    y = SOL_Y - 34 - (ASSETS.gmBeitTeta.h - TETA_FENETRE.y), // sol du balcon
    r = TETA_FENETRE.rambarde,
    ouverture = Math.max(0, Math.min(1, (xRendu - (TETA_X - 260)) / 170));
  if (x + 200 < cam || x - 200 > cam + LARGEUR) return;
  const salut = Math.sin(temps * 6) * 4,
    peau = "#e3b08a",
    noir = "#141316",
    cheveux = "#33201a";
  const trait = (points, c, l) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = l;
    ctx.beginPath();
    points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.stroke();
  };
  const ovale = (c, cx, cy, rx, ry, de = 0, a = 7) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, de, a);
    ctx.fill();
  };
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.fillStyle = noir; // robe noire
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-10, -30);
  ctx.quadraticCurveTo(0, -40, 10, -30);
  ctx.lineTo(14, 0);
  ctx.fill();
  trait([[-4, -34], [0, -30], [4, -34]], "#3a3840", 1.2); // encolure
  trait([[9, -30], [18, -27], [21 + salut, -43]], noir, 6); // bras qui fait signe
  ovale(peau, 21 + salut, -47, 3.6, 4.2);
  rect(-2.6, -40, 5.2, 6, peau); // cou
  ovale(cheveux, 0, -60.5, 6, 5); // chignon
  ovale(peau, 0, -48, 9, 10);
  ovale(cheveux, 0, -50, 10, 9.5, Math.PI, 2 * Math.PI); // chevelure brune, raie au milieu
  ovale(cheveux, -8.4, -49, 2.4, 6);
  ovale(cheveux, 8.4, -49, 2.4, 6);
  trait([[0, -59], [0, -55]], "#6a4a3c", 0.8);
  [-3.7, 3.7].forEach((dx) => {
    ovale("#fff", dx, -48, 2.7, 2.1); // yeux marrons
    ovale("#7a4118", dx, -47.9, 1.8, 1.9);
    ovale("#1c0c04", dx, -47.9, 0.8, 0.9);
    ovale("#fff", dx + 0.6, -48.6, 0.5, 0.5);
    trait([[dx - 2.6, -51.4], [dx, -52.2], [dx + 2.6, -51.4]], cheveux, 1.1);
    mains("#e8c870", dx * 2.45, -44, 1.2); // petites boucles d'oreilles
  });
  trait([[0, -47], [-0.9, -44.6], [0.6, -44.4]], "#b97f5c", 0.9);
  ctx.strokeStyle = "#a8404a"; // sourire
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -43.4, 3.2, 0.25, Math.PI - 0.25);
  ctx.stroke();
  mains("rgba(220,100,100,0.35)", -5.6, -43.5, 2);
  mains("rgba(220,100,100,0.35)", 5.6, -43.5, 2);

  // garde-corps en fer forgé, devant elle
  for (let i = -66; i <= 66; i += 6) trait([[i, -r], [i, 0]], "#2e2c2a", 1.3);
  rect(-67, -r, 134, 2.6, "#2e2c2a");

  // main posée sur la rambarde, chapelet qui pend : grains d'ivoire et petite croix
  trait([[-9, -30], [-19, -27], [-17, -r - 2]], noir, 6);
  ovale(peau, -16.5, -r - 1, 3.8, 3.2);
  const balance = Math.sin(temps * 2) * 1.2;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 2 * Math.PI;
    mains("#f0dcae", -16 + Math.sin(a) * 5 + balance * (1 - Math.cos(a)) * 0.5, -r + 8.5 - Math.cos(a) * 9, 1.4);
  }
  [-r + 20, -r + 23].forEach((py) => mains("#f0dcae", -16 + balance, py, 1.4));
  rect(-17.1 + balance, -r + 25, 2.2, 8, "#d8b04a");
  rect(-19 + balance, -r + 27, 6, 2, "#d8b04a");

  // plat de taboulé posé sur la rambarde
  ovale("#f8f8f4", 25, -r - 2, 15, 4.5);
  ovale("#3a8a34", 25, -r - 4, 12, 6, Math.PI, 2 * Math.PI);
  for (let k = 0; k < 6; k++) rect(15 + k * 3.6, -r - 7 - (k % 3) * 1.1 + (k === 0 || k === 5 ? 2 : 0), 2.4, 2.4, k % 3 === 1 ? "#f4e8b0" : "#e0342c");
  dessinerToiles(ouverture);
  ctx.restore();
  if (ouverture === 1) peindreBulle({ lignes: ["Bla3é ltaboulé 7ayaté !"], x, y: y - 70, taille: 18 });
}
