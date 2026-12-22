// Figurants de décor (passants, familles, joggeurs, pêcheurs, ouvriers, enfants) : fabrique et dessin animé.

// Fabrique un figurant à partir de valeurs par défaut (voir PASSANTS) ; o remplace ce qu'on veut
function figurant(r, o) {
  const choix = (t) => t[Math.floor(r() * t.length)];
  return {
    dx: 0,
    amp: 0,
    vit: 18,
    phase: r() * 2,
    type: 4,
    haut: choix([
      "#c0392b",
      "#2c6fa8",
      "#f4efe2",
      "#2e7d32",
      "#f1c40f",
      "#8e44ad",
      "#e67e22",
      "#16a085",
    ]),
    bas: choix(["#2c3e50", "#5d4037", "#34495e", "#7f8c8d", "#1b2631"]),
    peau: choix(["#f0c8a0", "#d9a577", "#b98059"]),
    cheveux: choix(["#1c1c1c", "#4a3220", "#7a5230", "#b8a07a"]),
    sac: choix(["#1f4e79", "#7b241c", "#2e4a2a", "#444"]),
    ech: 0.82 + r() * 0.12,
    ...o,
  };
}

function dessinerPassant(p, o) {
  let x = o + p.dx,
    dir = p.dir || (p.dx % 200 < 100 ? 1 : -1),
    pas = 0;
  if (p.amp > 0) {
    const u = ((temps * p.vit) / (2 * p.amp) + p.phase) % 2;
    x = o + p.dx - p.amp + 2 * p.amp * (u < 1 ? u : 2 - u);
    dir = u < 1 ? 1 : -1;
    pas = temps * (p.cad || p.vit * 0.4) + p.phase * 9;
  }
  if (p.saut) pas = temps * 5 + p.phase * 9; // enfant qui bondit sur place
  if (x + 90 < cam || x - 90 > cam + LARGEUR) return; // hors écran
  const s = p.ech * (p.type === 5 ? 0.72 : 1),
    sw = Math.sin(pas),
    robe = p.type === 2 || p.type === 3,
    sportif = p.type === 6,
    ouvrier = p.type === 9,
    chariot = p.type === 10,
    hop = p.saut ? Math.abs(Math.sin(pas / 2)) * p.saut : 0;
  ctx.save();
  ctx.translate(x, SOL_Y - 20);
  ctx.scale(s * dir, s);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 11 - hop * 0.15, 3, 0, 0, 7);
  ctx.fill();
  ctx.translate(0, -hop);
  ctx.lineCap = "round";
  if (p.type === 0) rect(-11, -45, 7, 16, p.sac); // sac à dos
  // jambes
  ctx.strokeStyle = p.type === 3 ? p.bas : robe || sportif ? p.peau : p.bas;
  ctx.lineWidth = robe ? 3.5 : 5;
  for (const k of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(k * sw * (sportif ? 13 : 8), -1);
    ctx.stroke();
  }
  if (sportif) rect(-6.5, -30, 13, 8, p.bas); // short
  // buste, robe ou long manteau
  if (robe) {
    const long = p.type === 3 || p.longue,
      bord = long ? 8 : 9;
    ctx.fillStyle = p.type === 3 ? p.bas : p.haut;
    ctx.beginPath();
    ctx.moveTo(-6, -46);
    ctx.lineTo(6, -46);
    ctx.lineTo(bord, long ? -6 : -22);
    ctx.lineTo(-bord, long ? -6 : -22);
    ctx.fill();
  } else rect(-6.5, -47, 13, sportif ? 18 : 22, p.haut);
  if (p.smoking) {
    rect(-2, -46, 4.4, 14, "#f8f8f4"); // plastron et nœud papillon
    rect(-2.4, -46.6, 5.2, 2.2, "#111");
  }
  if (ouvrier) {
    rect(-6.5, -40, 13, 2.4, "#f4f4f4"); // bandes réfléchissantes du gilet
    rect(-6.5, -33, 13, 2.4, "#f4f4f4");
  }
  // bras
  ctx.strokeStyle = robe && p.type === 3 ? p.bas : sportif ? p.peau : p.haut;
  ctx.lineWidth = 4;
  for (const k of [-1, 1]) {
    let bx = -k * sw * (sportif ? 11 : 7),
      by = -29;
    if (p.saut) by = -46 - Math.abs(sw) * 6;
    if (p.pancarte) {
      bx = 2 + 3 * k;
      by = -64;
    }
    if (chariot) {
      bx = 13;
      by = -30;
    }
    if (ouvrier) {
      bx = k === 1 ? 6 : 1;
      by = k === 1 ? -50 : -28; // une main à la cigarette
    }
    if (p.applaudit) {
      bx = 3 + Math.abs(Math.sin(temps * 7 + p.phase * 9)) * 6; // les mains se rejoignent devant la poitrine
      by = -45;
    }
    if (p.telephone && k === 1) {
      bx = 8;
      by = -66;
    }
    if (p.glace && k === 1) {
      bx = 9;
      by = -37;
    }
    if (p.plateau && k === 1) {
      bx = 9;
      by = -50;
    }
    if (p.verre && k === 1) {
      bx = 9;
      by = p.saut ? -60 : -41; // verre levé quand on danse
    }
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.fillStyle = p.peau;
    ctx.beginPath();
    ctx.arc(bx, by + 1, 2.2, 0, 7);
    ctx.fill();
  }
  if (p.glace) {
    // cornet à emporter : gaufrette et une ou deux boules
    const boules = [].concat(p.glace);
    ctx.fillStyle = "#d9a35a";
    ctx.beginPath();
    ctx.moveTo(6.6, -38);
    ctx.lineTo(11.4, -38);
    ctx.lineTo(9, -30);
    ctx.fill();
    boules.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(9, -41 - i * 5, 3.6, 0, 7);
      ctx.fill();
    });
  }
  if (p.verre) {
    const y = p.saut ? -68 : -49;
    rect(6.8, y, 4.8, 8, p.verre);
    rect(6.8, y, 4.8, 1.2, "rgba(255,255,255,0.8)");
  }
  if (p.telephone) {
    // téléphone brandi : l'écran éclaire la main
    rect(6.5, -73, 4.6, 8, "#1b1b1f");
    rect(7.2, -72, 3.2, 6, "#bfe9ff");
  }
  if (p.plateau) {
    // plateau tenu à bout de bras, verres dessus
    rect(1, -52.6, 17, 1.8, "#c9ccd0");
    rect(5, -58, 3, 5.4, "rgba(255,255,255,0.85)");
    rect(11, -56, 3, 3.4, "#e8a33d");
  }
  if (p.courses) {
    // sacs de shopping en papier glacé, suspendus à la main
    p.courses.forEach((c, i) => {
      const x = 4 + i * 7 + sw * (i ? -2 : 2);
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(x + 4.5, -22, 3, Math.PI, 2 * Math.PI);
      ctx.stroke();
      rect(x, -22, 9, 12, c);
      rect(x, -22, 9, 1.8, "rgba(255,255,255,0.45)");
    });
  }
  if (chariot) {
    // grand chariot à bagages chargé de valises colorées
    const v = p.valises || ["#e53935", "#1e88e5", "#fdd835"],
      valise = (x, y, w, h, c) => {
        rect(x, y, w, h, c);
        rect(x + 2, y + 2, 3, h - 4, "rgba(255,255,255,0.35)");
        rect(x, y + h * 0.55, w, 1.8, "rgba(0,0,0,0.25)");
      };
    ctx.strokeStyle = "#6f7a80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(13, -30);
    ctx.lineTo(16, -10);
    ctx.stroke();
    valise(18, -27, 22, 17, v[0]);
    valise(41, -23, 11, 13, v[1]);
    valise(21, -40, 17, 13, v[2]);
    rect(26, -43, 7, 3, "#333");
    if (v[3]) {
      ctx.fillStyle = v[3];
      ctx.beginPath();
      ctx.ellipse(46, -29, 7, 4.5, 0, 0, 7);
      ctx.fill();
    }
    rect(14, -10, 40, 4, "#555d63");
    ctx.fillStyle = "#222";
    for (const wx of [20, 48]) {
      ctx.beginPath();
      ctx.arc(wx, -4, 3.4, 0, 7);
      ctx.fill();
    }
  }
  if (p.type === 1) rect(5 + sw * 7, -26, 10, 8, "#4e342e"); // mallette
  if (p.type === 2) rect(6 - sw * 7, -26, 7, 7, p.sac); // sac à main
  if (p.type === 7) {
    // pêcheur : seau, canne à pêche, fil et flotteur qui ballotte
    const bob = Math.sin(temps * 2 + p.phase * 5) * 1.5;
    rect(-18, -9, 8, 9, "#2e7d6b");
    ctx.strokeStyle = "#5d4037";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(4, -30);
    ctx.lineTo(56, -84);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(56, -84);
    ctx.lineTo(58, -62 + bob);
    ctx.stroke();
    ctx.fillStyle = "#e53935";
    ctx.beginPath();
    ctx.arc(58, -62 + bob, 2.2, 0, 7);
    ctx.fill();
  }
  // tête
  ctx.fillStyle = p.peau;
  ctx.beginPath();
  ctx.arc(0, -53, 6.2, 0, 7);
  ctx.fill();
  ctx.fillStyle = p.type === 3 ? p.haut : p.cheveux;
  ctx.beginPath();
  if (p.type === 3)
    ctx.arc(0, -53, 7.2, 0.15, Math.PI + 0.4); // voile
  else ctx.arc(0, -54, 6.8, Math.PI, 2 * Math.PI);
  ctx.fill();
  if (p.type === 3) {
    ctx.beginPath();
    ctx.arc(0, -53, 7.2, Math.PI, 2 * Math.PI);
    ctx.fill();
  }
  if (p.type === 2) rect(-7.5, -56, 4, 13, p.cheveux); // cheveux longs
  if (sportif) rect(-6.8, -57, 13.6, 2.4, "#e53935"); // bandeau
  if (p.type === 7) {
    ctx.fillStyle = "#d9c07a"; // chapeau de paille
    ctx.beginPath();
    ctx.ellipse(0, -58, 9.5, 2.6, 0, 0, 7);
    ctx.fill();
    rect(-5, -63, 10, 6, "#d9c07a");
  }
  if (ouvrier) {
    ctx.fillStyle = p.casque || "#f4d03f"; // casque de chantier
    ctx.beginPath();
    ctx.arc(0, -54, 7.4, Math.PI, 2 * Math.PI);
    ctx.fill();
    rect(-8.8, -54, 17.6, 2.2, p.casque || "#f4d03f");
    rect(5, -51.5, 6, 1.6, "#f4f4f4"); // cigarette, braise et fumée qui monte
    rect(10.5, -51.5, 1.8, 1.6, "#ff5a1f");
    for (let i = 0; i < 4; i++) {
      const u = (temps * 0.45 + i / 4 + p.phase) % 1;
      ctx.fillStyle = `rgba(190,190,190,${0.45 * (1 - u)})`;
      ctx.beginPath();
      ctx.arc(12 + Math.sin(u * 6 + i) * 4 + u * 6, -52 - u * 34, 1.8 + u * 4.5, 0, 7);
      ctx.fill();
    }
  }
  if (p.ballon) {
    const bs = [].concat(p.ballon);
    bs.forEach((c, i) => {
      const bx = 6 + (i - (bs.length - 1) / 2) * 9 + Math.sin(temps * 1.5 + i + p.phase * 5) * 2,
        by = -98 - (i % 2) * 8;
      ctx.strokeStyle = "#888";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(3, -29);
      ctx.lineTo(bx, by + 10);
      ctx.stroke();
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(bx, by, 8, 10, 0, 0, 7);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.ellipse(bx - 2.5, by - 3.5, 2, 3, 0, 0, 7);
      ctx.fill();
    });
  }
  if (p.pancarte) {
    // pancarte d'accueil brandie à bout de bras (le texte n'est jamais retourné)
    ctx.save();
    ctx.translate(2, -78);
    ctx.rotate(Math.sin(temps * 2.5 + p.phase * 6) * 0.07);
    ctx.scale(dir, 1);
    ctx.font = "bold 8px sans-serif";
    const w = ctx.measureText(p.pancarte.t).width + 10;
    rect(-1, 8, 2, 8, "#8d6e63");
    rect(-w / 2, -10, w, 18, p.pancarte.c);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-w / 2 + 1, -9, w - 2, 16);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(p.pancarte.t, 0, 3);
    ctx.restore();
  }
  rect(3, -54, 1.6, 1.6, "#222"); // œil
  if (p.lunettes) {
    rect(1.4, -55.4, 6.4, 2.8, "#101114"); // grandes lunettes de soleil
    rect(-0.4, -54.6, 2, 0.9, "#101114");
  }
  ctx.restore();
}
