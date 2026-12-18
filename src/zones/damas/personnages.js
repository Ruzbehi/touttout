// Personnages de la zone Saifi / rue de Damas : prêtre arménien, joueurs de tawlé au narguilé, voituriers et gens aisés.

// Prêtre arménien à la sortie de la messe : robe noire, capuchon, croix pectorale, il bénit la foule d'une main
function dessinerPretre(p, o) {
  const x = o + p.dx;
  if (x + 40 < cam || x - 40 > cam + LARGEUR) return;
  const s = Math.sin(temps * 1.7 + p.phase * 4);
  ctx.save();
  ctx.translate(x, SOL_Y - 20);
  ctx.scale(0.96 * (p.dir || 1), 0.96);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 12, 3, 0, 0, 7);
  ctx.fill();
  rect(-5, -3, 4, 3, "#111");
  rect(1, -3, 4, 3, "#111");
  ctx.fillStyle = "#17181c"; // robe
  ctx.beginPath();
  ctx.moveTo(-6.5, -48);
  ctx.lineTo(6.5, -48);
  ctx.lineTo(11, -3);
  ctx.lineTo(-11, -3);
  ctx.fill();
  rect(-0.6, -46, 1.2, 42, "rgba(255,255,255,0.1)");
  ctx.strokeStyle = "#17181c"; // bras gauche le long du corps, bras droit levé pour bénir
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1, -44);
  ctx.lineTo(-7, -26);
  ctx.moveTo(1, -44);
  ctx.lineTo(10 + s * 1.5, -52 - s * 2);
  ctx.stroke();
  mains("#e0b894", -7, -25, 2.2);
  mains("#e0b894", 10 + s * 1.5, -53 - s * 2, 2.2);
  rect(-0.9, -47, 1.8, 10, "#c9a227"); // croix pectorale
  rect(-2.6, -44, 5.2, 1.6, "#c9a227");
  mains("#e0b894", 0, -53, 6.2); // tête, barbe grise et coiffe noire
  ctx.fillStyle = "#cfcfcf";
  ctx.beginPath();
  ctx.moveTo(-5, -52);
  ctx.quadraticCurveTo(0, -40, 5.6, -52);
  ctx.fill();
  ctx.fillStyle = "#101114";
  ctx.beginPath();
  ctx.arc(0, -55, 7, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(-7.2, -56, 14.4, 2, "#101114");
  ctx.beginPath();
  ctx.moveTo(-7, -56);
  ctx.lineTo(-10, -38);
  ctx.lineTo(-5, -48);
  ctx.fill(); // voile du capuchon dans le dos
  rect(3, -54, 1.6, 1.6, "#222");
  ctx.restore();
}

// Tablier de tawlé (backgammon) vu en perspective : pointes claires et rouges, pions, dés qui changent à chaque lancer
function dessinerTablier(x, y, t) {
  ctx.fillStyle = "#5b3a1f";
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 8);
  ctx.lineTo(x + 16, y - 8);
  ctx.lineTo(x + 24, y);
  ctx.lineTo(x - 24, y);
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#e8d8b0" : "#a8312a";
    for (const m of [-1, 1]) {
      const cx = x + m * (3 + i * 3.4);
      ctx.beginPath();
      ctx.moveTo(cx - 1.7, y - 0.4);
      ctx.lineTo(cx + 1.7, y - 0.4);
      ctx.lineTo(cx + m * 0.2, y - 7);
      ctx.fill();
    }
  }
  rect(x - 1, y - 8, 2, 8, "#3b2410");
  [[-14, "#f2ead6"], [-10, "#f2ead6"], [8, "#1c1c1c"], [12, "#1c1c1c"], [15, "#1c1c1c"]].forEach(([dx, c]) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x + dx, y - 2.2, 1.9, 1.1, 0, 0, 7);
    ctx.fill();
  });
  const d = Math.floor(t * 2) % 6;
  rect(x - 4, y - 3.6, 2.6, 2.6, "#fff");
  rect(x - 0.6, y - 2.8, 2.6, 2.6, "#fff");
  rect(x - 3.4 + (d % 2), y - 2.8, 0.9, 0.9, "#222");
  rect(x + 0.4 + (d % 3) * 0.4, y - 2, 0.9, 0.9, "#222");
}

// Table de café riche : deux joueurs de tawlé, thés, grand narguilé qui fume ; p = { dx, haut1, haut2, chaise }
function dessinerTawle(p, o) {
  const x = o + p.dx,
    y = SOL_Y - 20;
  if (x + 120 < cam || x - 120 > cam + LARGEUR) return;
  const t = temps + p.dx * 0.01;
  ctx.save();
  ctx.translate(x, y);
  rect(-2, -34, 4, 34, "#4a3a2c");
  rect(-12, -3, 24, 3, "#4a3a2c");
  ctx.fillStyle = "#8a6a3a"; // plateau en laiton ciselé
  ctx.beginPath();
  ctx.ellipse(0, -34, 29, 5.5, 0, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#c9a24a";
  ctx.lineWidth = 1;
  ctx.stroke();
  dessinerTablier(0, -35, t);
  [[-40, 1, p.haut1, "#f4efe2"], [40, -1, p.haut2, "#2c3e50"]].forEach(([cx, d, c, gilet], k) => {
    rect(cx - d * 10, -46, 4, 26, p.chaise || "#6b4a2e"); // haut dossier de rotin
    rect(cx - 9, -24, 18, 3, p.chaise || "#6b4a2e");
    rect(cx - 7, -21, 2.4, 21, "#3b2a1c");
    rect(cx + 5, -21, 2.4, 21, "#3b2a1c");
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.roundRect(cx - 6.5, -51, 13, 28, 3);
    ctx.fill();
    ctx.fillStyle = gilet;
    ctx.fillRect(cx - 2, -50, 4, 14);
    mains("#d9a577", cx, -57, 5.8);
    ctx.fillStyle = k ? "#b8b0a0" : "#1c1c1c"; // cheveux
    ctx.beginPath();
    ctx.arc(cx, -58, 6.4, Math.PI, 2 * Math.PI);
    ctx.fill();
    rect(cx + d * 3.4, -56, 4, 1.8, "#1c1c1c"); // moustache
    rect(cx + d * 3.6, -58.4, 1.6, 1.6, "#111");
    const bras = k ? Math.max(0, Math.sin(t * 1.3)) : 0, // le joueur de droite avance un pion
      mx = cx + d * (14 + bras * 6),
      my = -34 - (k ? 3 + bras * 4 : 0);
    ctx.strokeStyle = c;
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, -45);
    ctx.lineTo(mx, my);
    ctx.stroke();
    mains("#d9a577", mx, my, 2);
  });
  rect(-8, -39, 3.4, 4.6, "rgba(232,168,60,0.95)"); // verres de thé
  rect(-7.6, -40, 2.6, 1.2, "#fff");
  rect(7, -39, 3.4, 4.6, "rgba(232,168,60,0.95)");
  // narguilé : grand vase de verre, tige dorée, foyer braisillant, tuyau qui rejoint le joueur de droite
  ctx.fillStyle = "rgba(70,150,200,0.85)";
  ctx.beginPath();
  ctx.ellipse(70, -14, 9, 13, 0, 0, 7);
  ctx.fill();
  rect(68, -46, 4, 20, "#c9a227");
  rect(64, -54, 12, 8, "#8d6e63");
  rect(68, -58, 4, 4, "#ff5722");
  ctx.strokeStyle = "#a02525";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(72, -24);
  ctx.quadraticCurveTo(62, 2, 46, -48);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const u = (t * 0.38 + i / 7) % 1;
    ctx.fillStyle = `rgba(235,235,235,${0.55 * (1 - u)})`;
    ctx.beginPath();
    ctx.arc(70 + Math.sin(u * 6 + i) * 6, -62 - u * 60, 2.6 + u * 7, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

// Figurant « riche » : tenue claire ou sombre soignée, lunettes de soleil, parfois des sacs de boutiques (courses)
function riche(r, o) {
  const choix = (t) => t[Math.floor(r() * t.length)];
  return figurant(r, {
    haut: choix(["#f4efe2", "#1c2a44", "#d9c7a3", "#16181c", "#e8e0d0", "#7a8aa0", "#8c2e3a", "#f2e6e0"]),
    bas: choix(["#16181c", "#2c3e50", "#c9b79a", "#e8e0d0", "#1b1b1b"]),
    peau: choix(["#f0c8a0", "#e3b88f", "#d9a577"]),
    lunettes: true,
    vit: 14,
    ...o,
  });
}

// Voiturier : polo rouge de l'établissement, pantalon noir, marche vive
function voiturier(r, o) {
  return figurant(r, { haut: "#b3201a", bas: "#16181c", cheveux: "#1c1c1c", cad: 9, ...o });
}

// Paroissien en tenue du dimanche : robe ou costume sombre (type 2 = femme, 4 = homme, 5 = enfant)
function paroissien(r, o) {
  const femme = o.type === 2,
    choix = (t) => t[Math.floor(r() * t.length)];
  return figurant(r, {
    haut: femme ? choix(["#1c1c22", "#6b2e3a", "#2d4a6b", "#e8e0d0", "#8e5a7c", "#2f5d50"]) : choix(["#1d2026", "#2a3040", "#3a3a40"]),
    bas: femme ? "#1c1c22" : "#1d2026",
    vit: 9,
    ...o,
  });
}
