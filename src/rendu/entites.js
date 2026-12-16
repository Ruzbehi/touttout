// Rendu des éléments de jeu : sol, cafés, ennemis, joueur et Téta.

function dessinerSol() {
  rect(cam, SOL_Y, LARGEUR, 70, "#4e4e4e");
  rect(cam, SOL_Y, LARGEUR, 6, "#777");
}

// Bonus (tasse de café ou billet) qui flotte doucement
function dessinerBonus(b) {
  const y = b.y + Math.sin(temps * 3 + b.x) * 3,
    [nom, w, h] = b.type === "cafe" ? ["cafe", CAFE_W, CAFE_H] : ["billet", BILLET_W, BILLET_H];
  sprite(nom, aligner(b.x), aligner(y), 1, 0, w / 2, h / 2);
}

// Ombre douce au sol : ellipse au dégradé radial (centre cx, demi-largeur rx)
function ombreSol(cx, rx) {
  ctx.save();
  ctx.translate(cx, SOL_Y);
  ctx.scale(1, 5 / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, "rgba(0,0,0,0.35)");
  g.addColorStop(0.6, "rgba(0,0,0,0.18)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, 7);
  ctx.fill();
  ctx.restore();
}

// Sprite d'ennemi mobile avec un léger sillage (flou de mouvement) : image fantôme translucide du côté d'où il vient
// vitesse : vitesse apparente à l'écran en px/s
function spriteEnMouvement(nom, x, y, ancreX, ancreY, miroir, vitesse) {
  ctx.globalAlpha = 0.28;
  sprite(nom, x + aligner(vitesse * 0.008), y, 1, 0, ancreX, ancreY, miroir);
  ctx.globalAlpha = 1;
  sprite(nom, x, y, 1, 0, ancreX, ancreY, miroir);
}

// Véhicule (scooter, taxi, hummer, vanette, bus) qui roule vers le joueur (sprite nez à droite, donc retourné)
function dessinerVoiture(v) {
  const d = DEFS_VEHICULES[v.type],
    cx = aligner(xVoiture(v, xRendu) + v.w / 2),
    nom = d.frames ? v.type + ((Math.floor(temps * d.fps + v.x) % d.frames) + 1) : v.type; // v.x désynchronise les véhicules
  ombreSol(cx, v.w * 0.55);
  spriteEnMouvement(nom, cx, SOL_Y + d.marge, v.w / 2, v.h, true, VITESSE_JOUEUR + v.v);
}

// Blocus : manifestant animé devant un conteneur et des pneus en feu (sprite plus large que la hitbox, centré dessus)
// Le décalage selon la position désynchronise les blocus entre eux
function dessinerBlocus(b) {
  const i = (Math.floor(temps * BLOCUS_FPS + b.x) % BLOCUS_FRAMES) + 1,
    cx = aligner(b.x + b.w / 2);
  ombreSol(cx, BLOCUS_W * 0.6);
  sprite("blocus" + i, cx, SOL_Y, 1, 0, BLOCUS_SPRITE_W / 2, BLOCUS_SPRITE_H);
}

// Avion MEA ennemi : vole droit vers la gauche (sprite nez à droite, donc retourné)
function dessinerAvion(a) {
  spriteEnMouvement(
    "avionMEA",
    aligner(xAvion(a, xRendu)),
    aligner(a.y + AVION_VOL_H / 2),
    200,
    84,
    true,
    VITESSE_JOUEUR + VITESSE_AVION,
  );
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

// Frame du héros selon son état : course en boucle, impulsion, vol, descente puis réception
function frameHeros(j) {
  if (j.auSol) {
    if (j.tSol < HERO_DUREE_RECEPTION) return j.tSol < HERO_DUREE_RECEPTION / 2 ? 26 : 27;
    return HERO_FRAMES_COURSE[Math.floor(j.tCourse * HERO_FPS_COURSE) % HERO_FRAMES_COURSE.length];
  }
  if (j.tAir < HERO_DUREE_IMPULSION && j.vy < 0)
    return 18 + Math.min(2, Math.floor((j.tAir / HERO_DUREE_IMPULSION) * 3));
  if (j.vy < 0) return [21, 22, 23, 22][Math.floor(j.tAir * 12) % 4];
  return j.vy < 300 ? 24 : 25;
}

// Héros animé (sprites assets/hero), pieds posés en bas de sa hitbox
function dessinerJoueur() {
  const j = joueur;
  if (j.invincible > 0 && Math.floor(j.invincible * 12) % 2) return;
  const cx = aligner(xRendu + j.w / 2),
    pieds = aligner(yRendu + j.h);
  if (j.invincibleCafe > 0) {
    ctx.save();
    ctx.translate(cx, pieds - 70);
    dessinerEclat(j.invincibleCafe);
    ctx.restore();
  }
  sprite("hero" + frameHeros(j), cx, pieds, 1, 0, HERO_W / 2, HERO_H, j.dir < 0);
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
