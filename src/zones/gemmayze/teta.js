// Dernier quartier : Chez Téta (réglé pour L = 2200) : l'immeuble Hochar et son homme au parapluie, puis l'immeuble de Téta,
// qui attend à sa fenêtre du premier étage. TETA_X (config.js) marque l'arrivée : la fenêtre est alors au milieu de l'écran.

const FENETRE_TETA_X = TETA_X + 230; // abscisse de la fenêtre de Téta (plan 1.0)

const RANGEE_TT = [
  ["#", 225], ["gmHochar", 1], ["#", 40], ["achB5", 0.9], ["#", 20], ["gmPierre", 0.9], ["#", 30], ["achB1", 0.95], ["#", 20], ["achB3", 0.9], ["#", 20], ["achB2", 0.9],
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
  dessinerHommeParapluie(x0 + 470, SOL_Y - 18);
  dessinerCables(x0, 80, 1200);
  ctx.restore();
}

DECORS.teta = dessinerChezTeta;

// Téta à sa fenêtre du premier étage : chignon blanc, lunettes, tablier à fleurs, le taboulé sur le rebord, elle fait signe
function dessinerTeta() {
  const x = FENETRE_TETA_X,
    y = SOL_Y - 34 - (ASSETS.gmBeitTeta.h - TETA_FENETRE.y); // rebord de la fenêtre
  if (x + 200 < cam || x - 200 > cam + LARGEUR) return;
  const salut = Math.sin(temps * 6) * 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = "round";
  ctx.fillStyle = "#6a3a8a"; // buste
  ctx.beginPath();
  ctx.roundRect(-17, -34, 34, 34, [14, 14, 0, 0]);
  ctx.fill();
  ctx.fillStyle = "#f4efe2"; // tablier à fleurs
  ctx.beginPath();
  ctx.moveTo(-9, -26);
  ctx.lineTo(9, -26);
  ctx.lineTo(12, 0);
  ctx.lineTo(-12, 0);
  ctx.fill();
  [[-5, -18], [4, -11], [-2, -5], [7, -21]].forEach(([dx, dy]) => mains("#d8485a", dx, dy, 2));
  ctx.strokeStyle = "#6a3a8a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(13, -27); // bras qui fait signe
  ctx.lineTo(27, -22);
  ctx.lineTo(31 + salut, -45);
  ctx.moveTo(-13, -27); // bras qui tient le plat
  ctx.lineTo(-24, -12);
  ctx.lineTo(-30, -8);
  ctx.stroke();
  mains("#f0c8a0", 31 + salut, -48, 5);
  mains("#f0c8a0", -31, -8, 4);
  mains("#f0c8a0", 0, -44, 12); // visage
  ctx.fillStyle = "#e8e4e0"; // cheveux blancs et chignon
  ctx.beginPath();
  ctx.arc(0, -47, 12.6, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  mains("#e8e4e0", 0, -60, 7);
  ctx.strokeStyle = "#4a3a2a"; // lunettes
  ctx.lineWidth = 1.4;
  [-5, 5].forEach((dx) => {
    ctx.beginPath();
    ctx.arc(dx, -44, 4, 0, 7);
    ctx.stroke();
    rect(dx - 0.9, -45, 1.8, 1.8, "#222");
  });
  rect(-1.2, -45, 2.4, 1.2, "#4a3a2a");
  ctx.strokeStyle = "#b8303a"; // grand sourire
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -40, 5, 0.2, Math.PI - 0.2);
  ctx.stroke();
  mains("rgba(230,110,110,0.45)", -8, -39, 3);
  mains("rgba(230,110,110,0.45)", 8, -39, 3);
  // plat de taboulé posé sur le rebord
  ctx.fillStyle = "#f8f8f4";
  ctx.beginPath();
  ctx.ellipse(-36, -2, 27, 7, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#3a8a34";
  ctx.beginPath();
  ctx.ellipse(-36, -5, 21, 8, 0, Math.PI, 2 * Math.PI);
  ctx.fill();
  for (let k = 0; k < 9; k++) rect(-53 + k * 4.2, -9 - (k % 3) * 1.4 + (k === 0 || k === 8 ? 4 : 0), 3, 3, k % 3 === 1 ? "#f4e8b0" : "#e0342c");
  ctx.restore();
  peindreBulle({ lignes: ["Bla3é ltaboulé 7ayaté !"], x, y: y - 72, taille: 18 });
}
