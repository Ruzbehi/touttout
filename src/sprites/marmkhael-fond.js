// Sprites de Mar Mikhaël (2/2), de nuit : immeubles d'Achrafieh sur la colline, tours récentes, Électricité du Liban, silo et port.

// Fenêtres allumées au hasard (déterministe) sur une grille
const fenetresNuit = (r, x0, y0, cols, rangs, dx, dy, w, h, taux = 0.34, eteinte = "#111834") => {
  let s = "";
  for (let j = 0; j < rangs; j++)
    for (let i = 0; i < cols; i++) {
      const c = r() < taux ? ["#ffd58a", "#ffc25e", "#fff0c0", "#bfe0ff"][Math.floor(r() * 4)] : eteinte;
      s += `<rect x="${x0 + i * dx}" y="${y0 + j * dy}" width="${w}" height="${h}" fill="${c}"/>`;
    }
  return s;
};

// Immeubles ordinaires de la colline : balcons et fenêtres éparses
[
  ["mmImm1", 120, 7, "#39395e"],
  ["mmImm2", 150, 5, "#4a3c5c"],
  ["mmImm3", 100, 9, "#32425e"],
  ["mmImm4", 170, 6, "#453f58"],
].forEach(([nom, w, etages, mur], k) => {
  const r = mulberry32(300 + k),
    h = 22 + etages * 24,
    cols = Math.floor((w - 12) / 22);
  let s = `<rect x="${w * 0.2}" y="6" width="18" height="12" fill="#2a2c48"/><rect x="0" y="16" width="${w}" height="${h - 16}" fill="${mur}"/>`;
  s += fenetresNuit(r, 10, 24, cols, etages, (w - 12) / cols, 24, 13, 13);
  for (let f = 0; f < etages; f++) s += `<rect x="0" y="${39 + f * 24}" width="${w}" height="3" fill="#8886a8" opacity=".55"/>`;
  svg(nom, w, h, s);
});

// Tour récente à façade cuivrée, mur végétal, grande boîte rouge et volumes en porte-à-faux (East Village)
(() => {
  const r = mulberry32(61);
  let s = `<rect x="64" y="14" width="112" height="366" fill="#8a4a2e"/><rect x="154" y="0" width="34" height="34" fill="#22242e"/><rect x="64" y="10" width="112" height="7" fill="#22242e"/>
<rect x="12" y="96" width="112" height="284" fill="#173a26"/>`;
  for (let i = 0; i < 420; i++) s += `<circle cx="${14 + r() * 92}" cy="${100 + r() * 276}" r="${2 + r() * 4}" fill="${["#1f5a34", "#2b7040", "#14432a", "#3a8a4a"][Math.floor(r() * 4)]}"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${30 + (i % 3) * 26}" y="${112 + i * 29}" width="12" height="10" fill="${r() < 0.5 ? "#ffd58a" : "#0e2418"}"/>`;
  s += fenetresNuit(r, 110, 104, 3, 9, 22, 30, 17, 20, 0.45);
  s += `<rect x="50" y="46" width="112" height="40" fill="#b02a32"/><rect x="58" y="56" width="92" height="18" fill="#ffc890"/>${[80, 104, 128].map((x) => `<rect x="${x}" y="56" width="3" height="18" fill="#7a1a22"/>`).join("")}
${[[150, 108, 46], [142, 178, 56], [150, 250, 40]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="48" height="${h}" fill="#9a5634" stroke="#4a2414"/><rect x="${x + 8}" y="${y + 8}" width="32" height="${h - 16}" fill="#2a1c28"/><rect x="${x + 12}" y="${y + h - 22}" width="24" height="10" fill="#ffd58a" opacity=".8"/>`).join("")}
${[44, 70, 130, 146].map((x) => `<rect x="${x}" y="20" width="6" height="22" fill="#5a2c1a"/>`).join("")}
<line x1="64" y1="92" x2="124" y2="92" stroke="#bfe0ff" stroke-width="2"/>`;
  svg("mmEastVillage", 200, 380, s);
})();

// Tour de verre sombre, étages éclairés par bandes et balise rouge au sommet
(() => {
  const r = mulberry32(17);
  let s = `<line x1="60" y1="2" x2="60" y2="28" stroke="#aab" stroke-width="2"/><circle cx="60" cy="4" r="3.4" fill="#ff4a4a"/><path d="M10,40 L60,22 L112,40 V400 H10 Z" fill="#1b2a52"/><path d="M60,22 L112,40 V400 H60 Z" fill="#16223f"/>`;
  s += fenetresNuit(r, 16, 46, 7, 22, 13.4, 16, 11, 9, 0.3, "#26376a");
  s += `<path d="M20,52 L44,380" stroke="#8ab4ff" stroke-opacity=".18" stroke-width="9"/>`;
  svg("mmTourVerre", 120, 400, s);
})();

// Tour résidentielle claire à terrasses décalées, plantes et garde-corps de verre
(() => {
  const r = mulberry32(29);
  let s = "";
  for (let f = 0; f < 12; f++) {
    const x = 8 + (f % 3) * 9,
      y = 20 + f * 30;
    s += `<rect x="${x}" y="${y}" width="112" height="27" fill="#6a6c8c"/><rect x="${x + 6}" y="${y + 5}" width="86" height="18" fill="#141c3a"/>${fenetresNuit(r, x + 8, y + 7, 4, 1, 21, 1, 17, 14, 0.4)}<rect x="${x - 6}" y="${y + 25}" width="126" height="4" fill="#c8cade"/><rect x="${x - 6}" y="${y + 17}" width="126" height="8" fill="#9ad0ff" opacity=".18"/><circle cx="${x + 104}" cy="${y + 22}" r="5" fill="#24503a"/>`;
  }
  svg("mmTourBlanche", 150, 380, s);
})();

// Grue de chantier, feu rouge en bout de flèche
svg(
  "mmGrue",
  170,
  420,
  `
<g stroke="#b8862a" stroke-width="2" fill="none"><path d="M44,420 V30 M60,420 V30"/>${Array.from({ length: 19 }, (_, i) => `<path d="M44,${420 - i * 20} L60,${400 - i * 20} M44,${400 - i * 20} H60"/>`).join("")}
<path d="M4,52 H168 M4,40 H168 M52,8 L4,40 M52,8 L150,40"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${6 + i * 10},52 l5,-12 l5,12"/>`).join("")}
<path d="M132,52 V120" stroke="#889" stroke-width="1"/></g>
<rect x="6" y="52" width="28" height="18" fill="#55586a"/><rect x="60" y="54" width="16" height="16" fill="#ffd58a"/><circle cx="166" cy="38" r="3.6" fill="#ff4a4a"/><circle cx="52" cy="8" r="3.6" fill="#ff4a4a"/>`,
);

// Siège d'Électricité du Liban : barre à brise-soleil en damier, pignon aveugle, tour vitrée à droite, lettres dorées et drapeaux
(() => {
  const r = mulberry32(1964),
    drapeauLiban = (x, y) =>
      `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 46}" stroke="#ccc" stroke-width="1.6"/><rect x="${x}" y="${y}" width="22" height="14" fill="#fff"/><rect x="${x}" y="${y}" width="22" height="3.6" fill="#d3202c"/><rect x="${x}" y="${y + 10.4}" width="22" height="3.6" fill="#d3202c"/><path d="M${x + 11},${y + 4} l4,6 h-8 z" fill="#2e8b3e"/>`;
  let s = `<defs><linearGradient id="ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77728a"/><stop offset="1" stop-color="#a89478"/></linearGradient></defs>
<path d="M14,34 L82,22 V420 H14 Z" fill="#8a7e74"/><path d="M14,34 L82,22 V34 L14,46 Z" fill="#b8ac9c"/>`;
  for (let j = 0; j < 13; j++) s += `<rect x="${44 - j * 0.6}" y="${62 + j * 23}" width="6" height="9" fill="${r() < 0.12 ? "#ffd58a" : "#232038"}"/>`;
  s += `<rect x="82" y="22" width="270" height="398" fill="url(#ed)"/>
<rect x="82" y="14" width="270" height="34" fill="#b9ad9a"/><text x="217" y="40" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#ffd24a" stroke="#ffd24a" stroke-width="5" stroke-opacity=".25">كهرباء لبنان</text><text x="217" y="40" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#ffe58a">كهرباء لبنان</text>`;
  for (let j = 0; j < 12; j++)
    for (let i = 0; i < 12; i++) {
      const x = 87 + i * 22,
        y = 54 + j * 22,
        allumee = r() < 0.1;
      s += `<rect x="${x}" y="${y}" width="18" height="18" fill="${allumee ? "#ffd58a" : "#1c1b30"}"/><rect x="${x}" y="${y}" width="18" height="5" fill="#000" opacity=".3"/><rect x="${x}" y="${y}" width="3" height="18" fill="#000" opacity=".25"/><line x1="${x + 9}" y1="${y + 5}" x2="${x + 9}" y2="${y + 18}" stroke="#5a5468"/>`;
      if (r() < 0.14) s += `<rect x="${x + 5}" y="${y + 12}" width="10" height="7" fill="#c8c8cc" stroke="#55555c"/>`;
    }
  [322, 352].forEach((y) => {
    s += `<rect x="82" y="${y - 3}" width="270" height="4" fill="#d8ccb8"/>`;
    for (let i = 0; i < 20; i++) s += `<rect x="${85 + i * 13.3}" y="${y + 3}" width="11" height="21" fill="${r() < 0.18 ? "#ffc25e" : "#262440"}"/>`;
  });
  s += `<rect x="82" y="378" width="270" height="8" fill="#d8ccb8"/><rect x="92" y="386" width="250" height="34" fill="#141222"/>${[110, 162, 214, 266, 318].map((x) => `<rect x="${x}" y="386" width="13" height="34" fill="#8a7e74"/>`).join("")}
<rect x="352" y="6" width="100" height="414" fill="#968a7e"/><rect x="352" y="2" width="100" height="10" fill="#c4b8a6"/>`;
  for (let j = 0; j < 17; j++) {
    const y = 18 + j * 23.4;
    s += `<rect x="362" y="${y}" width="84" height="17" fill="#202a4a"/><rect x="362" y="${y + 17}" width="84" height="4" fill="#c4b8a6"/>`;
    [362, 383, 404, 425].forEach((x) => (s += `<rect x="${x + 1}" y="${y + 1}" width="18" height="15" fill="#ffd58a" opacity="${r() < 0.12 ? 0.95 : 0}"/><line x1="${x + 20}" y1="${y}" x2="${x + 20}" y2="${y + 17}" stroke="#968a7e"/>`));
  }
  s += `<path d="M340,22 V0 M334,6 h12 M370,6 V0" stroke="#d0d0d8" stroke-width="1.6"/>${drapeauLiban(168, 330)}${drapeauLiban(206, 330)}${drapeauLiban(244, 330)}`;
  svg("mmEDL", 456, 420, s);
})();

// Grille dorée devant l'Électricité du Liban, sur son muret
svg(
  "mmGrille",
  120,
  66,
  `
${Array.from({ length: 17 }, (_, i) => `<rect x="${2 + i * 7}" y="2" width="3" height="48" fill="#a88a3c"/>`).join("")}
<rect x="0" y="10" width="120" height="3" fill="#8a6e2a"/><rect x="0" y="40" width="120" height="3" fill="#8a6e2a"/><rect x="0" y="48" width="120" height="18" fill="#77737e"/><rect x="0" y="48" width="120" height="4" fill="#a8a4ae"/>`,
);

// Silo à blé éventré du port : à gauche les cylindres debout, à droite les cellules arrachées, gravats au pied
(() => {
  const r = mulberry32(2020);
  let s = `<defs><linearGradient id="sl" x1="0" x2="1"><stop offset="0" stop-color="#8d8aa0"/><stop offset=".35" stop-color="#e4ddd2"/><stop offset="1" stop-color="#6c6880"/></linearGradient></defs>`;
  [[20, 34], [46, 28], [72, 32], [98, 26]].forEach(([x, y]) => (s += `<rect x="${x}" y="${y}" width="29" height="${270 - y}" rx="7" fill="url(#sl)"/>`));
  s += `<path d="M18,36 l12,-9 l10,6 l14,-11 l12,8 l16,-8 l12,10 l18,-7 l14,12 l-4,9 H18 Z" fill="#5a5468"/>
<path d="M124,34 L152,46 L146,78 L162,96 L140,128 L154,150 L134,182 L150,206 L130,232 L146,270 H118 V34 Z" fill="#4a4050"/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M${122 + r() * 14},${54 + i * 13} l${8 + r() * 14},${r() * 6} l${-4},${7} l${-10 - r() * 6},${-2} Z" fill="${i % 3 ? "#15121e" : "#a49a94"}"/>`;
  s += `<path d="M58,40 l6,70 l-5,40 M94,36 l-4,120" stroke="#3a3446" stroke-width="1.6" fill="none"/><path d="M0,290 L22,262 L44,270 L74,252 L100,266 L126,240 L150,262 L174,256 L200,290 Z" fill="#2c2634"/>`;
  for (let i = 0; i < 60; i++) s += `<rect x="${14 + r() * 172}" y="${262 + r() * 24}" width="${3 + r() * 10}" height="${2 + r() * 5}" fill="${["#5a5060", "#7a6e70", "#433a48"][i % 3]}" transform="rotate(${r() * 50 - 25} ${14 + i * 2.8} ${272})"/>`;
  svg("mmSilo", 200, 290, s);
})();

// Portique du port (silhouette)
svg(
  "mmPortique",
  130,
  170,
  `
<g stroke="#8a92b8" stroke-width="2" fill="none"><path d="M34,170 L46,20 H74 L86,170 M46,20 L80,90 M74,20 L40,90 M40,90 H80 M36,140 L83,95 M84,140 L40,95 M36,140 H84"/><path d="M4,58 H74 M4,48 H74 M4,58 L60,20 M10,48 l8,10 l8,-10 l8,10 l8,-10 l8,10" /></g>
<rect x="46" y="12" width="28" height="12" fill="#3a3f66"/><circle cx="60" cy="8" r="3" fill="#ff4a4a"/><circle cx="6" cy="53" r="2.4" fill="#ffd58a"/>`,
);

// Conteneurs empilés sur le quai
(() => {
  const r = mulberry32(8),
    couleurs = ["#7a2e2e", "#2a4a7a", "#8a6a22", "#2c5a4a", "#6a6e82"];
  let s = "";
  [[0, 3], [44, 2], [88, 3], [132, 1], [176, 2]].forEach(([x, n]) => {
    for (let j = 0; j < n; j++) {
      const y = 60 - (j + 1) * 18;
      s += `<rect x="${x}" y="${y}" width="42" height="17" fill="${couleurs[Math.floor(r() * couleurs.length)]}"/>`;
      for (let k = 1; k < 7; k++) s += `<line x1="${x + k * 6}" y1="${y + 2}" x2="${x + k * 6}" y2="${y + 15}" stroke="#000" stroke-opacity=".3"/>`;
    }
  });
  svg("mmConteneurs", 220, 60, s);
})();
