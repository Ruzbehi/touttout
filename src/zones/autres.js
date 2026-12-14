// Décors provisoires des quartiers pas encore détaillés (Zaytouna → ABC, Chez Téta).

// Bâtiment générique avec fenêtres et enseigne
function immeuble(x, w, h, couleur, enseigne) {
  rect(x, SOL_Y - h, w, h, couleur);
  for (let yy = SOL_Y - h + 15; yy < SOL_Y - 40; yy += 30)
    for (let xx = x + 10; xx < x + w - 15; xx += 28) rect(xx, yy, 14, 18, "rgba(255,255,255,0.5)");
  if (enseigne) texte(enseigne, x + w / 2, SOL_Y - 12, 14, "#fff", "center");
}

function drapeau(x, c1, c2) {
  rect(x, SOL_Y - 190, 4, 190, "#444");
  rect(x + 4, SOL_Y - 190, 46, 30, c1);
  rect(x + 4, SOL_Y - 175, 46, 6, c2);
}

DECORS.zaytouna = (x0) => {
  const f = (dx) => x0 + dx;
  rect(x0, SOL_Y - 70, ZONE_LARGEUR, 70, "#0277bd");
  for (let k = 0; k < 5; k++) {
    const bx = f(150 + k * 260);
    rect(bx, SOL_Y - 110, 150, 40, "#fafafa");
    rect(bx + 40, SOL_Y - 140, 60, 30, "#cfd8dc");
    rect(bx + 74, SOL_Y - 220, 3, 80, "#555");
  }
};

// Cinéma détruit (le Dome / l'Égyptien)
DECORS.cinema = (x0) => {
  const f = (dx) => x0 + dx;
  ctx.fillStyle = "#8d8d8d";
  ctx.beginPath();
  ctx.ellipse(f(700), SOL_Y, 260, 230, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#d5dbdb";
  ctx.beginPath();
  ctx.moveTo(f(560), SOL_Y - 190);
  ctx.lineTo(f(640), SOL_Y - 80);
  ctx.lineTo(f(600), SOL_Y - 40);
  ctx.lineTo(f(700), SOL_Y - 140);
  ctx.lineTo(f(760), SOL_Y - 60);
  ctx.lineTo(f(780), SOL_Y - 200);
  ctx.fill();
  texte("CINÉMA", f(700), SOL_Y - 10, 18, "#333", "center");
};

DECORS.mosquee = (x0) => {
  const f = (dx) => x0 + dx;
  rect(f(500), SOL_Y - 140, 400, 140, "#ecd9a8");
  ctx.fillStyle = "#2e86c1";
  ctx.beginPath();
  ctx.ellipse(f(700), SOL_Y - 140, 120, 100, 0, Math.PI, 0);
  ctx.fill();
  [440, 940].forEach((m) => {
    rect(f(m), SOL_Y - 300, 24, 300, "#f5e6c0");
    ctx.fillStyle = "#2e86c1";
    ctx.beginPath();
    ctx.moveTo(f(m - 4), SOL_Y - 300);
    ctx.lineTo(f(m + 12), SOL_Y - 350);
    ctx.lineTo(f(m + 28), SOL_Y - 300);
    ctx.fill();
  });
};

DECORS.martyrs = (x0) => {
  const f = (dx) => x0 + dx;
  rect(f(640), SOL_Y - 90, 120, 90, "#795548");
  rect(f(670), SOL_Y - 240, 60, 150, "#8d6e63");
  ctx.fillStyle = "#6d4c41";
  ctx.beginPath();
  ctx.arc(f(700), SOL_Y - 255, 16, 0, 7);
  ctx.fill();
  texte("Place des Martyrs", f(700), SOL_Y - 270 - 20, 16, "#333", "center");
};

DECORS.souk = (x0) => {
  const f = (dx) => x0 + dx;
  for (let k = 0; k < 6; k++) {
    const bx = f(100 + k * 220);
    rect(bx, SOL_Y - 130, 180, 130, "#e0b872");
    ctx.fillStyle = "#8d5524";
    ctx.beginPath();
    ctx.arc(bx + 90, SOL_Y - 70, 50, Math.PI, 0);
    ctx.fill();
    rect(bx + 20, SOL_Y - 160, 140, 30, ["#c0392b", "#27ae60", "#f39c12"][k % 3]);
  }
};

DECORS.monot = (x0) => {
  const f = (dx) => x0 + dx;
  immeuble(f(150), 240, 230, "#4a235a", "BAR");
  immeuble(f(480), 330, 200, "#6c3483", null);
  rect(f(500), SOL_Y - 120, 290, 50, "#111");
  texte("FALAMENKÉ", f(645), SOL_Y - 85, 28, "#ff4081", "center");
  immeuble(f(900), 260, 250, "#512e5f", "PUB");
};

DECORS.gemmayze = (x0) => {
  const f = (dx) => x0 + dx;
  [
    ["MANOUCHÉ", "#c0392b"],
    ["FALAFEL", "#d68910"],
    ["MANOUCHÉ", "#a04000"],
    ["FALAFEL", "#b9770e"],
  ].forEach((s, k) => {
    const bx = f(80 + k * 330);
    rect(bx, SOL_Y - 160, 260, 160, "#f5cba7");
    ctx.fillStyle = s[1];
    ctx.beginPath();
    ctx.moveTo(bx - 10, SOL_Y - 160);
    ctx.lineTo(bx + 130, SOL_Y - 210);
    ctx.lineTo(bx + 270, SOL_Y - 160);
    ctx.fill();
    texte(s[0], bx + 130, SOL_Y - 90, 24, "#4e342e", "center");
  });
};

DECORS.marmkhael = (x0) => {
  const f = (dx) => x0 + dx;
  immeuble(f(100), 220, 200, "#2c2c54", "BAR");
  immeuble(f(1000), 240, 220, "#40407a", "PUB");
  rect(f(520), SOL_Y - 200, 200, 200, "#d7ccc8");
  rect(f(600), SOL_Y - 300, 40, 100, "#d7ccc8"); // église
  rect(f(615), SOL_Y - 340, 10, 40, "#fff");
  rect(f(605), SOL_Y - 325, 30, 10, "#fff");
  texte("BAR", f(210), SOL_Y - 215, 20, "#00e5ff", "center");
};

DECORS.sassine = (x0) => {
  const f = (dx) => x0 + dx;
  immeuble(f(100), 280, 260, "#e6b0aa", null);
  immeuble(f(1000), 280, 240, "#f5b7b1", null);
  rect(f(620), SOL_Y - 50, 140, 50, "#85c1e9");
  texte("Place Sassine", f(690), SOL_Y - 70, 18, "#333", "center");
};

DECORS.abc = (x0) => {
  const f = (dx) => x0 + dx;
  rect(f(250), SOL_Y - 220, 700, 220, "#7d3c98");
  rect(f(280), SOL_Y - 170, 640, 110, "#d2b4de");
  texte("ABC ACHRAFIEH", f(600), SOL_Y - 190, 30, "#fff", "center");
};

DECORS.teta = (x0) => {
  const f = (dx) => x0 + dx;
  rect(f(700), SOL_Y - 200, 400, 200, "#f5cba7");
  ctx.fillStyle = "#c0392b";
  ctx.beginPath();
  ctx.moveTo(f(680), SOL_Y - 200);
  ctx.lineTo(f(900), SOL_Y - 290);
  ctx.lineTo(f(1120), SOL_Y - 200);
  ctx.fill();
  rect(f(880), SOL_Y - 110, 50, 110, "#6d4c41");
  texte("Beit Téta", f(900), SOL_Y - 210, 18, "#fff", "center");
};
