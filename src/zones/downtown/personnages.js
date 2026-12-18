// Personnages du Downtown : Haifa et ses paparazzis, artistes du Music Hall, notes de musique.

// Haifa : robe fuchsia moulante, longue chevelure brune, lunettes noires ; elle change de pose pour les photographes
function dessinerHaifa(p) {
  const t = temps * 0.6 + p.phase * 5,
    pose = Math.floor(t) % 3,
    u = t % 1,
    vent = Math.sin(temps * 1.8) * 2;
  ctx.fillStyle = "#1b110d"; // chevelure derrière le corps
  ctx.beginPath();
  ctx.moveTo(-5, -59);
  ctx.quadraticCurveTo(-15 + vent, -46, -11 + vent * 1.6, -27);
  ctx.quadraticCurveTo(-6 + vent, -29, -2, -33);
  ctx.lineTo(3, -50);
  ctx.fill();
  ctx.strokeStyle = "#e6b890"; // jambes, jambe d'appui en avant
  ctx.lineCap = "round";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-2, -24);
  ctx.lineTo(-4, -2);
  ctx.moveTo(2, -24);
  ctx.lineTo(pose === 0 ? 8 : 4, -2);
  ctx.stroke();
  rect(-7, -2.6, 6, 2.6, "#7b1131"); // talons
  rect(pose === 0 ? 5 : 1, -2.6, 6, 2.6, "#7b1131");
  ctx.fillStyle = "#c2185b"; // robe courte moulante
  ctx.beginPath();
  ctx.moveTo(-5.4, -47);
  ctx.lineTo(5.4, -47);
  ctx.quadraticCurveTo(6.5, -40, 4.4, -35);
  ctx.quadraticCurveTo(8.4, -30, 7.2, -22);
  ctx.lineTo(-7.2, -22);
  ctx.quadraticCurveTo(-8.4, -30, -4.4, -35);
  ctx.quadraticCurveTo(-6.5, -40, -5.4, -47);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.beginPath();
  ctx.moveTo(-3, -46);
  ctx.lineTo(-1, -46);
  ctx.lineTo(-3, -24);
  ctx.lineTo(-6, -24);
  ctx.fill();
  for (let i = 0; i < 9; i++) {
    const k = Math.sin(temps * 4 + i * 2.3 + p.phase * 9);
    if (k > 0.2) rect(-5 + ((i * 5) % 10), -45 + i * 2.6, 1.6, 1.6, "#ffe3f0");
  }
  const peau = "#e6b890";
  ctx.strokeStyle = peau;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  if (pose === 0) {
    // main sur la hanche, l'autre bras le long du corps
    ctx.moveTo(4, -45);
    ctx.lineTo(11, -37);
    ctx.lineTo(5.5, -31);
    ctx.moveTo(-4, -45);
    ctx.lineTo(-8, -35);
    ctx.lineTo(-7, -27);
  } else if (pose === 1) {
    // elle remet ses cheveux en arrière
    ctx.moveTo(4, -45);
    ctx.lineTo(11, -54);
    ctx.lineTo(3 + u * 2, -59);
    ctx.moveTo(-4, -45);
    ctx.lineTo(-8, -35);
    ctx.lineTo(-6, -26);
  } else {
    // baiser envoyé du bout des doigts
    ctx.moveTo(4, -45);
    ctx.lineTo(9, -50);
    ctx.lineTo(5.5, -52 - u * 3);
    ctx.moveTo(-4, -45);
    ctx.lineTo(-7, -33);
    ctx.lineTo(0, -28);
  }
  ctx.stroke();
  ctx.fillStyle = peau;
  ctx.beginPath();
  ctx.arc(0, -54, 6.2, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#1b110d";
  ctx.beginPath();
  ctx.arc(0, -55, 7.2, Math.PI * 0.9, Math.PI * 2.05);
  ctx.fill();
  rect(-7.6, -57, 3.6, 12, "#1b110d");
  rect(0.4, -55.8, 7.4, 2.8, "#0a0a0a"); // lunettes
  rect(3.4, -50.4, 2.6, 1.3, "#c2185b");
  if (pose === 2) {
    ctx.fillStyle = `rgba(255,60,110,${1 - u})`; // petit cœur qui s'envole
    ctx.beginPath();
    ctx.arc(12 + u * 10 - 1.4, -60 - u * 14, 1.8, 0, 7);
    ctx.arc(12 + u * 10 + 1.4, -60 - u * 14, 1.8, 0, 7);
    ctx.moveTo(12 + u * 10 - 3, -59 - u * 14);
    ctx.lineTo(12 + u * 10, -55 - u * 14);
    ctx.lineTo(12 + u * 10 + 3, -59 - u * 14);
    ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    // éclat de star
    const k = Math.sin(temps * 6 + i * 2.1 + p.phase * 9);
    if (k > 0.6) {
      ctx.fillStyle = "#fffbe0";
      ctx.fillRect(-18 + i * 17, -80 + (i % 2) * 20, 2.6 * k, 2.6 * k);
    }
  }
}

// Paparazzo : gilet sombre, casquette, appareil à très long téléobjectif et flash ; p.cad = rafales par seconde, p.genou = à genoux
function dessinerPaparazzo(p) {
  const cyc = (temps * (p.cad || 0.9) + p.phase * 7) % 1,
    flash = cyc < 0.1 ? 1 - cyc / 0.1 : 0,
    d = p.genou ? 14 : 0;
  ctx.strokeStyle = p.bas || "#2c3e50";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (p.genou) {
    ctx.moveTo(0, -27 + d);
    ctx.lineTo(-10, -2);
    ctx.moveTo(0, -27 + d);
    ctx.lineTo(9, -14);
    ctx.lineTo(9, -1);
  } else {
    ctx.moveTo(0, -27);
    ctx.lineTo(-4, -1);
    ctx.moveTo(0, -27);
    ctx.lineTo(5, -1);
  }
  ctx.stroke();
  ctx.save();
  ctx.translate(0, d);
  rect(-6.8, -47, 13.6, 21, p.haut || "#2b2f33");
  rect(-6.8, -40, 13.6, 2, "#4d5358");
  rect(-5, -36, 4, 4, "#14161a");
  rect(1.4, -36, 4, 4, "#14161a");
  ctx.strokeStyle = "#14161a"; // sangle de l'appareil
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-4, -47);
  ctx.lineTo(5, -36);
  ctx.stroke();
  ctx.strokeStyle = p.haut || "#2b2f33";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(2, -44);
  ctx.lineTo(9, -50);
  ctx.moveTo(0, -44);
  ctx.lineTo(15, -47);
  ctx.stroke();
  mains("#d9a577", 9.5, -51, 2);
  mains("#d9a577", 16, -47, 2);
  mains("#d9a577", 1, -53, 6.2); // tête, à demi cachée par l'appareil
  ctx.fillStyle = p.casquette || "#222";
  ctx.beginPath();
  ctx.arc(1, -54.5, 6.9, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(-9, -54.4, 7, 2, p.casquette || "#222"); // visière portée à l'envers
  rect(5, -59, 10, 9, "#1b1c1f"); // boîtier
  rect(7, -62.4, 6, 3.4, "#d9d9d9"); // flash
  rect(15, -57.4, 17, 6, "#101113"); // téléobjectif
  rect(22, -58, 2, 7, "#3b3d42");
  rect(31, -58.6, 3, 7.2, "#2a2c30");
  ctx.fillStyle = "#6fa8dc";
  ctx.beginPath();
  ctx.arc(33.6, -54.4, 2.1, 0, 7);
  ctx.fill();
  if (flash > 0) {
    const cx = 36,
      cy = -54.4,
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 15 + flash * 15);
    g.addColorStop(0, `rgba(255,255,255,${flash})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(cx - 32, cy - 32, 64, 64);
    ctx.strokeStyle = `rgba(255,255,255,${flash})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4 + 0.2,
        r = 10 + flash * 14;
      ctx.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx.stroke();
  }
  ctx.restore();
}

Object.assign(FIGURES_SPECIALES, { haifa: dessinerHaifa, paparazzo: dessinerPaparazzo });

// Les paparazzis hèlent Haifa : bulle qui alterne français et arabe au-dessus du groupe
function dessinerCris(x, y) {
  if (x + 100 < cam || x - 100 > cam + LARGEUR) return;
  const mots = ["Haifa !", "هيفا !", "Haifa, ici !", "Un sourire !"],
    c = (temps * 0.55) % mots.length,
    i = Math.floor(c),
    u = c - i,
    a = Math.min(1, u * 5, (1 - u) * 5);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = "bold 13px sans-serif";
  const w = ctx.measureText(mots[i]).width + 18;
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 22, w, 24, 8);
  ctx.moveTo(x - 6, y + 2);
  ctx.lineTo(x - 12, y + 12);
  ctx.lineTo(x + 2, y + 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#222";
  ctx.textAlign = "center";
  ctx.fillText(mots[i], x, y - 5);
  ctx.restore();
}

// ---- Artistes de la scène (dessinés dans le plan de parallaxe de la scène, pieds sur y) ----

const COULEUR_NOTE = ["#ffd98a", "#ff8a80", "#fff", "#ffb347"];

// Notes de musique qui montent au-dessus de la scène
function dessinerNotes(x, y) {
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "center";
  for (let i = 0; i < 7; i++) {
    const u = (temps * 0.28 + i / 7) % 1;
    ctx.globalAlpha = Math.min(1, u * 6) * (1 - u);
    ctx.fillStyle = COULEUR_NOTE[i % 4];
    ctx.fillText(i % 3 ? "♪" : "♫", x - 150 + i * 50 + Math.sin(u * 6 + i) * 10, y - u * 90);
  }
  ctx.globalAlpha = 1;
}

function chanteuse() {
  const bal = Math.sin(temps * 2.2) * 2,
    lev = Math.sin(temps * 1.7) * 0.5 + 0.5,
    bouche = Math.abs(Math.sin(temps * 8)) * 1.6;
  ctx.fillStyle = "#1b110d";
  ctx.beginPath();
  ctx.moveTo(-5, -60);
  ctx.quadraticCurveTo(-16 + bal, -44, -12 + bal * 1.5, -24);
  ctx.lineTo(-2, -34);
  ctx.fill();
  const g = ctx.createLinearGradient(-10, -48, 10, 0);
  g.addColorStop(0, "#f5d36a");
  g.addColorStop(1, "#b8860b");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-5.6, -48);
  ctx.lineTo(5.6, -48);
  ctx.quadraticCurveTo(7, -38, 5, -32);
  ctx.quadraticCurveTo(12 + bal, -14, 15 + bal, 0);
  ctx.lineTo(-15 + bal, 0);
  ctx.quadraticCurveTo(-12, -14, -5, -32);
  ctx.quadraticCurveTo(-7, -38, -5.6, -48);
  ctx.fill();
  for (let i = 0; i < 16; i++) {
    const k = Math.sin(temps * 5 + i * 1.9);
    if (k > 0) rect(-9 + hachage(i + 3) * 18, -46 + hachage(i) * 44, 1.8, 1.8, "#fffbe6");
  }
  ctx.strokeStyle = "#e6b890";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(4, -45);
  ctx.lineTo(9 + lev * 3, -52 - lev * 5);
  ctx.lineTo(5.6, -57 - lev * 2);
  ctx.moveTo(-4, -45);
  ctx.lineTo(-14, -42 + lev * 4);
  ctx.stroke();
  rect(3, -61 - lev * 2, 3, 6, "#1c1c1c"); // micro
  mains("#cfd2d6", 4.4, -62 - lev * 2, 2.4);
  mains("#e6b890", 0, -54, 6.2);
  ctx.fillStyle = "#1b110d";
  ctx.beginPath();
  ctx.arc(0, -55, 7.2, Math.PI * 0.9, Math.PI * 2.05);
  ctx.fill();
  rect(-7.6, -57, 3.6, 11, "#1b110d");
  rect(3.4, -51.4, 2.4, bouche, "#7b1131");
  rect(3.2, -55, 1.6, 1.6, "#222");
}

function chanteur() {
  const bounce = Math.abs(Math.sin(temps * 2.6 + 1)) * 1.4,
    lev = Math.sin(temps * 1.5 + 2) * 0.5 + 0.5,
    bouche = Math.abs(Math.sin(temps * 7.5 + 1)) * 1.6;
  ctx.translate(0, -bounce);
  ctx.strokeStyle = "#e9dcc3";
  ctx.lineWidth = 5.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1.6, -27);
  ctx.lineTo(-3.4, bounce - 1);
  ctx.moveTo(1.6, -27);
  ctx.lineTo(4.4, bounce - 1);
  ctx.stroke();
  rect(-7.4, -48, 14.8, 23, "#efe6d2");
  ctx.fillStyle = "#8d1a28";
  ctx.beginPath();
  ctx.moveTo(-2.6, -48);
  ctx.lineTo(2.6, -48);
  ctx.lineTo(0, -35);
  ctx.fill();
  ctx.strokeStyle = "#efe6d2";
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(3, -45);
  ctx.lineTo(10, -50 - lev * 8);
  ctx.moveTo(-3, -45);
  ctx.lineTo(-13, -39 + lev * 5);
  ctx.stroke();
  rect(8, -62 - lev * 8, 3, 6, "#1c1c1c");
  mains("#cfd2d6", 9.6, -63 - lev * 8, 2.4);
  mains("#d9a577", 10, -51 - lev * 8, 2.2);
  mains("#d9a577", -13, -39 + lev * 5, 2.2);
  mains("#d9a577", 0, -54, 6.2);
  ctx.fillStyle = "#14100e";
  ctx.beginPath();
  ctx.arc(0, -55, 6.9, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(2, -52, 4.6, 1.4, "#14100e"); // moustache
  rect(3.4, -50.4, 2.4, bouche, "#5a1a1a");
  rect(3.2, -55, 1.6, 1.6, "#222");
}

function oudiste() {
  const grat = Math.sin(temps * 9) * 2.2;
  rect(-9, -20, 18, 3, "#5d4037"); // tabouret
  rect(-7, -17, 2.6, 17, "#5d4037");
  rect(5, -17, 2.6, 17, "#5d4037");
  ctx.strokeStyle = "#2a2a2f";
  ctx.lineWidth = 5.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1, -22);
  ctx.lineTo(10, -21);
  ctx.lineTo(10, -1);
  ctx.stroke();
  rect(-7, -47, 13.6, 26, "#1f1f24");
  rect(-2.6, -47, 5.2, 12, "#f2f2f2");
  ctx.fillStyle = "#7a4a2a"; // oud : coque en poire, manche coudé vers le haut
  ctx.beginPath();
  ctx.ellipse(8, -29, 13, 9.5, -0.2, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#3b2414";
  ctx.beginPath();
  ctx.arc(11, -29, 3.4, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#3b2414";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(18, -33);
  ctx.lineTo(34, -42);
  ctx.stroke();
  rect(32, -48, 8, 6, "#3b2414");
  ctx.strokeStyle = "#1f1f24";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(1, -44);
  ctx.lineTo(8 + grat, -32);
  ctx.moveTo(-2, -44);
  ctx.lineTo(24, -38);
  ctx.stroke();
  mains("#d9a577", 8 + grat, -32, 2);
  mains("#d9a577", 24, -38, 2);
  mains("#d9a577", 0, -54, 6.2);
  rect(-5.4, -66, 10.8, 10, "#b3202b"); // tarbouche
  rect(-3, -57, 6, 1.6, "#2b2b2b");
  rect(3.2, -54.6, 1.6, 1.6, "#222");
}

function violoniste() {
  const arc = Math.sin(temps * 4.2) * 7;
  ctx.strokeStyle = "#1f1f24";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1.6, -27);
  ctx.lineTo(-3.6, -1);
  ctx.moveTo(1.6, -27);
  ctx.lineTo(4.6, -1);
  ctx.stroke();
  rect(-7.2, -48, 14.4, 23, "#1f1f24");
  ctx.fillStyle = "#f2f2f2";
  ctx.beginPath();
  ctx.moveTo(-2.4, -48);
  ctx.lineTo(2.4, -48);
  ctx.lineTo(0, -37);
  ctx.fill();
  ctx.fillStyle = "#a0562a"; // violon calé sous le menton
  ctx.beginPath();
  ctx.ellipse(8, -47, 8, 3.6, -0.5, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#5a3418";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(14, -50);
  ctx.lineTo(27, -57);
  ctx.stroke();
  ctx.strokeStyle = "#1f1f24";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(1, -44);
  ctx.lineTo(10 + arc * 0.4, -35);
  ctx.moveTo(-2, -44);
  ctx.lineTo(23, -55);
  ctx.stroke();
  ctx.strokeStyle = "#e8d9b0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1 + arc, -43);
  ctx.lineTo(19 + arc, -51);
  ctx.stroke();
  mains("#d9a577", 10 + arc * 0.4, -35, 2);
  mains("#d9a577", 23, -55, 2);
  mains("#f0c8a0", 0, -54, 6.2);
  ctx.fillStyle = "#3a2a1c";
  ctx.beginPath();
  ctx.arc(0, -55, 6.9, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(3.2, -54.6, 1.6, 1.6, "#222");
}

function percussionniste() {
  const t1 = Math.abs(Math.sin(temps * 8)) * 5,
    t2 = Math.abs(Math.sin(temps * 8 + 1.6)) * 5;
  rect(-8, -18, 16, 3, "#5d4037");
  rect(-6, -15, 2.6, 15, "#5d4037");
  rect(4, -15, 2.6, 15, "#5d4037");
  ctx.strokeStyle = "#3b3b42";
  ctx.lineWidth = 5.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1, -20);
  ctx.lineTo(10, -19);
  ctx.lineTo(10, -1);
  ctx.stroke();
  rect(-7, -46, 13.6, 25, "#b8892c");
  ctx.fillStyle = "#c9a227"; // derbouka : tambour en gobelet
  ctx.beginPath();
  ctx.moveTo(6, -34);
  ctx.lineTo(24, -34);
  ctx.lineTo(18, -26);
  ctx.lineTo(18, -16);
  ctx.lineTo(24, -12);
  ctx.lineTo(8, -12);
  ctx.lineTo(12, -16);
  ctx.lineTo(12, -26);
  ctx.fill();
  rect(6, -35, 18, 2.4, "#f0e2b6");
  ctx.strokeStyle = "#b8892c";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(1, -43);
  ctx.lineTo(10, -38 - t1 * 0.4);
  ctx.moveTo(-2, -43);
  ctx.lineTo(19, -38 - t2 * 0.4);
  ctx.stroke();
  mains("#d9a577", 10, -38 - t1 * 0.4, 2);
  mains("#d9a577", 19, -38 - t2 * 0.4, 2);
  mains("#d9a577", 0, -53, 6.2);
  ctx.fillStyle = "#14100e";
  ctx.beginPath();
  ctx.arc(0, -54, 6.9, Math.PI, 2 * Math.PI);
  ctx.fill();
  rect(3.2, -53.6, 1.6, 1.6, "#222");
}

const ROLES_ARTISTES = { chanteuse, chanteur, oudiste, violoniste, percussionniste };

// Dessine un artiste de la scène ; x, y = position dans le plan (déjà décalé par la parallaxe)
function dessinerArtiste(a, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(a.ech * (a.dir || 1), a.ech);
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 13, 3, 0, 0, 7);
  ctx.fill();
  ROLES_ARTISTES[a.role]();
  ctx.restore();
}
