// Sprites de Gemmayzé (2/2) : Collège du Sacré-Cœur, maison, immeuble et musée Sursock, ministère des Affaires étrangères,
// immeuble de Téta et immeuble Hochar.

// Collège du Sacré-Cœur : barres de béton à fenêtres en bandeaux, cage d'escalier à meurtrières, portail et enseigne
(() => {
  const w = 620,
    h = 300;
  const barre = (x, y, lw, etages, c) => {
    let s = `${murGM(x, y, lw, h - y, c)}<rect x="${x - 3}" y="${y - 6}" width="${lw + 6}" height="7" fill="#d8d6ce" stroke="#77756c"/>`;
    for (let f = 0; f < etages; f++) {
      const yy = y + 12 + f * 44;
      s += `<rect x="${x + 6}" y="${yy}" width="${lw - 12}" height="22" fill="#35424e"/><rect x="${x + 6}" y="${yy}" width="${lw - 12}" height="6" fill="#fff" opacity=".14"/>`;
      for (let xx = x + 6; xx < x + lw - 8; xx += 17) s += `<rect x="${xx}" y="${yy}" width="2.4" height="22" fill="#d8d6ce"/>`;
      s += `<rect x="${x}" y="${yy + 26}" width="${lw}" height="7" fill="#cfccc2"/>`;
    }
    return s;
  };
  let s = barre(130, 30, 180, 3, "#aeb0a8") + barre(360, 46, 260, 3, "#a4a69e") + barre(0, 104, 290, 3, "#c2c0b4") + barre(346, 112, 258, 3, "#bcbaae");
  s += `${murGM(286, 58, 64, h - 58, "#b0aea2")}<rect x="282" y="52" width="72" height="8" fill="#d8d6ce" stroke="#77756c"/>${[302, 318, 334].map((x) => [74, 114, 154, 194].map((y) => `<rect x="${x - 2}" y="${y}" width="4" height="24" fill="#35424e"/>`).join("")).join("")}
<rect x="0" y="236" width="${w}" height="64" fill="#d4c8ac"/><rect x="0" y="232" width="${w}" height="7" fill="#b8a888"/>${Array.from({ length: 30 }, (_, i) => `<line x1="${i * 21}" y1="240" x2="${i * 21}" y2="${h}" stroke="#a89878"/>`).join("")}
<rect x="262" y="218" width="112" height="82" fill="#e8dcc0" stroke="#8a7a58" stroke-width="3"/><path d="M278,${h} V254 q40,-30 80,0 V${h} Z" fill="#2a3440"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${286 + i * 11}" y1="250" x2="${286 + i * 11}" y2="${h}" stroke="#b8a860" stroke-width="2"/>`).join("")}
<rect x="232" y="178" width="172" height="40" fill="#fbfaf4" stroke="#1f3a7a" stroke-width="2"/><text x="318" y="194" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#1f3a7a">Collège du Sacré-Cœur</text><text x="318" y="212" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#1f3a7a">مدرسة القلب الأقدس</text>
<circle cx="318" cy="160" r="15" fill="#fbfaf4" stroke="#1f3a7a" stroke-width="2"/><path d="M318,171 q-12,-8 -8,-15 q4,-5 8,1 q4,-6 8,-1 q4,7 -8,15 Z" fill="#c8202c"/><path d="M318,148 v9 M314,151 h8" stroke="#1f3a7a" stroke-width="2"/>`;
  svg("gmSacreCoeur", w, h, s);
})();

// Maison Sursock : villa jaune, fenêtres en arc brisé à encadrements blancs et volets bordeaux, porche central et loggia ajourée
(() => {
  const w = 360,
    h = 330;
  const fenetre = (x, y, hh) =>
    `<rect x="${x - 9}" y="${y - 10}" width="46" height="${hh + 14}" fill="#f4efdc" stroke="#a89c70"/>${ogiveGM(x - 4, y - 5, 36, hh + 4, "#c8b8a4", "#f4efdc", 1)}${ogiveGM(x, y, 28, hh, "#6e2a26", "#4a1a18", 1.4)}${Array.from({ length: Math.floor((hh - 16) / 6) }, (_, i) => `<line x1="${x + 2}" y1="${y + 16 + i * 6}" x2="${x + 26}" y2="${y + 16 + i * 6}" stroke="#3a100e"/>`).join("")}<line x1="${x + 14}" y1="${y}" x2="${x + 14}" y2="${y + hh}" stroke="#3a100e" stroke-width="1.6"/>`;
  const balustres = (x, y, lw, hh) => `<rect x="${x}" y="${y}" width="${lw}" height="4" fill="#f8f4e4" stroke="#a89c70" stroke-width=".8"/>${Array.from({ length: Math.floor(lw / 9) }, (_, i) => `<path d="M${x + 3 + i * 9},${y + 4} q-3,${hh / 2} 0,${hh - 4} h4 q3,-${hh / 2} 0,-${hh - 4} Z" fill="#f8f4e4" stroke="#a89c70" stroke-width=".6"/>`).join("")}<rect x="${x}" y="${y + hh}" width="${lw}" height="4" fill="#f8f4e4" stroke="#a89c70" stroke-width=".8"/>`;
  let s = `${murGM(0, 26, w, h - 26, "#ecd47c")}<path d="M-2,28 L14,8 H346 L362,28 Z" fill="#a8503a" stroke="#6a2c1c"/><rect x="0" y="28" width="${w}" height="9" fill="#f4efdc" stroke="#a89c70"/>`;
  [62, 180].forEach((y) => [26, 78, 254, 306].forEach((x) => (s += fenetre(x, y, 88))));
  s += `<rect x="122" y="48" width="116" height="${h - 48}" fill="#e4c96c" stroke="#a89030"/>
<path d="M134,146 V92 L152,80 L162,84 L180,64 L198,84 L208,80 L226,92 V146 Z" fill="#8a7434" stroke="#f4efdc" stroke-width="3"/>${[150, 182].map((x) => ogiveGM(x, 96, 28, 50, "#5a3a20", "#d8b868", 2)).join("")}
<rect x="112" y="146" width="136" height="12" fill="#f4efdc" stroke="#a89c70"/>${balustres(124, 118, 112, 24)}
<path d="M132,${h - 22} V206 L154,192 L164,196 L180,174 L196,196 L206,192 L228,206 V${h - 22} Z" fill="#6a5424" stroke="#f4efdc" stroke-width="4"/>${[137, 166, 195].map((x, i) => ogiveGM(x, i === 1 ? 204 : 212, 28, i === 1 ? 104 : 96, "#7a4a24", "#e8c878", 2) + `<path d="M${x + 14},${i === 1 ? 214 : 222} V${h - 22} M${x + 2},250 H${x + 26}" stroke="#e8c878" stroke-width="1.2"/>`).join("")}
${balustres(124, 290, 112, 30)}
<rect x="0" y="${h - 14}" width="${w}" height="14" fill="#9a9690"/>`;
  for (let x = 6; x < w; x += 9) if (x < 116 || x > 244) s += `<line x1="${x}" y1="268" x2="${x}" y2="${h - 12}" stroke="#17171c" stroke-width="1.8"/><circle cx="${x}" cy="267" r="2" fill="#17171c"/>`;
  s += `<path d="M0,276 H116 M244,276 H360" stroke="#17171c" stroke-width="2"/>${feuillageGM(96, 296, 18, 40, VERTS_GM, 51)}${feuillageGM(268, 298, 18, 40, VERTS_GM, 52)}${feuillageGM(344, 290, 16, 30, FLEURS_GM, 53)}`;
  svg("gmSursockMaison", w, h, s);
})();

// Immeuble Sursock : socle de pierre sombre à longues loggias, haute tour à bandeaux rouge brique et balcons blancs en gradins
(() => {
  const w = 220,
    h = 500;
  let s = `<path d="M62,44 L96,28 H134 L148,14 H202 V360 H62 Z" fill="#a85a42"/><rect x="62" y="30" width="24" height="330" fill="#55585e"/><rect x="188" y="24" width="14" height="336" fill="#d8d0b8"/>`;
  for (let f = 0; f < 15; f++) {
    const y = 40 + f * 21;
    s += `<rect x="90" y="${y}" width="96" height="13" fill="#5a7a92"/><rect x="90" y="${y}" width="96" height="4" fill="#bfe0f0" opacity=".5"/>${[112, 134, 156].map((x) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 13}" stroke="#d8d0b8"/>`).join("")}<rect x="86" y="${y + 15}" width="104" height="3" fill="#efe8d0"/>`;
    s += `<rect x="${48 + (f % 3) * 5}" y="${y + 13}" width="${58 - (f % 3) * 5}" height="6" fill="#f4efdc" stroke="#8a8470" stroke-width=".8"/><rect x="${50 + (f % 3) * 5}" y="${y + 3}" width="${54 - (f % 3) * 5}" height="10" fill="#bfe0ea" opacity=".4"/>`;
  }
  s += `<rect x="134" y="6" width="50" height="12" fill="#e8d88a"/><rect x="6" y="354" width="208" height="${h - 354}" fill="#4c4e56"/><rect x="6" y="348" width="208" height="8" fill="#7a7c84"/>`;
  for (let f = 0; f < 4; f++) s += `<rect x="36" y="${368 + f * 30}" width="166" height="15" fill="#1c222c"/><rect x="36" y="${368 + f * 30}" width="166" height="4" fill="#9ac0d8" opacity=".35"/><rect x="32" y="${383 + f * 30}" width="174" height="4" fill="#8a8c94"/>${[10, 20].map((x) => `<rect x="${x}" y="${368 + f * 30}" width="5" height="15" fill="#2a2c34"/>`).join("")}`;
  s += feuillageGM(196, 356, 14, 30, VERTS_GM, 61);
  svg("gmSursockTour", w, h, s);
})();

// Musée Sursock : palais de pierre blanche, baies à vitraux colorés, balcons ajourés et grand escalier à double volée
(() => {
  const w = 640,
    h = 390,
    pierre = "#f0e6d0",
    trait = "#a8966e";
  // baie haute couronnée d'un vitrail en éventail
  const vitrail = (x, y, hh, r = 11) => {
    let s = `<path d="M${x - r - 3},${y + hh} V${y} q0,-${r * 1.5} ${r + 3},-${r * 1.8} q${r + 3},${r * 0.3} ${r + 3},${r * 1.8} V${y + hh} Z" fill="#d8c8a4" stroke="${trait}"/><rect x="${x - r + 1}" y="${y + r - 1}" width="${r * 2 - 2}" height="${hh - r - 1}" fill="#ffdc8c" stroke="#8a6a3a"/><line x1="${x}" y1="${y + r}" x2="${x}" y2="${y + hh - 2}" stroke="#8a6a3a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f7b500"/>`;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = a + Math.PI / 4;
      s += `<path d="M${x},${y} L${x + Math.cos(a) * r},${y + Math.sin(a) * r} A${r},${r} 0 0 1 ${x + Math.cos(b) * r},${y + Math.sin(b) * r} Z" fill="${i % 2 ? "#d8202c" : "#ffc420"}"/>`;
    }
    return s + `<circle cx="${x}" cy="${y}" r="${r * 0.35}" fill="#1f4ab0"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff6dc" stroke-width="2"/>`;
  };
  const ajour = (x, y, lw, hh = 16) =>
    `<rect x="${x}" y="${y}" width="${lw}" height="${hh}" fill="#d8c8a4"/>${Array.from({ length: Math.floor(lw / 11) }, (_, i) => `<circle cx="${x + 7 + i * 11}" cy="${y + hh / 2}" r="${hh * 0.27}" fill="#8a7a58" stroke="#fbf6e8" stroke-width="1.6"/>`).join("")}<rect x="${x - 2}" y="${y - 3}" width="${lw + 4}" height="4" fill="#fbf6e8" stroke="${trait}" stroke-width=".8"/><rect x="${x - 2}" y="${y + hh}" width="${lw + 4}" height="4" fill="#fbf6e8" stroke="${trait}" stroke-width=".8"/>`;
  let s = `<defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pierre}"/><stop offset="1" stop-color="#fff4cc"/></linearGradient></defs>
<rect x="20" y="62" width="600" height="${h - 62}" fill="url(#ms)" stroke="${trait}"/><rect x="180" y="28" width="280" height="${h - 28}" fill="url(#ms)" stroke="${trait}" stroke-width="2"/>`;
  [[20, 62, 160], [460, 62, 160], [180, 28, 280]].forEach(([x, y, lw]) => {
    s += ajour(x + 6, y - 16, lw - 12, 14);
    [x, x + lw - 10].forEach((px) => (s += `<rect x="${px}" y="${y - 22}" width="10" height="${h - y + 22}" fill="#e4d6b8" stroke="${trait}" stroke-width=".8"/><circle cx="${px + 5}" cy="${y - 27}" r="6" fill="#e4d6b8" stroke="${trait}"/>`));
  });
  [220, 268, 320, 372, 420].forEach((x, i) => {
    s += vitrail(x, 64, 66, i === 2 ? 15 : 11) + vitrail(x, 184, 90, i === 2 ? 17 : 12);
  });
  [64, 118, 522, 576].forEach((x) => (s += vitrail(x, 100, 56) + vitrail(x, 196, 70)));
  s += `<rect x="20" y="164" width="600" height="7" fill="#e4d6b8" stroke="${trait}"/>${ajour(254, 118, 132)}${corbeauxGM(262, 138, 116, 5)}${ajour(48, 146, 88)}${ajour(504, 146, 88)}
<rect x="318" y="84" width="2" height="34" fill="#888"/><rect x="320" y="84" width="24" height="16" fill="#fff" stroke="#999"/><rect x="320" y="84" width="24" height="4" fill="#d3202c"/><rect x="320" y="96" width="24" height="4" fill="#d3202c"/><path d="M332,88 l4,7 h-8 z" fill="#2e8b3e"/>
<rect x="196" y="296" width="248" height="${h - 296}" fill="#e8dab8" stroke="${trait}"/><path d="M292,${h} V332 q28,-26 56,0 V${h} Z" fill="#ffe8ac" stroke="${trait}" stroke-width="4"/>${[232, 392].map((x) => archeMM(x, 322, 28, 46, true, "#b8a478") + `<path d="M${x + 7},336 V366 M${x + 21},336 V366" stroke="#6a5a3a"/>`).join("")}
${ajour(198, 280, 244, 18)}`;
  // les deux volées courbes : marches, joue et rampe ajourée
  [1, -1].forEach((d) => {
    const x = (v) => 320 + d * v;
    s += `<path d="M${x(124)},296 Q${x(190)},306 ${x(292)},${h} H${x(176)} Q${x(150)},326 ${x(124)},322 Z" fill="#d8ccae" stroke="${trait}"/>`;
    for (let i = 0; i < 10; i++) {
      const u = i / 10;
      s += `<path d="M${x(124 + u * 52)},${300 + u * 88} L${x(132 + u * 160)},${300 + u * 88}" stroke="#fbf6e8" stroke-width="3"/>`;
    }
    s += `<path d="M${x(122)},272 Q${x(200)},284 ${x(296)},${h - 26}" stroke="#fbf6e8" stroke-width="5" fill="none"/>`;
    for (let i = 0; i <= 14; i++) {
      const u = i / 14,
        bx = (1 - u) ** 2 * 122 + 2 * (1 - u) * u * 200 + u * u * 296,
        by = (1 - u) ** 2 * 272 + 2 * (1 - u) * u * 284 + u * u * (h - 26);
      s += `<line x1="${x(bx)}" y1="${by}" x2="${x(bx)}" y2="${by + 22}" stroke="#fbf6e8" stroke-width="3"/>`;
    }
    s += `<circle cx="${x(298)}" cy="${h - 30}" r="9" fill="#fbf6e8" stroke="${trait}"/>`;
  });
  s += `${feuillageGM(186, 372, 20, 60, VERTS_GM, 71)}${feuillageGM(454, 372, 20, 60, VERTS_GM, 72)}${feuillageGM(30, 366, 30, 90, VERTS_GM, 73)}${feuillageGM(610, 366, 30, 90, VERTS_GM, 74)}`;
  svg("gmMusee", w, h, s);
})();

// Ministère des Affaires étrangères : haut mur de pierre, grands arbres, plaque dorée, portail et guérite rayée
(() => {
  const w = 720,
    h = 300,
    r = mulberry32(1943);
  let s = "";
  [[110, 90, 70], [210, 120, 56], [320, 70, 66], [470, 100, 74], [580, 80, 68], [660, 126, 56]].forEach(([x, y, rr], i) => {
    s += `<path d="M${x},160 q-6,-40 -2,-${160 - y} M${x},${y + 40} l-26,-30 M${x - 2},${y + 36} l28,-28" stroke="#6a5438" stroke-width="7" fill="none"/>${feuillageGM(x, y, rr, 130, VERTS_GM, 80 + i)}`;
  });
  s += `<rect x="96" y="146" width="${w - 96}" height="${h - 146}" fill="#a8906a"/>`;
  for (let y = 148; y < h - 8; y += 15) for (let x = 98 - ((y / 15) % 2) * 2 + ((y / 15) % 2) * 14; x < w - 14; x += 29) s += `<rect x="${x}" y="${y}" width="26" height="12" rx="2" fill="${["#b49c74", "#98805c", "#c0aa84"][Math.floor(r() * 3)]}"/>`;
  s += `<rect x="92" y="138" width="${w - 92}" height="10" fill="#c8b490" stroke="#7a6444"/>
<rect x="6" y="150" width="30" height="${h - 150}" fill="#b49c74" stroke="#7a6444"/><rect x="80" y="150" width="24" height="${h - 150}" fill="#b49c74" stroke="#7a6444"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${39 + i * 7}" y="186" width="3" height="${h - 186}" fill="#24262c"/>`).join("")}<rect x="36" y="196" width="44" height="3" fill="#24262c"/>
<rect x="300" y="172" width="220" height="66" fill="#17181c" stroke="#c9a227" stroke-width="3"/><text x="410" y="194" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#f0d060">الجمهورية اللبنانية</text><text x="410" y="213" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#f0d060">وزارة الخارجية والمغتربين</text><text x="410" y="230" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#f4f0e4">Ministère des Affaires étrangères</text>
<circle cx="140" cy="190" r="13" fill="#1f5ab0" stroke="#fff" stroke-width="2"/><path d="M147,190 h-13 l5,-5 m-5,5 l5,5" stroke="#fff" stroke-width="2.4" fill="none"/>
<path d="M226,204 L252,188 L278,204 Z" fill="#8a8c92" stroke="#3a3c42"/><rect x="230" y="204" width="44" height="${h - 204}" fill="#f4f2ea" stroke="#55555a"/>${Array.from({ length: 7 }, (_, i) => `<path d="M230,${218 + i * 13} l44,-20 v7 l-44,20 Z" fill="#c8242c"/>`).join("")}<rect x="240" y="220" width="24" height="${h - 220}" fill="#1c1c22"/>`;
  svg("gmMinistere", w, h, s);
})();

// Immeuble de Téta (rue des Trois Docteurs) : haut immeuble au crépi ocre fatigué, longs balcons à garde-corps verts en croisillons, volets verts,
// cage d'escalier à fenêtres étroites, climatiseurs, grandes toiles beiges à droite, porte sous auvent blanc, muret de pierre et fils électriques
// TETA_FENETRE : axe de sa baie (aile droite, entre les toiles) et sol du premier balcon dans le sprite ;
// Téta, son garde-corps et les toiles sont dessinés en direct (teta.js)
const TETA_FENETRE = { x: 334, y: 460, rambarde: 22 };
(() => {
  const w = 420,
    h = 560,
    sol = TETA_FENETRE.y, // sol du premier balcon
    pas = 90,
    hasard = mulberry32(3);
  // garde-corps en ferronnerie verte : lisses et croisillons en losanges
  const rambarde = (x, y, lw) => {
    let d = "";
    for (let i = 0; i + 8 <= lw; i += 8) d += `M${x + i},${y + 3} l8,${TETA_FENETRE.rambarde - 5} M${x + i + 8},${y + 3} l-8,${TETA_FENETRE.rambarde - 5} M${x + i},${y} v${TETA_FENETRE.rambarde} `;
    return `<path d="${d}" stroke="#3f7a62" stroke-width="1.2" fill="none"/><rect x="${x}" y="${y}" width="${lw}" height="2.6" fill="#3f7a62"/>`;
  };
  // dalle épaisse du balcon, coulures dessous
  const dalle = (x, y, lw) =>
    `<rect x="${x}" y="${y}" width="${lw}" height="22" fill="#c2aa82" stroke="#7a6444"/><rect x="${x}" y="${y}" width="${lw}" height="4" fill="#ddc9a2"/><rect x="${x + 3}" y="${y + 22}" width="${lw - 6}" height="8" fill="#000" opacity=".2"/>` +
    Array.from({ length: 6 }, () => `<rect x="${x + hasard() * (lw - 6)}" y="${y + 6}" width="${2 + hasard() * 4}" height="${6 + hasard() * 14}" fill="#6a5438" opacity=".25"/>`).join("");
  const clim = (x, y, e = 1) =>
    `<g transform="translate(${x},${y}) scale(${e})"><rect width="30" height="20" rx="2" fill="#e8e5dc" stroke="#6a665e"/><circle cx="11" cy="10" r="7.4" fill="#a8a49a" stroke="#5a564e"/><path d="M11,3 V17 M4,10 H18" stroke="#6a665e"/><path d="M21,5 h6 M21,9 h6 M21,13 h6" stroke="#8a867e"/></g>`;
  // porte-fenêtre à rideaux blancs entre ses volets à persiennes
  const porte = (x, y, lw, lh) =>
    fenGM(x, y, lw, lh, "#f2eee2", "#44505a") + `<path d="M${x + 2},${y + 2} H${x + lw / 2 - 2} Q${x + 8},${y + lh * 0.55} ${x + 4},${y + lh} H${x + 2} Z M${x + lw - 2},${y + 2} H${x + lw / 2 + 2} Q${x + lw - 8},${y + lh * 0.55} ${x + lw - 4},${y + lh} H${x + lw - 2} Z" fill="#f4f0e4" opacity=".85"/>` +
    voletMM(x - 12, y - 2, 10, lh + 2, "#3f6f4c") + voletMM(x + lw + 2, y - 2, 10, lh + 2, "#3f6f4c");

  let s = `${murGM(0, 26, w, h - 26, "#b29a74")}<rect x="0" y="18" width="396" height="10" fill="#e4d8c0" stroke="#7a6444"/>
<line x1="150" y1="18" x2="150" y2="0" stroke="#555" stroke-width="2"/><path d="M142,4 h16 M145,10 h10" stroke="#555"/><circle cx="330" cy="12" r="8" fill="#d8dadd" stroke="#666"/>`;
  for (let i = 0; i < 90; i++) s += `<rect x="${hasard() * 390}" y="${30 + hasard() * 440}" width="${6 + hasard() * 26}" height="${2 + hasard() * 9}" fill="${hasard() < 0.5 ? "#7a6240" : "#d0bc94"}" opacity=".2"/>`;

  // cage d'escalier : fenêtres hautes et étroites superposées
  s += `<rect x="200" y="6" width="62" height="${h - 6}" fill="#a68c66"/><rect x="200" y="6" width="62" height="8" fill="#d8c8a4"/><rect x="200" y="6" width="4" height="${h - 6}" fill="#000" opacity=".14"/>`;
  for (let y = 24; y <= 420; y += 45) [208, 224, 240].forEach((x) => (s += fenGM(x, y, 13, 34, "#cdbb96", "#3a4652")));

  // étages : du cinquième au premier, pour que chaque dalle ombre l'étage du dessous
  for (let k = 4; k >= 0; k--) {
    const y = sol - k * pas;
    // aile gauche
    [18, 84, 150].forEach((x) => (s += porte(x + 2, y - 68, 30, 68)));
    if (k === 2 || k === 4) s += clim(k === 2 ? 52 : 118, y - 90 + 24, 0.95);
    // aile droite ; au premier, la baie de Téta grande ouverte sur un intérieur clair
    if (k === 0) s += `<rect x="${TETA_FENETRE.x - 39}" y="${y - 70}" width="78" height="70" fill="#f8e6bc" stroke="#f2eee2" stroke-width="4"/><path d="M${TETA_FENETRE.x},${y - 68} V${y}" stroke="#e8d09c" stroke-width="2"/>`;
    else [282, 350].forEach((x) => (s += porte(x, y - 68, 30, 68)));
    if (k === 1 || k === 3) s += clim(314, y - 62);
    s += rambarde(6, y - TETA_FENETRE.rambarde, 190);
    if (k > 0) s += rambarde(266, y - TETA_FENETRE.rambarde, 138);
    s += dalle(4, y, 196) + dalle(262, y, 144);
    if (k === 1 || k === 3) s += feuillageGM(k === 1 ? 24 : 180, y - 24, 9, 18, VERTS_GM, 150 + k) + feuillageGM(280, y - 22, 11, 22, VERTS_GM, 160 + k);
  }

  // premier étage à droite : grille en fer sur les côtés et lambrequin des toiles (les toiles, mobiles, sont dessinées en direct)
  for (let x = 268; x <= 402; x += 7) if (x < 290 || x > 384) s += `<line x1="${x}" y1="${sol - 72}" x2="${x}" y2="${sol}" stroke="#2e2c2a" stroke-width="1.6"/>`;
  s += `<rect x="266" y="${sol - 74}" width="138" height="3" fill="#2e2c2a"/>
<path d="M264,${sol - 80} H400 L404,${sol - 70} ${Array.from({ length: 12 }, (_, i) => `q-6,9 -11.8,0`).join(" ")} Z" fill="#cfc3aa" stroke="#8a7c60"/>`;

  // rez-de-chaussée : mur sombre, fenêtres grillagées, gros climatiseur
  const bas = sol + 22;
  s += `<rect x="0" y="${bas}" width="200" height="${h - bas}" fill="#94795a"/><rect x="262" y="${bas}" width="158" height="${h - bas}" fill="#94795a"/><rect x="0" y="${bas}" width="420" height="9" fill="#000" opacity=".2"/>`;
  [20, 134].forEach((x) => (s += fenGM(x, bas + 22, 42, 40, "#3f6f4c", "#2a2622") + `<path d="M${x},${bas + 22} l42,40 M${x + 42},${bas + 22} l-42,40 M${x + 21},${bas + 22} v40" stroke="#1c1a18" stroke-width="1.4"/>`));
  s += clim(74, bas + 30, 1.5);
  // porte en fer sous son auvent blanc, marches et muret de pierre jaune surmonté d'une grille verte
  s += `<rect x="208" y="${bas + 4}" width="46" height="${h - bas - 4}" fill="#221c18" stroke="#cdbb96" stroke-width="3"/><path d="M231,${bas + 6} V${h}" stroke="#6a5c48" stroke-width="2"/>${[215, 223, 239, 247].map((x) => `<line x1="${x}" y1="${bas + 8}" x2="${x}" y2="${h - 6}" stroke="#4a4036"/>`).join("")}
<path d="M198,${bas - 6} H264 L268,${bas + 6} H194 Z" fill="#f0ece0" stroke="#8a8270"/><rect x="202" y="${h - 8}" width="58" height="8" fill="#d8c8a4" stroke="#8a7a58"/>
<rect x="268" y="${bas + 3}" width="44" height="15" fill="#1f3a7a" stroke="#fff"/><text x="290" y="${bas + 14}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">بيت تيتا</text>`;
  for (let j = 0; j < 3; j++) for (let x = 272 - (j % 2) * 10 + 10; x < 414; x += 26) s += `<rect x="${x}" y="${h - 36 + j * 12}" width="24" height="11" fill="${["#d8bc7c", "#c8a866", "#e2cc94"][(j + x) % 3]}" stroke="#9a7c48" stroke-width=".8"/>`;
  s += rambarde(272, h - 56, 136);

  // descente d'eau sur le flanc, fils électriques en travers de la façade et guirlande de câbles sous le premier balcon
  s += `<rect x="407" y="22" width="13" height="${h - 22}" fill="#000" opacity=".16"/><rect x="408" y="24" width="6" height="${h - 24}" fill="#dcd6c8" stroke="#77706a"/>`;
  s += [[30, 96, 150], [52, 140, 118], [180, 232, 300], [206, 262, 322], [330, 292, 250]].map(([y1, ym, y2]) => `<path d="M0,${y1} Q210,${ym + 30} 420,${y2}" stroke="#1c1a1c" stroke-width="1.1" fill="none" opacity=".75"/>`).join("");
  s += [0, 5, 10].map((d) => `<path d="M0,${bas + 6 + d} q60,${16 + d} 120,0 q50,${12 - d / 2} 92,-4" stroke="#8a929a" stroke-width="1" fill="none"/>`).join("");
  svg("gmBeitTeta", w, h, s);
})();

// Immeuble Hochar (rue Michel Bustros) : longs balcons de béton débordant de plantes, entrée ombragée
(() => {
  const w = 460,
    h = 400,
    beton = "#d8c8a6";
  const dalle = (y, x, lw, graine, n) =>
    `<rect x="${x}" y="${y}" width="${lw}" height="26" fill="${beton}" stroke="#8a7a58"/><rect x="${x}" y="${y + 20}" width="${lw}" height="6" fill="#000" opacity=".14"/><rect x="${x + 4}" y="${y - 7}" width="${lw - 8}" height="2" fill="#8a9096"/>` +
    Array.from({ length: Math.floor(lw / 40) }, (_, i) => `<line x1="${x + 10 + i * 40}" y1="${y - 7}" x2="${x + 10 + i * 40}" y2="${y}" stroke="#8a9096"/>`).join("") +
    Array.from({ length: n }, (_, i) => feuillageGM(x + 24 + ((lw - 48) * i) / Math.max(1, n - 1), y - 4 + (i % 3) * 5, 13 + (i % 2) * 5, 20, VERTS_GM, graine + i)).join("");
  let s = `<rect x="14" y="44" width="${w - 28}" height="${h - 44}" fill="#6a5a44"/><rect x="60" y="4" width="340" height="44" fill="#6a92b4"/><rect x="50" y="0" width="360" height="8" fill="${beton}"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${74 + i * 29}" y1="8" x2="${74 + i * 29}" y2="44" stroke="#d8e4ec" stroke-width="2"/>`).join("")}`;
  [62, 132, 202].forEach((y) => [44, 124, 204, 284, 364].forEach((x) => (s += fenGM(x, y - 12, 52, 44, "#8a7a5a", "#2c343c"))));
  s += dalle(44, 24, 412, 90, 5) + dalle(96, 6, 440, 100, 7) + dalle(166, 0, 456, 110, 6) + dalle(236, 14, 440, 120, 3);
  // premier étage
  s += `${[44, 124, 204, 284, 364].map((x) => fenGM(x, 218, 52, 64, "#8a7a5a", "#2c343c")).join("")}
<rect x="6" y="282" width="448" height="30" fill="${beton}" stroke="#8a7a58" stroke-width="1.6"/><rect x="6" y="305" width="448" height="7" fill="#000" opacity=".16"/>
${feuillageGM(40, 284, 20, 40, VERTS_GM, 131)}${feuillageGM(66, 296, 12, 18, FLEURS_GM, 132)}${feuillageGM(316, 278, 18, 34, VERTS_GM, 133)}${feuillageGM(420, 286, 22, 44, VERTS_GM, 134)}
<rect x="14" y="312" width="${w - 28}" height="${h - 312}" fill="#8a7458"/><rect x="196" y="320" width="70" height="${h - 320}" fill="#2a2420" stroke="#c8b490" stroke-width="4"/><path d="M231,322 V${h} M197,348 H265" stroke="#c8b490"/>
<rect x="272" y="328" width="96" height="16" fill="#f4efe0" stroke="#6a5030"/><text x="320" y="340" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#3a2a18">IMM. HOCHAR</text>
${[56, 114, 340, 398].map((x, i) => `<rect x="${x - 20}" y="${h - 22}" width="40" height="22" fill="#c4764a" stroke="#7a3c1c"/>${feuillageGM(x, h - 40, 20, 34, VERTS_GM, 140 + i)}`).join("")}`;
  svg("gmHochar", w, h, s);
})();
