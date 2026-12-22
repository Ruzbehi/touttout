// Quartier 10 : Mar Mikhaël, la nuit (réglé pour L = 7900) : bars et cafés dans les vieilles maisons mitoyennes, escaliers peints, station-service où l'on fait la fête,
// puis le siège d'Électricité du Liban face au port et au silo qui fume encore. Au-dessus, la colline d'Achrafieh et ses tours récentes.

const MM_L = ZONES.find((z) => z.id === "marmkhael").largeur;
const MM_PORT = 5700; // à partir d'ici la colline s'efface et laisse voir le port (distance depuis le début de la zone)

// Rangée de façades au plan 0.8 : [sprite, échelle] ou ["#", vide en px]
const RANGEE_MM = [
  ["#", 60], ["mmJaune", 1], ["mmRose", 1], ["mmPierre", 1], ["mmPub", 1], ["mmBrique", 1], ["#", 24], ["mmVerte", 1], ["mmSable", 1], ["mmRose", 1],
  ["mmDaraj", 1], ["mmPierre", 1], ["mmJaune", 1], ["mmPub", 1], ["#", 20], ["mmBrique", 1], ["mmVerte", 1], ["mmSable", 1],
  ["#", 40], ["mmStation", 1], ["#", 40], ["mmBrique", 1], ["mmJaune", 1], ["mmVerte", 1],
  ["#", 150], ["mmEDL", 0.94],
];
const POS_MM = {}; // centre de la première occurrence, en distance depuis le début de la zone
const FACADES_MM = [];
(() => {
  let q = 0;
  RANGEE_MM.forEach(([nom, e]) => {
    if (nom === "#") return void (q += e);
    const w = ASSETS[nom].w * e,
      centre = 480 + (posZT(0.8, 0) + q + w / 2 - 480) / 0.8; // retour du plan 0.8 vers la position nominale
    POS_MM[nom] = POS_MM[nom] || centre;
    FACADES_MM.push({ nom, e, q, w, centre });
    q += w;
  });
})();
const BARS_MM = FACADES_MM.filter((f) => !["mmDaraj", "mmStation", "mmEDL"].includes(f.nom));
const LUEURS_MM = { mmJaune: "255,160,50", mmRose: "255,70,150", mmPierre: "90,220,190", mmPub: "70,190,255", mmBrique: "255,100,70", mmVerte: "170,110,255", mmSable: "255,200,90" };

// Fêtards devant les bars : duos autour d'un mange-debout, danseurs, passants
const r_mm = mulberry32(2019);
const TABLES_MM = [],
  FETARDS_MM = [];
BARS_MM.forEach((b, i) => {
  const dx = b.centre + (r_mm() - 0.5) * 70;
  TABLES_MM.push(dx);
  FETARDS_MM.push(fetard(r_mm, { dx: dx - 25, dir: 1, type: 2 }), fetard(r_mm, { dx: dx + 25, dir: -1, type: 4 }));
  if (i % 3 === 1) [-84, -62].forEach((d, k) => FETARDS_MM.push(fetard(r_mm, { dx: dx + d, type: k ? 4 : 2, saut: 2.5 + k * 1.5 }))); // ça danse
  FETARDS_MM.push(fetard(r_mm, { dx: dx + 62 + r_mm() * 30, dir: -1, type: i % 2 ? 2 : 4, amp: i % 2 ? 0 : 40 + r_mm() * 50 }));
  if (i % 2 === 0) FETARDS_MM.push(fetard(r_mm, { dx: dx + 100 + r_mm() * 30, type: i % 4 ? 4 : 2, amp: 60, vit: 20 }));
});
[150, 185, 6050, 6420, 6800, 6840, 7350, 7380].forEach((dx, i) => FETARDS_MM.push(fetard(r_mm, { dx, type: i % 2 ? 2 : 4, dir: i % 2 ? -1 : 1, amp: i < 2 ? 0 : 30 })));

// Passants des escaliers : u = hauteur sur la volée (0 en bas), ecart = position en travers (-0,5 à 0,5)
const GRIMPEURS_MM = [
  { u: 0.05, v: 0.035, ecart: -0.2 },
  { u: 0.3, v: 0.028, ecart: 0.18 },
  { u: 0.55, v: 0.032, ecart: -0.05 },
  { u: 0.8, v: 0.025, ecart: 0.2 },
  { u: 0.04, v: 0, ecart: 0.3 }, // assis là pour la soirée, verre à la main
  { u: 0.14, v: 0, ecart: -0.32 },
].map((o, i) => ({ ...o, p: fetard(r_mm, { type: i % 2 ? 2 : 4, amp: 1, vit: 0.01, cad: o.v ? 7 : 0, telephone: false, verre: o.v ? undefined : VERRES_MM[i % VERRES_MM.length] }) }));

// Voitures garées à la station : [sprite, écart au centre de la station]
const LOT_FOND_MM = [["suvGris", -40], ["berlineBlanche", 130], ["sportRouge", 290]];
const LOT_MILIEU_MM = [["berlineNoire", -310], ["suvBlanc", -165], ["sportJaune", -15], ["suv", 125], ["berlineChampagne", 270], ["suvBordeaux", 415]];
const LOT_AVANT_MM = [["rangeBlanc", -370], ["sportBleue", -215], ["berline", -65], ["gwagonNoir", 90], ["sportBlanche", 250], ["renault5", 390]];
const FETARDS_STATION_MM = [-360, -325, -250, -222, -120, -92, -60, 30, 62, 140, 200, 232, 262, 340, 372, 440].map((d, i) =>
  fetard(r_mm, { dx: POS_MM.mmStation + d, type: i % 3 === 0 ? 2 : 4, dir: i % 2 ? -1 : 1, saut: [3, 8, 13].includes(i) ? 3 : undefined }),
);

// Voitures garées le long des bars : [distance, sprite]
const GAREES_MM = [[520, "suv"], [1420, "berline"], [1980, "rangeNoir"], [2980, "sportRouge"], [3560, "berlineBlanche"], [5480, "suvGris"], [5660, "berline"]];

// Colline d'Achrafieh : deux lignes d'immeubles éclairés qui s'effacent devant le port
const COLLINES_MM = [
  { k: 0.35, haut: 208, amp: 62, f: 0.0052, ph: 1.2, couleurs: ["#2b3268", "#1a2044"], graine: 51, ech: [0.4, 0.6] },
  { k: 0.55, haut: 128, amp: 50, f: 0.0041, ph: 3.4, couleurs: ["#222a50", "#131830"], graine: 93, ech: [0.55, 0.75] },
];
const effacementPort = (lx, k) => Math.max(0, Math.min(1, (MM_PORT + 200 - (480 + (lx - 480) / k)) / 900));
const hauteurMM = (lx, p) => (p.haut + p.amp * (0.65 * Math.sin(lx * p.f + p.ph) + 0.35 * Math.sin(lx * p.f * 2.7 + p.ph * 2))) * effacementPort(lx, p.k);

COLLINES_MM.forEach((p) => {
  const r = mulberry32(p.graine),
    noms = ["mmImm1", "mmImm2", "mmImm3", "mmImm4"];
  p.bats = [];
  let lx = -LARGEUR;
  while (lx < MM_PORT * p.k + LARGEUR) {
    const nom = noms[Math.floor(r() * noms.length)],
      e = p.ech[0] + r() * (p.ech[1] - p.ech[0]),
      w = ASSETS[nom].w * e;
    if (effacementPort(lx + w / 2, p.k) > 0.6) p.bats.push([nom, lx + w / 2, e]);
    lx += w * (0.95 + r() * 0.5);
  }
});

// Tours récentes sur les hauteurs : [sprite, distance, échelle, hauteur du pied au-dessus du trottoir]
const TOURS_MM = [
  ["mmTourVerre", 420, 0.72, 90], ["mmEastVillage", 1080, 0.72, 95], ["mmGrue", 1420, 0.7, 90],
  ["mmTourBlanche", 2100, 0.7, 110], ["mmTourVerre", 2560, 0.8, 70], ["mmEastVillage", 3240, 0.62, 140],
  ["mmTourBlanche", 3900, 0.78, 80], ["mmGrue", 4350, 0.75, 70], ["mmTourVerre", 4720, 0.66, 120], ["mmEastVillage", 5120, 0.6, 90],
];

function dessinerCollineMM(o, p) {
  const base = SOL_Y - 48,
    a = cam * p.k - o - 60,
    b = a + LARGEUR + 120,
    g = ctx.createLinearGradient(0, base - p.haut - p.amp, 0, base);
  g.addColorStop(0, p.couleurs[0]);
  g.addColorStop(1, p.couleurs[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(o + a, base + 40);
  for (let lx = Math.floor(a / 24) * 24; lx <= b + 24; lx += 24) ctx.lineTo(o + lx, base - hauteurMM(lx, p));
  ctx.lineTo(o + b + 24, base + 40);
  ctx.fill();
  p.bats.forEach(([nom, lx, e]) => {
    const w = ASSETS[nom].w * e;
    if (lx + w / 2 < a || lx - w / 2 > b) return;
    const sol = base - Math.min(hauteurMM(lx - w / 2, p), hauteurMM(lx + w / 2, p));
    poser(nom, o + lx - w / 2, sol + 10, e);
  });
}

// Fondu du ciel d'un quartier voisin vers la nuit (sens = 1 : à gauche de la zone ; -1 : à droite), avec une lueur de couchant
// Rendu une seule fois dans une petite image étirée à l'écran : dégradé continu, sans bandes
const FONDUS_MM = {};

function imageFondu(sens, ciel) {
  const img = document.createElement("canvas");
  img.width = img.height = 256;
  const g = img.getContext("2d"),
    degrade = (x1, y1, arrets) => {
      const d = g.createLinearGradient(0, 0, x1, y1);
      arrets.forEach(([p, c]) => d.addColorStop(p, c));
      g.fillStyle = d;
      g.fillRect(0, 0, 256, 256);
    };
  degrade(0, 256, [[0, ciel[0]], [1, ciel[1]]]);
  degrade(0, 256, [[0.2, "rgba(255,130,80,0)"], [1, "rgba(255,130,80,0.6)"]]); // lueur orangée à l'horizon
  g.globalCompositeOperation = "destination-in"; // le voisin s'efface progressivement vers l'intérieur de la zone
  const bords = sens > 0 ? [0, 256] : [256, 0],
    m = g.createLinearGradient(bords[0], 0, bords[1], 0);
  [[0, 1], [0.25, 0.85], [0.5, 0.5], [0.75, 0.15], [1, 0]].forEach(([p, a]) => m.addColorStop(p, `rgba(0,0,0,${a})`));
  g.fillStyle = m;
  g.fillRect(0, 0, 256, 256);
  return img;
}

function fonduCiel(bord, sens, largeur, ciel) {
  const debut = sens > 0 ? bord : bord - largeur;
  if (debut > cam + LARGEUR || debut + largeur < cam) return;
  const cle = sens + ciel.join();
  FONDUS_MM[cle] = FONDUS_MM[cle] || imageFondu(sens, ciel);
  ctx.drawImage(FONDUS_MM[cle], debut, 0, largeur, SOL_Y);
}

function dessinerCielNuit(x0, L) {
  for (let i = 0; i < 90; i++) {
    const wx = cam + ((((hachage(i) * LARGEUR - cam * 0.04) % LARGEUR) + LARGEUR) % LARGEUR),
      nuit = Math.min(1, (wx - x0 - 300) / 700, (x0 + L - wx - 150) / 300);
    if (nuit <= 0) continue;
    const s = hachage(i + 200) < 0.12 ? 2.2 : 1.3;
    rect(wx, 48 + hachage(i + 100) * 230, s, s, `rgba(255,250,225,${(nuit * (0.55 + 0.45 * Math.sin(temps * (1 + hachage(i)) + i))).toFixed(2)})`);
  }
  const lune = cam + 890 - 0.03 * (cam - x0); // presque fixe à l'écran
  halo(lune, 96, 60, "190,200,255", 0.3);
  mains("#f4efd8", lune, 96, 17);
  mains("rgba(150,150,180,0.35)", lune - 5, 92, 4);
  mains("rgba(150,150,180,0.3)", lune + 6, 101, 3);
}

// Port de Beyrouth au plan 0.3 : mer, digue, quai, portiques, conteneurs et silo qui fume
function dessinerPort(x0) {
  const k = 0.3,
    horizon = SOL_Y - 222,
    quai = SOL_Y - 110,
    o = x0 * k;
  couche(k, () => {
    const a = Math.max(o + posZT(k, 4700), cam * k - 20),
      b = Math.min(o + posZT(k, MM_L) + LARGEUR, cam * k + LARGEUR + 20);
    if (b <= a) return;
    const g = ctx.createLinearGradient(0, horizon, 0, quai);
    g.addColorStop(0, "#39488a");
    g.addColorStop(1, "#0f1636");
    rect(a, horizon, b - a, SOL_Y - horizon, g);
    for (let i = Math.floor(a / 34); i * 34 < b; i++) {
      const y = horizon + 5 + hachage(i) * 100;
      rect(i * 34 + Math.sin(temps * 1.4 + i) * 5, y, 6 + hachage(i + 9) * 14, 1.2, `rgba(190,205,255,${(0.18 + 0.2 * Math.sin(temps * 2 + i * 3)).toFixed(2)})`);
    }
    rect(a, horizon + 16, b - a, 6, "#171a30"); // digue et ses feux
    for (let i = Math.ceil(a / 90); i * 90 < b; i++) mains(i % 3 ? "#ffd58a" : "#7dffb0", i * 90, horizon + 14, 1.6);
    rect(a, quai, b - a, SOL_Y - quai, "#221f30");
    rect(a, quai, b - a, 3, "#4a465c");

    const p = (nom, dx, e = 1, y = quai + 6) => poser(nom, o + posZT(k, dx) - (ASSETS[nom].w * e) / 2, y, e);
    [5900, 6880, 8000].forEach((dx) => p("mmPortique", dx, 0.85, quai - 2));
    [6450, 7000, 7750, 8300].forEach((dx) => p("mmConteneurs", dx, 0.6));
    const sx = o + posZT(k, 7340),
      e = 0.9,
      pied = quai + 26;
    dessinerFumeeSilo(sx + 14, pied - 236 * e, 0.85);
    p("mmSilo", 7340, e, pied);
    const braise = 0.5 + 0.25 * Math.sin(temps * 5) + 0.15 * Math.sin(temps * 13);
    [[24, 30], [44, 46], [8, 24]].forEach(([dx, dy], i) => {
      mains(`rgba(255,${110 + i * 40},40,${braise.toFixed(2)})`, sx + dx * e, pied - dy * e, 4 - i);
    });
    dessinerFumeeSilo(sx + 28, pied - 40 * e, 0.55);
  });
}

// Trottoir sombre, bordure claire sous les lampadaires
function dessinerTrottoirMM(x0, L) {
  const t = SOL_Y - 34,
    a = Math.max(x0, cam - 20),
    b = Math.min(x0 + L, cam + LARGEUR + 20);
  if (b <= a) return;
  rect(a, t, b - a, 34, "#514c5e");
  // le trottoir clair d'Achrafieh s'assombrit peu à peu
  const jour = ctx.createLinearGradient(x0, 0, x0 + 700, 0);
  jour.addColorStop(0, "rgba(211,205,189,1)");
  jour.addColorStop(1, "rgba(211,205,189,0)");
  if (a < x0 + 700) rect(a, t, Math.min(b, x0 + 700) - a, 34 - 9, jour);
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  for (let sx = Math.ceil(a / 38) * 38; sx < b; sx += 38) ctx.fillRect(sx, t, 1, 20);
  rect(a, t, b - a, 3, "#77718a");
  rect(a, SOL_Y - 14, b - a, 3, "#9a94a8");
  rect(a, SOL_Y - 9, b - a, 9, "#3d3a48");
}

function dessinerMarMikhael(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    monde = (k, q) => x0 * k + posZT(k, 0) + q + cam * (1 - k); // abscisse monde d'un point d'un plan de parallaxe
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : étoiles et lune
  dessinerCielNuit(x0, L);

  // Plan 2 : le port (0.3), puis la colline d'Achrafieh et ses tours récentes
  dessinerPort(x0);
  plan(x0, COLLINES_MM[0].k, (o) => dessinerCollineMM(o, COLLINES_MM[0]));
  plan(x0, COLLINES_MM[1].k, (o) => {
    dessinerCollineMM(o, COLLINES_MM[1]);
    TOURS_MM.forEach(([nom, dx, e, pied]) => poser(nom, o + posZT(0.55, dx) - (ASSETS[nom].w * e) / 2, t - pied, e));
  });
  // coucher de soleil en quittant Achrafieh, lever vers Gemmayzé : les lointains se fondent dans le ciel voisin
  fonduCiel(x0, 1, 1100, ZONES.find((z) => z.id === "achrafieh").ciel);
  fonduCiel(x0 + L, -1, 520, ZONES.find((z) => z.id === "gemmayze").ciel);

  // Plan 3 (0.8) : maisons mitoyennes, escaliers, station et Électricité du Liban derrière sa grille
  plan(x0, 0.8, (o) => {
    const base = o + posZT(0.8, 0);
    FACADES_MM.forEach((f) => poser(f.nom, base + f.q, t, f.e));
    const edl = FACADES_MM.find((f) => f.nom === "mmEDL");
    for (let q = edl.q - 40; q < edl.q + edl.w + 1100; q += 120) poser("mmGrille", base + q, t);
  });

  // lueurs des devantures et guirlandes d'un bar à l'autre
  BARS_MM.forEach((b, i) => {
    const x = monde(0.8, b.q);
    halo(x + b.w / 2, t - 36, 105, LUEURS_MM[b.nom], 0.22 + 0.04 * Math.sin(temps * 4 + i * 2));
    if (i % 3 !== 2) dessinerGuirlande(x + 6, x + b.w - 6, t - 112 - (i % 2) * 8);
  });

  // grimpeurs des escaliers peints
  FACADES_MM.filter((f) => f.nom === "mmDaraj").forEach((f) => dessinerGrimpeurs(monde(0.8, f.q), DARAJ_MM));

  // Plan 4 (1.0) : trottoir, lampadaires, câbles, voitures garées, fêtards
  dessinerTrottoirMM(x0, L);
  const pied = SOL_Y - 14;
  [260, 900, 1640, 2250, 2900, 3450, 4020, 5150, 5750, 6650, 7150, 7700].forEach((dx) => {
    poser("lampeVille", x0 + dx, pied, 0.9);
    halo(x0 + dx + 31, pied - 176, 44, "255,220,140", 0.55);
    halo(x0 + dx + 31, pied, 80, "255,190,90", 0.22);
  });
  GAREES_MM.forEach(([dx, nom]) => poser(nom, x0 + dx, SOL_Y - 18, 0.78));
  TABLES_MM.forEach((dx) => dessinerMangeDebout(x0 + dx));
  FETARDS_MM.forEach((p) => dessinerPassant(p, x0));

  const station = x0 + POS_MM.mmStation,
    garer = (lot, y, e) =>
      lot.forEach(([nom, d], i) => {
        const x = station + d - (ASSETS[nom].w * e) / 2;
        poser(nom, x, y, e);
        if (i % 3 === 0) halo(x + ASSETS[nom].w * e, y - 14, 34, "255,240,190", 0.6); // phares restés allumés
      });
  halo(station + 100, t - 110, 300, "255,240,190", 0.2); // éclairage de l'auvent
  garer(LOT_FOND_MM, t + 2, 0.7);
  garer(LOT_MILIEU_MM, SOL_Y - 24, 0.74);
  FETARDS_STATION_MM.forEach((p) => dessinerPassant(p, x0));
  garer(LOT_AVANT_MM, SOL_Y - 11, 0.8);

  // câbles des deux côtés de la station, pour que son enseigne reste lisible
  dessinerCables(x0, 40, 3900);
  dessinerCables(x0, 5150, 5900);
  ctx.restore();
}

DECORS.marmkhael = dessinerMarMikhael;
