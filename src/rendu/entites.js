// Rendu des éléments de jeu : sol, cafés, ennemis, joueur et Téta.

function dessinerSol() {
  rect(cam, SOL_Y, LARGEUR, 70, "#4e4e4e");
  rect(cam, SOL_Y, LARGEUR, 6, "#777");
}

// Bonus (tasse de café ou billet) qui flotte doucement
function dessinerBonus(b) {
  const y = b.y + Math.sin(temps * 3 + b.x) * 3,
    [nom, w, h] = b.type === "cafe" ? ["cafe", CAFE_W, CAFE_H] : ["billet", BILLET_W, BILLET_H];
  sprite(nom, b.x, y, 1, 0, w / 2, h / 2);
}

// Véhicule (scooter, taxi, hummer, vanette, bus) qui roule vers le joueur (sprite nez à droite, donc retourné)
function dessinerVoiture(v) {
  const cx = xVoiture(v) + v.w / 2;
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath(); // ombre sous les roues
  ctx.ellipse(cx, SOL_Y, v.w * 0.45, 5, 0, 0, 7);
  ctx.fill();
  sprite(v.type, cx, SOL_Y + DEFS_VEHICULES[v.type].marge, 1, 0, v.w / 2, v.h, true);
}

// Blocus : manifestant statique devant un conteneur et des pneus en feu (sprite plus large que la hitbox, centré dessus)
function dessinerBlocus(b) {
  sprite("blocus", b.x + b.w / 2, SOL_Y, 1, 0, BLOCUS_SPRITE_W / 2, BLOCUS_SPRITE_H);
}

// Avion MEA ennemi : vole droit vers la gauche (sprite nez à droite, donc retourné)
function dessinerAvion(a) {
  sprite("avionMEA", xAvion(a), a.y + AVION_VOL_H / 2, AVION_VOL_W / 400, 0, 200, 84, true);
}

// Halo doré pulsant et étincelles autour du cheikh invincible (centré sur son corps) ; clignote à l'approche de la fin
function dessinerEclat(reste) {
  if (reste < 1.5 && Math.floor(reste * 8) % 2) return;
  const pulse = 0.75 + 0.25 * Math.sin(temps * 10),
    g = ctx.createRadialGradient(0, 20, 14, 0, 20, 66);
  g.addColorStop(0, `rgba(255,241,118,${pulse})`);
  g.addColorStop(0.6, `rgba(255,193,7,${0.55 * pulse})`);
  g.addColorStop(1, "rgba(255,193,7,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 20, 66, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#fff8d6";
  for (let k = 0; k < 5; k++) {
    const a = temps * 3 + (k * 2 * Math.PI) / 5,
      r = 36 + 8 * Math.sin(temps * 6 + k * 2);
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r, 20 + Math.sin(a) * r * 1.2, 2.5, 0, 7);
    ctx.fill();
  }
}

// Cheikh : robe, visage, moustache, tarbouche et narguilé posé dessus
function dessinerJoueur() {
  const j = joueur;
  if (j.invincible > 0 && Math.floor(j.invincible * 12) % 2) return;
  ctx.save();
  ctx.translate(j.x + j.w / 2, j.y - (j.auSol ? Math.abs(Math.sin(temps * 12)) * 3 : 0)); // petit rebond de course
  if (j.invincibleCafe > 0) dessinerEclat(j.invincibleCafe);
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
