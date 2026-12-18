// Quartier 6 : Downtown (réglé pour L = 7500) : quartier récent de Haifa Wehbé et d'Em Sherif, Beirut Music Hall face au port, puis souk de Beyrouth.

const DT_L = ZONES.find((z) => z.id === "downtown").largeur;
const DT_MER_X0 = 2150, // la mer et la terrasse du Music Hall occupent [DT_MER_X0, DT_MER_X1] (distance depuis le début de la zone)
  DT_MER_X1 = 4150;
const DT_HAIFA_X = 1010; // Haifa pose pour les paparazzis juste avant son immeuble
const DT_SCENE_X = 3150; // centre de la scène rouge
const DT_LETTRES_X = 5270; // centre de « I ♥ Beirut » : au pied du hammam (voir l'alignement du plan 3)

// Ciel : jour pour le quartier récent, crépuscule sur la mer, lumière dorée dans le souk ; [distance, [haut, milieu, horizon]]
const CIELS_DT = [
  [0, ["#4a90d9", "#8ec5ef", "#e2f1fb"]],
  [1700, ["#4a90d9", "#8ec5ef", "#e2f1fb"]],
  [2500, ["#3b3170", "#b45d84", "#f8b567"]],
  [3600, ["#3b3170", "#b45d84", "#f8b567"]],
  [4400, ["#5f9fd8", "#f2c896", "#ffdcb0"]],
  [DT_L, ["#5f9fd8", "#f2c896", "#ffdcb0"]],
].map(([dx, c]) => [dx, c.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)))]);

// Couleurs du ciel à la distance dx depuis le début de la zone
function cielDT(dx) {
  let i = 1;
  while (i < CIELS_DT.length - 1 && dx > CIELS_DT[i][0]) i++;
  const [d0, a] = CIELS_DT[i - 1],
    [d1, b] = CIELS_DT[i],
    u = Math.max(0, Math.min(1, (dx - d0) / (d1 - d0)));
  return a.map((c, k) => `rgb(${c.map((v, j) => Math.round(v + (b[k][j] - v) * u)).join(",")})`);
}

// Ciel dessiné par bandes verticales de 16 px, chacune avec son dégradé (le ciel change d'ambiance le long de la zone)
function dessinerCielDT(x0, L) {
  const a = Math.max(x0, Math.floor(cam / 16) * 16),
    b = Math.min(x0 + L, cam + LARGEUR + 16);
  for (let sx = a; sx < b; sx += 16) {
    const [haut, mid, bas] = cielDT(sx - x0 + 8),
      g = ctx.createLinearGradient(0, 0, 0, SOL_Y);
    g.addColorStop(0, haut);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, bas);
    ctx.fillStyle = g;
    ctx.fillRect(sx, 0, 17, SOL_Y);
  }
}

// Part de crépuscule (0 = plein jour, 1 = soleil couchant) et de lumière dorée du souk, selon la distance depuis le début de la zone
const PROFIL_CREPUSCULE = [[0, 0], [1700, 0], [2500, 1], [3600, 1], [4400, 0], [DT_L, 0]];
const PROFIL_DORE = [[0, 0], [3600, 0], [4400, 1], [DT_L, 1]];
function profilDT(profil, dx) {
  let i = 1;
  while (i < profil.length - 1 && dx > profil[i][0]) i++;
  const [d0, a] = profil[i - 1],
    [d1, b] = profil[i];
  return a + (b - a) * Math.max(0, Math.min(1, (dx - d0) / (d1 - d0)));
}

// Voile coloré (c = "r,g,b") qui n'apparaît que là où le profil est > 0, avec des fondus aux limites
function teinteDT(x0, L, profil, c, alpha) {
  const g = ctx.createLinearGradient(x0, 0, x0 + L, 0);
  profil.forEach(([dx, u]) => g.addColorStop(dx / L, `rgba(${c},${(u * alpha).toFixed(3)})`));
  ctx.fillStyle = g;
  ctx.fillRect(x0, 0, L, SOL_Y);
}

const BATEAUX_DT = [
  { sprite: "vedette", xr: 2850, y: 300, amp: 380, v: 34, phase: 0.6 },
  { sprite: "horsbord", xr: 3500, y: 330, amp: 320, v: 58, phase: 1.3 },
];

// Artistes : décalage (px) par rapport au centre de la scène
const ARTISTES_DT = [
  { role: "oudiste", off: -172, ech: 1.12, dir: 1 },
  { role: "chanteur", off: -88, ech: 1.15, dir: 1 },
  { role: "chanteuse", off: 0, ech: 1.18, dir: 1 },
  { role: "percussionniste", off: 90, ech: 1.12, dir: -1 },
  { role: "violoniste", off: 170, ech: 1.15, dir: -1 },
];

// Passants, serveurs, public du Music Hall, touristes et clientes du souk
const FOULE_DT = (() => {
  const r = mulberry32(2026),
    f = (o) => figurant(r, o),
    foule = [],
    choix = (t) => t[Math.floor(r() * t.length)],
    marche = (dx, type, o = {}) => foule.push(f({ dx, amp: 40 + r() * 80, vit: 14 + r() * 10, type, ...o })),
    sacs = () => [choix(["#111", "#f5f5f0", "#e8c3c8", "#b71c1c", "#1f4e79"]), choix(["#111", "#f5f5f0", "#d9a441"])];
  // Quartier récent : promeneurs chics, quelques passants chargés de sacs (amplitude courte pour ne pas traverser les voitures)
  [100, 560, 1780, 1860].forEach((dx, i) => marche(dx, [1, 2, 3, 0][i], { amp: 40 + r() * 15, ...(i % 2 === 0 ? { courses: sacs() } : {}) }));
  // Em Sherif : serveurs en noir qui slaloment entre les tables
  [1330, 1610].forEach((dx) => foule.push(f({ dx, amp: 110, vit: 26, type: 4, haut: "#15171a", bas: "#15171a", plateau: true })));
  // Music Hall : public en costume et en robe du soir massé devant la scène, certains filment ou applaudissent
  const costumes = ["#1b2631", "#2c3e50", "#222", "#34495e", "#3b3b44"],
    robes = ["#c2185b", "#d4a017", "#171717", "#7b1fa2", "#b71c1c", "#1565c0"];
  for (let i = 0, dx = 2820; dx < 3520; i++, dx += 22 + r() * 40) {
    const femme = i % 3 === 1,
      c = femme ? choix(robes) : choix(costumes);
    foule.push(f({ dx, type: femme ? 2 : 4, haut: c, bas: femme ? "#1b2631" : c, dir: dx < DT_SCENE_X ? 1 : -1, applaudit: i % 2 === 0, telephone: i % 5 === 3 }));
  }
  [2400, 2540, 3720, 3880].forEach((dx, i) => marche(dx, [2, 4, 2, 4][i], { haut: choix(robes), bas: "#1b2631" }));
  foule.push(f({ dx: 2640, amp: 110, vit: 24, type: 4, haut: "#15171a", bas: "#15171a", plateau: true }));
  foule.push(f({ dx: 3820, amp: 110, vit: 24, type: 4, haut: "#15171a", bas: "#15171a", plateau: true }));
  // Souk : clientes aux sacs de luxe, familles, touristes qui se photographient devant « I ♥ Beirut »
  [4300, 4470, 4650, 5700, 5850, 6030, 6200, 6400, 6600, 6800, 7000, 7250].forEach((dx, i) => marche(dx, [2, 4, 2, 3, 2, 1, 2, 4, 3, 2, 4, 2][i], { courses: sacs() }));
  [-230, -170, -110, 120, 180, 240].forEach((d, i) => foule.push(f({ dx: DT_LETTRES_X + d, type: [2, 4, 2, 0, 2, 4][i], dir: d < 0 ? 1 : -1, telephone: i % 2 === 0 })));
  [-40, 20].forEach((d, i) => foule.push(f({ dx: DT_LETTRES_X + d, type: 5, saut: 9, dir: i ? -1 : 1 })));
  return foule;
})();

// Haifa pose, ses paparazzis (à genoux ou debout) la mitraillent des deux côtés, son garde du corps veille
const SPECIAUX_DT = [
  { special: "haifa", dx: DT_HAIFA_X, dir: 1, phase: 0.3, ech: 1.05 },
  { special: "agent", dx: DT_HAIFA_X + 30, dir: -1, phase: 0.55 },
  { special: "paparazzo", dx: DT_HAIFA_X - 215, dir: 1, phase: 0.1, cad: 1.1, haut: "#2b2f33", casquette: "#222" },
  { special: "paparazzo", dx: DT_HAIFA_X - 160, dir: 1, phase: 0.45, cad: 0.8, genou: true, haut: "#4b5a3c", casquette: "#8d1a1a" },
  { special: "paparazzo", dx: DT_HAIFA_X - 105, dir: 1, phase: 0.7, cad: 1.3, haut: "#3a3a40", casquette: "#1a3a5c" },
  { special: "paparazzo", dx: DT_HAIFA_X + 110, dir: -1, phase: 0.25, cad: 0.9, haut: "#5a4632", casquette: "#222" },
  { special: "paparazzo", dx: DT_HAIFA_X + 168, dir: -1, phase: 0.6, cad: 1.2, genou: true, haut: "#2b2f33", casquette: "#6b6b6b" },
];

const TERRASSES_DT = [1240, 1420, 1600].map((dx, i) => ({
  dx,
  parasol: "parasolSherif",
  chaise: "#e9ecee",
  sansNarguile: true,
  haut1: ["#f4efe2", "#2c3e50", "#c2185b"][i],
  haut2: ["#2c3e50", "#e8c3c8", "#1f4e79"][(i + 1) % 3],
}));

// Voitures de luxe garées derrière le trottoir (plan 0.85) devant les immeubles, puis deux voitures de sport au bord du trottoir
const VOITURES_RUE_DT = [
  ["suvBlanc", 250],
  ["sportBlanche", 470],
  ["berlineNoire", 690],
  ["suvChampagne", 920],
  ["sportBleue", 1140],
  ["suvBordeaux", 1330],
  ["sportOrange", 1560],
  ["suvGris", 1770],
  ["berlineBlanche", 1930],
];
const VOITURES_TROTTOIR_DT = [
  ["sportJaune", 335, 1],
  ["sportRouge", 1960, 1],
];

// Trottoir : dalles de pierre, caillebotis de bois face à la mer, pavés dans le souk ; chaussée commune
function dessinerTrottoirDowntown(x0, L) {
  const t = SOL_Y - 34,
    a = Math.max(x0, cam - 20),
    b = Math.min(x0 + L, cam + LARGEUR + 20),
    zone = (d0, d1, fn) => {
      const s = Math.max(a, x0 + d0),
        e = Math.min(b, x0 + d1);
      if (e > s) fn(s, e - s);
    };
  zone(0, DT_MER_X0, (s, w) => {
    rect(s, t, w, 20, "#d3cdbd");
    for (let sx = Math.ceil(s / 44) * 44; sx < s + w; sx += 44) rect(sx, t, 1, 20, "rgba(0,0,0,0.08)");
    rect(s, t, w, 3, "#ebe6d6");
  });
  zone(DT_MER_X0, DT_MER_X1, (s, w) => {
    rect(s, t, w, 20, "#8a6240");
    for (let sx = Math.ceil(s / 9) * 9; sx < s + w; sx += 9) rect(sx, t, 1, 20, "rgba(40,22,10,0.4)");
    rect(s, t, w, 3, "#b98a5a");
  });
  zone(DT_MER_X1, L, (s, w) => {
    rect(s, t, w, 20, "#a3a2a4");
    ctx.strokeStyle = "rgba(60,60,64,0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let sx = Math.ceil(s / 14) * 14; sx < s + w; sx += 14) {
      ctx.moveTo(sx, t);
      ctx.lineTo(sx, t + 10);
      ctx.moveTo(sx + 7, t + 10);
      ctx.lineTo(sx + 7, t + 20);
    }
    ctx.moveTo(s, t + 10);
    ctx.lineTo(s + w, t + 10);
    ctx.stroke();
    rect(s, t, w, 3, "#c4c3c5");
  });
  rect(a, SOL_Y - 14, b - a, 3, "#e8e2d2");
  rect(a, SOL_Y - 11, b - a, 2, "#8f8a7a");
  rect(a, SOL_Y - 9, b - a, 9, "#6d6e71");
  for (let sx = Math.ceil(a / 12) * 12; sx < b; sx += 12) {
    rect(sx, SOL_Y - 9, 1, 4, "rgba(0,0,0,0.25)");
    rect(sx + 6, SOL_Y - 5, 1, 5, "rgba(0,0,0,0.25)");
  }
}

// Guirlandes d'ampoules tendues entre des poteaux sur le caillebotis du Music Hall
function dessinerGuirlandes(x0) {
  const poteaux = [2230, 2590, 2950, 3350, 3710, 4070],
    haut = SOL_Y - 14 - 160;
  poteaux.forEach((dx) => rect(x0 + dx - 1.5, haut, 3, 160, "#2b2f33"));
  for (let k = 0; k < poteaux.length - 1; k++) {
    const xa = x0 + poteaux[k],
      xb = x0 + poteaux[k + 1];
    if (xb < cam - 20 || xa > cam + LARGEUR + 20) continue;
    ctx.strokeStyle = "rgba(30,30,34,0.8)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = xa; x <= xb; x += 6) {
      const u = (x - xa) / (xb - xa),
        y = haut + 4 + Math.sin(u * Math.PI) * 26;
      if (x === xa) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    for (let x = xa + 8; x < xb - 4; x += 14) {
      const u = (x - xa) / (xb - xa),
        y = haut + 4 + Math.sin(u * Math.PI) * 26 + 2,
        s = 0.7 + 0.3 * Math.sin(temps * 3 + x * 0.3);
      ctx.fillStyle = `rgba(255,190,90,${0.2 * s})`;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 7);
      ctx.fill();
      ctx.fillStyle = `rgba(255,236,170,${0.9 * s})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, 7);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }
}

// Projecteurs de la scène : faisceaux colorés qui balaient les artistes ; (x, y) = centre de la scène au niveau du plancher
function dessinerFaisceaux(x, yPlancher) {
  const y0 = yPlancher - 165,
    lueur = ctx.createRadialGradient(x, yPlancher - 70, 10, x, yPlancher - 70, 280);
  lueur.addColorStop(0, "rgba(255,60,50,0.24)");
  lueur.addColorStop(1, "rgba(255,60,50,0)");
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = lueur;
  ctx.fillRect(x - 280, yPlancher - 350, 560, 350);
  for (let i = 0; i < 5; i++) {
    const sx = x - 192 + i * 96,
      cible = x + Math.sin(temps * 0.9 + i * 1.7) * 150 + (i - 2) * 30,
      c = ["255,120,90", "255,214,140", "255,255,255", "255,170,80", "255,100,140"][i];
    ctx.fillStyle = `rgba(${c},0.13)`;
    ctx.beginPath();
    ctx.moveTo(sx - 4, y0);
    ctx.lineTo(sx + 4, y0);
    ctx.lineTo(cible + 40, yPlancher);
    ctx.lineTo(cible - 40, yPlancher);
    ctx.fill();
    const g = ctx.createRadialGradient(cible, yPlancher - 2, 2, cible, yPlancher - 2, 44);
    g.addColorStop(0, `rgba(${c},0.38)`);
    g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(cible - 44, yPlancher - 46, 88, 46);
  }
  ctx.globalCompositeOperation = "source-over";
}

function dessinerDowntown(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    H = CORN_HORIZON,
    mer0 = x0 + DT_MER_X0,
    mer1 = x0 + DT_MER_X1,
    k = 0.8;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Ciel, nuages, soleil bas, montagnes du Liban
  dessinerCielDT(x0, L);
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 105);
  plan(x0, 0.15, (o) => {
    const sx = o + posZT(0.15, 3000),
      halo = ctx.createRadialGradient(sx, H - 20, 10, sx, H - 20, 190);
    halo.addColorStop(0, "rgba(255,200,120,0.85)");
    halo.addColorStop(1, "rgba(255,150,90,0)");
    ctx.globalAlpha = profilDT(PROFIL_CREPUSCULE, cam + 480 - x0); // le soleil n'apparaît qu'au crépuscule
    ctx.fillStyle = halo;
    ctx.fillRect(sx - 190, H - 210, 380, 210);
    ctx.fillStyle = "#ffe9b0";
    ctx.beginPath();
    ctx.arc(sx, H - 20, 26, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1;
  });
  bande("montagnes", 0.15, H + 2 - 170);

  // Mer, port de Beyrouth (grues bleues et rouges, conteneurs) et bateaux : limités à la partie Music Hall
  ctx.save();
  ctx.beginPath();
  ctx.rect(mer0, 0, mer1 - mer0, SOL_Y);
  ctx.clip();
  const mer = ctx.createLinearGradient(0, H, 0, t - 8);
  mer.addColorStop(0, "#f0a56c");
  mer.addColorStop(0.16, "#b3688c");
  mer.addColorStop(0.5, "#4d5496");
  mer.addColorStop(1, "#243e7a");
  rect(mer0, H, mer1 - mer0, t - 8 - H, mer);
  plan(x0, 0.15, (o) => {
    const sx = o + posZT(0.15, 3000);
    for (let j = 0; j < 14; j++) {
      const w = 80 - j * 3 + Math.sin(temps * 2 + j) * 6;
      rect(sx - w / 2, H + 4 + j * 13, w, 3, `rgba(255,208,140,${0.5 - j * 0.03})`);
    }
  });
  etincelles(0.3, 50, H + 6, t - 40, 0.45);
  plan(x0, 0.4, (o) => {
    const y = H + 14;
    rect(o + 500, H + 2, 2500, 14, "#5a5450");
    rect(o + 500, H + 2, 2500, 2, "#8a8480");
    for (let i = 0; i < 7; i++) poser("conteneurs", o + 500 + i * 372, y, 1);
    [780, 1290, 1800, 2310, 2820].forEach((x) => poser("grueLevee", o + x, y - 4, 0.56));
    [560, 1060, 1590, 2120, 2650].forEach((x) => poser("grueQuai", o + x, y + 2, 0.72));
  });
  plan(x0, 0.6, (o) => BATEAUX_DT.forEach((b) => dessinerBateau(b, o)));
  rect(mer0, t - 12, mer1 - mer0, 12, "#4e3f48");
  rect(mer0, t - 12, mer1 - mer0, 2, "#8a7280");
  ctx.restore();
  teinteDT(x0, L, PROFIL_CREPUSCULE, "70,36,104", 0.3);

  // Plan 2 (0.55) : tours de verre derrière les immeubles récents (jamais au-dessus de la mer), minarets au-dessus du souk
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.rect(mer0, 0, mer1 - mer0, SOL_Y);
  ctx.clip("evenodd");
  plan(x0, 0.55, (o) => {
    const y = t - 14;
    rangee(o, ["tourVerre2", "tourVerre1", "tourVerre3", "tourVerre5", "tourVerre4", "tourVerre1", "tourVerre2", "tourVerre3", "tourVerre5", "tourVerre1", "tourVerre4", "tourVerre3"], posZT(0.55, 60), y, 1, 24);
    rangee(o, ["tourVerre3", "tourVerre5", "tourVerre1", "tourVerre4", "tourVerre2", "tourVerre1", "tourVerre3", "tourVerre5", "tourVerre4", "tourVerre1", "tourVerre2", "tourVerre3", "tourVerre5", "tourVerre1"], posZT(0.55, 4200), y, 1, 70);
    poser("minaretFin", o + posZT(0.55, 4730) - 23, y, 1);
    poser("minaret", o + posZT(0.55, 5170) - 31, y, 1);
    poser("minaretFin", o + posZT(0.55, 6000) - 23, y, 1);
    poser("minaret", o + posZT(0.55, 6900) - 31, y, 1);
  });
  ctx.restore();
  brume(0.08);

  // Plan 3 (0.8) : immeubles récents, Haifa et Em Sherif, Music Hall et son bar, arcades, hammam, boutiques du souk, cinéma
  plan(x0, k, (o) => {
    const pos = (nom, dx) => poser(nom, o + posZT(k, dx) - ASSETS[nom].w / 2, t, 1);
    [["immRecentC", 20], ["immRecentA", 290], ["immRecentB", 540], ["immRecentC", 800], ["immRecentD", 1020], ["immeubleHaifa", 1330], ["immRecentA", 1770], ["immRecentB", 1960], ["immRecentD", 2150]].forEach(([n, dx]) => pos(n, dx));
    [["barLumineux", 2680], ["sceneMusicHall", DT_SCENE_X], ["barLumineux", 3640]].forEach(([n, dx]) => pos(n, dx));
    // Souk : bâtiments bout à bout (en unités du plan, la parallaxe comprimant les distances), de Dior à la mosquée
    let px = o + posZT(k, 4150) - 105;
    ["soukDior", "arcadesSouk", "hammam", "soukFendi", "soukValentino", "soukBulgari", "cinemaSouk", "soukCartier", "mosqueeSouk", "soukGucci"].forEach((n) => {
      poser(n, px, t, 1);
      px += ASSETS[n].w - 10;
    });
    // Scène : artistes, notes de musique et projecteurs
    const sx = o + posZT(k, DT_SCENE_X),
      plancher = t - 36;
    if (sx + 400 > k * cam && sx - 400 < k * cam + LARGEUR) {
      ARTISTES_DT.forEach((a) => dessinerArtiste(a, sx + a.off, plancher));
      dessinerNotes(sx, plancher - 80);
      dessinerFaisceaux(sx, plancher);
    }
  });
  teinteDT(x0, L, PROFIL_CREPUSCULE, "60,30,90", 0.14);
  teinteDT(x0, L, PROFIL_DORE, "255,196,120", 0.12);

  // Plan 3b (0.85) : voitures de luxe garées dans la rue derrière le trottoir
  plan(x0, 0.85, (o) => VOITURES_RUE_DT.forEach(([n, dx]) => poser(n, o + posZT(0.85, dx) - ASSETS[n].w * 0.4, t - 1, 0.8)));

  // Plan 4 (1.0) : trottoir, palmiers, lampadaires, terrasses d'Em Sherif, voitures, personnages
  dessinerTrottoirDowntown(x0, L);
  const pied = SOL_Y - 14;
  [70, 450, 1210, 1590, 1970].forEach((dx) => poser("lampeVille", x0 + dx, pied, 0.9));
  [4330, 4780, 5700, 6100, 6560, 6980, 7360].forEach((dx) => poser("lampeSouk", x0 + dx, pied, 0.95));
  [200, 600, 1790, 2090].forEach((dx) => poser("palmierMince", x0 + dx, pied, 0.9));
  [4620, 5800, 6330, 7200].forEach((dx) => poser("ficus", x0 + dx, pied, 0.7));
  [4500, 5900, 6800].forEach((dx) => poser("banc", x0 + dx, pied, 1));
  poser("iLoveBeirut", x0 + DT_LETTRES_X - 280, pied + 8, 1);
  [
    [2330, "tableHaute"],
    [2480, "tableHaute"],
    [3750, "tableHaute"],
    [3920, "tableHaute"],
  ].forEach(([dx, n]) => poser(n, x0 + dx, pied + 2, 1));
  dessinerGuirlandes(x0);
  TERRASSES_DT.forEach((p) => dessinerTerrasse(p, x0));
  VOITURES_TROTTOIR_DT.forEach(([n, dx, e]) => poser(n, x0 + dx, SOL_Y - 11, e));
  FOULE_DT.forEach((p) => dessinerPassant(p, x0));
  SPECIAUX_DT.forEach((p) => dessinerSpecial(p, x0));
  dessinerCris(x0 + DT_HAIFA_X - 150, SOL_Y - 140);
  ctx.restore();
}

DECORS.downtown = dessinerDowntown;
