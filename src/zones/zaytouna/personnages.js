// Personnages particuliers de Zaytouna Bay : mariés, agents très spéciaux, diva incognito, convives en terrasse, voiture qui brûle.

const mains = (c, x, y, r = 2.2) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
};

// Mariée : robe blanche à traîne, voile qui flotte, bouquet
function dessinerMariee(p) {
  const sw = Math.sin(temps * 1.6 + p.phase * 4);
  ctx.fillStyle = "#f4f0e8";
  ctx.beginPath();
  ctx.moveTo(-5, -46);
  ctx.lineTo(5, -46);
  ctx.lineTo(7, -34);
  ctx.lineTo(16, -1);
  ctx.lineTo(-30, 0);
  ctx.lineTo(-18, -8);
  ctx.lineTo(-7, -34);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.lineWidth = 0.8;
  for (const k of [-6, 0, 6]) {
    ctx.beginPath();
    ctx.moveTo(k * 0.4, -34);
    ctx.lineTo(k * 1.6, -2);
    ctx.stroke();
  }
  rect(-5.5, -35, 11, 2, "#d9c9a0"); // ceinture
  ctx.strokeStyle = "#f4f0e8";
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(7, -34);
  ctx.stroke();
  [["#f8bbd0", 9, -33], ["#fff", 12, -35], ["#e57399", 11, -30], ["#fff", 8, -36]].forEach(([c, x, y]) => mains(c, x, y, 3));
  mains(p.peau || "#f0c8a0", 6.5, -33, 1.8);
  ctx.fillStyle = "rgba(255,255,255,0.55)"; // voile
  ctx.beginPath();
  ctx.moveTo(-3, -60);
  ctx.quadraticCurveTo(-18 + sw * 2, -45, -20 + sw * 3, -14);
  ctx.lineTo(-7, -42);
  ctx.fill();
  mains(p.peau || "#f0c8a0", 0, -53, 6.2);
  ctx.fillStyle = "#2a1a12";
  ctx.beginPath();
  ctx.arc(0, -54, 6.8, Math.PI, 2 * Math.PI);
  ctx.fill();
  mains("#2a1a12", -6, -56, 3.2); // chignon
  rect(-3, -61, 6, 1.6, "#e8d27a"); // diadème
  rect(3, -54, 1.6, 1.6, "#222");
}

// Marié : costume noir, chemise blanche, nœud papillon
function dessinerMarie(p) {
  const sw = Math.sin(temps * 1.2 + p.phase * 3) * 0.6;
  ctx.strokeStyle = "#16181b";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const k of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(k * (1.8 + sw), -1);
    ctx.stroke();
  }
  rect(-7, -48, 14, 23, "#16181b");
  ctx.fillStyle = "#f6f6f6";
  ctx.beginPath();
  ctx.moveTo(-2.6, -48);
  ctx.lineTo(2.6, -48);
  ctx.lineTo(0, -34);
  ctx.fill();
  rect(-2.4, -47, 4.8, 2.4, "#7b1113"); // nœud papillon
  mains("#fff", -4, -41, 1.5); // fleur à la boutonnière
  ctx.strokeStyle = "#16181b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(-8, -32);
  ctx.moveTo(0, -44);
  ctx.lineTo(8, -34); // bras tendu vers la mariée
  ctx.stroke();
  mains(p.peau || "#d9a577", 8.4, -33.5);
  mains(p.peau || "#d9a577", -8.4, -31);
  mains(p.peau || "#d9a577", 0, -53, 6.2);
  ctx.fillStyle = "#1c1c1c";
  ctx.beginPath();
  ctx.arc(0, -54, 6.8, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(3, -54, 1.6, 1.6, "#222");
}

// Agent très spécial : costume noir, lunettes, oreillette filaire ; porte parfois la main à l'oreille pour « parler dans son col »
function dessinerAgent(p) {
  const cycle = (temps * 0.5 + p.phase * 3) % 3,
    parle = cycle < 0.7,
    regard = Math.sin(temps * 0.8 + p.phase * 6) * 1.2;
  rect(-5.2, -27, 4.4, 27, "#14161a");
  rect(0.8, -27, 4.4, 27, "#14161a");
  rect(-6, -1.5, 6.5, 2.2, "#050505");
  rect(0.6, -1.5, 6.5, 2.2, "#050505");
  rect(-7.2, -48, 14.4, 23, "#14161a");
  ctx.fillStyle = "#f2f2f2";
  ctx.beginPath();
  ctx.moveTo(-2.5, -48);
  ctx.lineTo(2.5, -48);
  ctx.lineTo(0, -37);
  ctx.fill();
  rect(-0.8, -47, 1.6, 10, "#7b1113");
  ctx.strokeStyle = "#14161a";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-2, -45);
  ctx.lineTo(parle ? 1 : 5, parle ? -56 : -31);
  ctx.moveTo(2, -45);
  ctx.lineTo(4, -31);
  ctx.stroke();
  mains("#d9a577", parle ? 1 : 5, parle ? -56 : -31, 2.1);
  mains("#d9a577", 4, -30, 2.1);
  mains("#d9a577", 0, -53, 6.2);
  ctx.fillStyle = "#101010";
  ctx.beginPath();
  ctx.arc(0, -54, 6.8, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(0.8 + regard, -55.4, 7.2, 2.8, "#030303"); // lunettes noires
  rect(-4.8, -53.5, 1.6, 2.6, "#e8c9a0"); // oreillette
  ctx.strokeStyle = "#e8c9a0";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-4, -51);
  ctx.quadraticCurveTo(-8, -44, -3, -47);
  ctx.stroke();
}

// Diva incognito : sort de sa berline, gagne la porte de la maison Elie Saab (lunettes énormes, foulard, longue robe sombre) puis disparaît, et recommence
// p.dx = voiture, p.dx2 = porte
function dessinerDiva(p, o) {
  const T = 17,
    u = (temps + p.phase * 8) % T;
  let x = p.dx,
    a = 1,
    marche = false;
  if (u < 1) a = u;
  else if (u < 10) {
    x = p.dx + ((p.dx2 - p.dx) * (u - 1)) / 9;
    marche = true;
  } else if (u < 11.5) x = p.dx2;
  else if (u < 12.5) {
    x = p.dx2 + (u - 11.5) * 10;
    a = 1 - (u - 11.5);
  } else return;
  x += o;
  if (x + 120 < cam || x - 120 > cam + LARGEUR) return;
  const pas = marche ? temps * 6 : 0,
    bob = marche ? Math.abs(Math.sin(pas)) * 1.4 : 0,
    s = p.ech || 0.92;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(x, SOL_Y - 20);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 11, 3, 0, 0, 7);
  ctx.fill();
  ctx.translate(0, -bob);
  const balance = marche ? Math.sin(pas) * 2.5 : 0;
  ctx.fillStyle = "#1c1a24"; // longue robe sombre
  ctx.beginPath();
  ctx.moveTo(-6, -47);
  ctx.lineTo(6, -47);
  ctx.lineTo(9 + balance, -2);
  ctx.lineTo(-9 + balance, -2);
  ctx.fill();
  rect(-6, -35, 12, 2, "#c9a227"); // ceinture dorée
  ctx.strokeStyle = "#1c1a24";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(7, -32);
  ctx.stroke();
  rect(5, -32, 7, 6, "#c9a227"); // petit sac doré
  mains("#f0c8a0", 6.5, -32, 1.8);
  ctx.fillStyle = "#f3e9d7"; // foulard noué, pans qui flottent
  ctx.beginPath();
  ctx.arc(0, -54, 7.8, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-5, -50);
  ctx.quadraticCurveTo(-14, -48 + Math.sin(temps * 3) * 2, -17, -36 + Math.sin(temps * 3 + 1) * 2);
  ctx.lineTo(-8, -46);
  ctx.fill();
  mains("#f0c8a0", 1.5, -52, 5);
  ctx.fillStyle = "#0a0a0a"; // lunettes de soleil énormes
  ctx.beginPath();
  ctx.ellipse(-0.5, -53.5, 3, 3.2, 0, 0, 7);
  ctx.ellipse(5, -53.5, 3, 3.2, 0, 0, 7);
  ctx.fill();
  rect(2, -54, 1.6, 1, "#0a0a0a");
  rect(3.4, -49, 2.4, 1.2, "#c0392b"); // rouge à lèvres
  for (let i = 0; i < 3; i++) {
    // éclat de célébrité qui scintille malgré l'incognito
    const k = Math.sin(temps * 5 + i * 2.1 + p.phase * 9);
    if (k > 0.55) {
      ctx.fillStyle = "#fffbe0";
      ctx.fillRect(-16 + i * 16, -78 + (i % 2) * 18, 2.4 * k, 2.4 * k);
    }
  }
  ctx.restore();
}

const FIGURES_SPECIALES = { mariee: dessinerMariee, marie: dessinerMarie, agent: dessinerAgent };

// Dessine un personnage spécial (p.special) ou la diva, posé sur le trottoir à o + p.dx
function dessinerSpecial(p, o) {
  if (p.special === "diva") return dessinerDiva(p, o);
  const x = o + p.dx;
  if (x + 100 < cam || x - 100 > cam + LARGEUR) return;
  const s = p.ech || 0.92;
  ctx.save();
  ctx.translate(x, SOL_Y - 20);
  ctx.scale(s * (p.dir || 1), s);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 11, 3, 0, 0, 7);
  ctx.fill();
  FIGURES_SPECIALES[p.special](p);
  ctx.restore();
}

// Pétales et riz lancés sur les mariés : particules qui retombent en boucle (x = centre du couple)
function dessinerPetales(x) {
  if (x + 90 < cam || x - 90 > cam + LARGEUR) return;
  const couleurs = ["#fff", "#f8bbd0", "#fff7c2", "#fff", "#f48fb1"];
  for (let i = 0; i < 34; i++) {
    const u = (temps * 0.45 + hachage(i) * 3) % 1,
      px = x + (hachage(i + 40) - 0.5) * 90 + Math.sin(u * 7 + i) * 6,
      py = SOL_Y - 140 + u * 112;
    ctx.fillStyle = couleurs[i % 5];
    ctx.globalAlpha = 1 - u * u * 0.4;
    ctx.fillRect(px, py, 2.6, 2);
  }
  ctx.globalAlpha = 1;
}

// Table de terrasse sous parasol : deux convives qui mangent et narguilé fumant ; p = { dx, c1 (couleur de parasol), haut1, haut2 }
function dessinerTerrasse(p, o) {
  const x = o + p.dx,
    y = SOL_Y - 20;
  if (x + 110 < cam || x - 110 > cam + LARGEUR) return;
  const t = temps + p.dx * 0.01;
  ctx.save();
  ctx.translate(x, y);
  if (!p.sansParasol) rect(-1.5, -104, 3, 74, "#8d949a");
  if (p.parasol) sprite(p.parasol, -86, -130, 0.75);
  else if (!p.sansParasol)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? "#fff" : p.c1;
      ctx.beginPath();
      ctx.moveTo(0, -112);
      ctx.lineTo(-60 + i * 20, -88);
      ctx.quadraticCurveTo(-50 + i * 20, -82, -40 + i * 20, -88);
      ctx.fill();
    }
  rect(-2, -34, 4, 34, "#6c7378");
  ctx.fillStyle = "#f4f4f0";
  ctx.beginPath();
  ctx.ellipse(0, -32, 27, 5, 0, 0, 7);
  ctx.fill();
  rect(-12, -30, 24, 2, "#bdbdb5");
  [[-36, 1, p.haut1], [36, -1, p.haut2]].forEach(([cx, d, c], k) => {
    rect(cx - d * 9, -42, 4, 20, p.chaise || "#5d4037"); // dossier de chaise
    rect(cx - 8, -24, 16, 3, p.chaise || "#5d4037");
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.roundRect(cx - 6, -50, 12, 26, 3);
    ctx.fill();
    mains("#d9a577", cx, -56, 5.6);
    ctx.fillStyle = k ? "#1c1c1c" : "#5a3b24";
    ctx.beginPath();
    ctx.arc(cx, -57, 6.2, Math.PI, 2 * Math.PI);
    ctx.fill();
    const m = Math.sin(t * 2.2 + k * 3) * 0.5 + 0.5; // la fourchette monte et descend
    ctx.strokeStyle = c;
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, -44);
    ctx.lineTo(cx + d * 12, -34 - m * 14);
    ctx.stroke();
    mains("#d9a577", cx + d * 12, -34 - m * 14, 2);
  });
  rect(-12, -38, 7, 6, "#e8e0cc"); // plats sur la table
  rect(5, -38, 7, 6, "#c0392b");
  // narguilé : socle de verre, tige, foyer, tuyau jusqu'au convive de droite
  if (!p.sansNarguile) {
    ctx.fillStyle = "rgba(60,170,210,0.85)";
    ctx.beginPath();
    ctx.ellipse(58, -12, 8, 11, 0, 0, 7);
    ctx.fill();
    rect(56, -40, 4, 18, "#c9a227");
    rect(52, -48, 12, 8, "#8d6e63");
    rect(56, -52, 4, 4, "#ff5722");
    ctx.strokeStyle = "#a02525";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(60, -22);
    ctx.quadraticCurveTo(52, 0, 40, -30);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const u = (t * 0.4 + i / 6) % 1;
      ctx.fillStyle = `rgba(235,235,235,${0.5 * (1 - u)})`;
      ctx.beginPath();
      ctx.arc(58 + Math.sin(u * 6 + i) * 5, -56 - u * 52, 2.5 + u * 6, 0, 7);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Voiture retournée qui brûle, posée discrètement à l'arrière-plan : y = sol, ech = échelle ; flammes et fumée animées
function dessinerVoitureBrulee(x, y, ech) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(ech, ech);
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath();
  ctx.ellipse(50, 0, 62, 5, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#2b2f33"; // carrosserie retournée : le toit touche le sol, les roues pointent vers le ciel
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(8, 0);
  ctx.lineTo(92, 0);
  ctx.lineTo(102, -20);
  ctx.lineTo(96, -32);
  ctx.lineTo(6, -32);
  ctx.fill();
  rect(10, -34, 82, 5, "#14161a");
  ctx.fillStyle = "#14161a";
  for (const wx of [24, 80]) {
    ctx.beginPath();
    ctx.arc(wx, -36, 9, 0, 7);
    ctx.fill();
    mains("#777", wx, -36, 3.5);
  }
  for (let i = 0; i < 5; i++) {
    // flammes
    const f = 0.7 + 0.3 * Math.sin(temps * 11 + i * 1.9),
      fx = 14 + i * 18;
    ctx.fillStyle = i % 2 ? "#ff9800" : "#ff5722";
    ctx.beginPath();
    ctx.moveTo(fx - 9, -30);
    ctx.quadraticCurveTo(fx - 6, -54 * f, fx, -76 * f);
    ctx.quadraticCurveTo(fx + 6, -50 * f, fx + 9, -30);
    ctx.fill();
    ctx.fillStyle = "#ffe082";
    ctx.beginPath();
    ctx.moveTo(fx - 4, -30);
    ctx.quadraticCurveTo(fx, -42 * f, fx + 4, -30);
    ctx.fill();
  }
  for (let i = 0; i < 9; i++) {
    // fumée noire qui monte en s'élargissant
    const u = (temps * 0.22 + i / 9) % 1;
    ctx.fillStyle = `rgba(40,40,44,${0.5 * (1 - u)})`;
    ctx.beginPath();
    ctx.arc(50 + Math.sin(u * 5 + i * 2) * 14 + u * 26, -70 - u * 170, 8 + u * 26, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
