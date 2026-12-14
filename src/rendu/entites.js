// Rendu des éléments de jeu : sol, cafés, ennemis, joueur et Téta.

function dessinerSol() {
  rect(cam, SOL_Y, LARGEUR, 70, "#4e4e4e");
  rect(cam, SOL_Y, LARGEUR, 6, "#777");
}

// Tasse de café (sprite) qui flotte doucement
function dessinerCafe(c) {
  const y = c.y + Math.sin(temps * 3 + c.x) * 3;
  sprite("cafe", c.x, y, 1, 0, CAFE_W / 2, CAFE_H / 2);
}

// Voiture (taxi ou vanette) qui roule vers le joueur (sprite nez à droite, donc retourné)
function dessinerVoiture(v) {
  const van = v.type === "van",
    marge = van ? VAN_MARGE_BAS : TAXI_MARGE_BAS,
    cx = xVoiture(v) + v.w / 2;
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath(); // ombre sous les roues
  ctx.ellipse(cx, SOL_Y, v.w * 0.45, 5, 0, 0, 7);
  ctx.fill();
  sprite(van ? "vanette" : "taxi", cx, SOL_Y + marge, 1, 0, v.w / 2, v.h, true);
}

// Blocus : pneus en feu + manifestants
function dessinerBlocus(b) {
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.ellipse(b.x + 16 + k * 24, SOL_Y - 10, 14, 10, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = k % 2 ? "#ff9800" : "#ff5722";
    ctx.beginPath();
    ctx.moveTo(b.x + 6 + k * 24, SOL_Y - 18);
    ctx.lineTo(b.x + 16 + k * 24, SOL_Y - 52 - Math.sin(temps * 12 + k) * 8);
    ctx.lineTo(b.x + 28 + k * 24, SOL_Y - 18);
    ctx.fill();
  }
  ctx.fillStyle = "#222";
  ctx.beginPath();
  ctx.arc(b.x + 94, SOL_Y - 40, 7, 0, 7);
  ctx.fill(); // manifestant
  rect(b.x + 88, SOL_Y - 33, 12, 33, "#c0392b");
  rect(b.x + 102, SOL_Y - 70, 3, 40, "#888");
  rect(b.x + 105, SOL_Y - 70, 26, 16, "#fff");
}

// Avion MEA ennemi : vole droit vers la gauche (sprite nez à droite, donc retourné)
function dessinerAvion(a) {
  sprite(
    "avionMEA",
    xAvion(a),
    a.y + AVION_VOL_H / 2,
    AVION_VOL_W / 400,
    0,
    200,
    84,
    true,
  );
}

// Cheikh : robe, visage, moustache, tarbouche et narguilé posé dessus
function dessinerJoueur() {
  const j = joueur;
  if (j.invincible > 0 && Math.floor(j.invincible * 12) % 2) return;
  ctx.save();
  ctx.translate(j.x + j.w / 2, j.y - (j.auSol ? Math.abs(Math.sin(temps * 12)) * 3 : 0)); // petit rebond de course
  ctx.scale(j.dir, 1);
  rect(-15, 28, 30, 32, "#efe6d2"); // robe
  ctx.fillStyle = "#f0c8a0";
  ctx.beginPath();
  ctx.arc(0, 19, 12, 0, 7);
  ctx.fill(); // visage
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 3;
  ctx.beginPath(); // moustache
  ctx.moveTo(-10, 24);
  ctx.quadraticCurveTo(-4, 18, 0, 23);
  ctx.quadraticCurveTo(4, 18, 10, 24);
  ctx.stroke();
  rect(3, 14, 3, 3, "#111"); // œil
  ctx.fillStyle = "#b71c1c";
  ctx.beginPath();
  ctx.moveTo(-11, 9);
  ctx.lineTo(-9, -4);
  ctx.lineTo(9, -4);
  ctx.lineTo(11, 9);
  ctx.fill(); // tarbouche
  rect(-3, -8, 6, 4, "#222"); // pompon
  // narguilé sur le tarbouche : vase, tige, foyer, tuyau
  ctx.fillStyle = "#4fc3f7";
  ctx.beginPath();
  ctx.ellipse(0, -16, 8, 9, 0, 0, 7);
  ctx.fill();
  rect(-2, -34, 4, 12, "#c9a227");
  rect(-6, -40, 12, 7, "#8d6e63");
  rect(-2, -44, 4, 4, "#ff5722"); // charbon
  ctx.strokeStyle = "#c62828";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(6, -14);
  ctx.quadraticCurveTo(24, -10, 14, 6);
  ctx.stroke();
  ctx.restore();
}

// Téta qui attend avec un plat de taboulé
function dessinerTeta() {
  const x = TETA_X;
  rect(x - 16, SOL_Y - 50, 32, 50, "#6a1b9a"); // robe
  rect(x - 14, SOL_Y - 76, 28, 8, "#eee"); // foulard blanc
  ctx.fillStyle = "#f0c8a0";
  ctx.beginPath();
  ctx.arc(x, SOL_Y - 60, 9, 0, 7);
  ctx.fill(); // visage
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.ellipse(x + 40, SOL_Y - 12, 28, 8, 0, 0, 7);
  ctx.fill(); // assiette
  ctx.fillStyle = "#388e3c";
  ctx.beginPath();
  ctx.ellipse(x + 40, SOL_Y - 16, 22, 7, 0, 0, 7);
  ctx.fill(); // persil
  for (let k = 0; k < 6; k++) rect(x + 24 + k * 6, SOL_Y - 19 + (k % 2) * 3, 3, 3, "#e53935"); // tomates
  texte("Yalla habibi, le taboulé refroidit !", x, SOL_Y - 90, 14, "#4a235a", "center");
}
