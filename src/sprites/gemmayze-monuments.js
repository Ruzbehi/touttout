// Sprites de Gemmayzé (2/2) : Collège du Sacré-Cœur, maison, immeuble et musée Sursock, ministère des Affaires étrangères,
// immeuble Hochar et immeuble de Téta.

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

// Immeuble Hochar : enduit ocre brun, dalles de balcons filants, volets verts, climatiseurs, grande toile beige au premier et descente d'eau
(() => {
  const w = 270,
    h = 390;
  let s = `${murGM(0, 14, w, h - 14, "#b49468")}<rect x="0" y="8" width="${w}" height="8" fill="#c8ac80" stroke="#6a5030"/><line x1="40" y1="8" x2="40" y2="0" stroke="#555" stroke-width="2"/><circle cx="214" cy="6" r="6" fill="#c8ccd0" stroke="#555"/>`;
  for (let f = 0; f < 4; f++) {
    const y = 24 + f * 56;
    [22, 84, 160].forEach((x, i) => (s += fenGM(x + 12, y + 4, 26, 38, "#d8c8a4", "#2c3238") + voletMM(x, y + 4, 10, 38, "#3f6a50") + voletMM(x + 40, y + 4, 10, 38, "#3f6a50") + ((f + i) % 3 === 0 ? `<rect x="${x + 52}" y="${y + 14}" width="14" height="11" fill="#e4e4e0" stroke="#77777a"/><circle cx="${x + 59}" cy="${y + 19}" r="3.6" fill="#9a9aa0"/>` : "")));
    s += `<rect x="6" y="${y + 31}" width="228" height="2" fill="#4a7a68"/>${Array.from({ length: 33 }, (_, i) => `<line x1="${8 + i * 7}" y1="${y + 31}" x2="${8 + i * 7}" y2="${y + 44}" stroke="#4a7a68"/>`).join("")}<rect x="2" y="${y + 44}" width="238" height="10" fill="#c4a67a" stroke="#6a5030"/>`;
  }
  s += `<rect x="24" y="248" width="190" height="62" fill="#3a2c20"/>${fenGM(80, 256, 78, 54, "#6a4a30", "#241c18")}${ferMM(30, 288, 180)}
<path d="M20,246 H218 L222,256 H16 Z" fill="#cfc2a6" stroke="#8a7a58"/><path d="M28,256 q14,4 42,0 q-8,30 -14,66 l-30,4 Z" fill="#d4c8ac" stroke="#8a7a58"/><path d="M128,256 q40,6 82,0 q-4,34 6,64 l-76,6 q-2,-38 -12,-70 Z" fill="#dcd0b4" stroke="#8a7a58"/><path d="M148,262 q4,30 0,58 M180,262 q-2,32 6,56" stroke="#b0a284" stroke-width="2" fill="none"/>
<rect x="12" y="308" width="216" height="12" fill="#c4a67a" stroke="#6a5030"/>
<rect x="246" y="14" width="7" height="${h - 14}" fill="#d8d0c0" stroke="#77706a"/>
<rect x="96" y="336" width="60" height="${h - 336}" fill="#4a3020" stroke="#d8c8a4" stroke-width="4"/><line x1="126" y1="338" x2="126" y2="${h}" stroke="#d8c8a4"/><rect x="78" y="321" width="96" height="14" fill="#f4efe0" stroke="#6a5030"/><text x="126" y="332" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#3a2a18">IMM. HOCHAR</text>
${[20, 190].map((x) => fenGM(x, 344, 36, 32, "#3f6a50", "#241c18") + `<path d="M${x},344 l36,32 M${x + 36},344 l-36,32" stroke="#a8786a"/>`).join("")}`;
  svg("gmHochar", w, h, s);
})();

// Immeuble de Téta : longs balcons de béton débordant de plantes, entrée ombragée ; la fenêtre du premier étage est ouverte
// TETA_FENETRE : axe et appui (haut du garde-corps) de sa fenêtre dans le sprite
const TETA_FENETRE = { x: 170, y: 282 };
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
  // premier étage : la grande fenêtre de Téta, volets ouverts et rideaux
  s += `<rect x="${TETA_FENETRE.x - 52}" y="210" width="104" height="${TETA_FENETRE.y - 210}" fill="#fff0c8" stroke="#f4efe0" stroke-width="4"/><path d="M${TETA_FENETRE.x - 50},212 q22,24 4,${TETA_FENETRE.y - 212} h-4 Z" fill="#e88a6a"/><path d="M${TETA_FENETRE.x + 50},212 q-22,24 -4,${TETA_FENETRE.y - 212} h4 Z" fill="#e88a6a"/>${voletMM(TETA_FENETRE.x - 70, 210, 16, 72, "#4a7a5a")}${voletMM(TETA_FENETRE.x + 54, 210, 16, 72, "#4a7a5a")}
${[282, 366].map((x) => fenGM(x, 218, 56, 64, "#8a7a5a", "#2c343c")).join("")}
<rect x="6" y="${TETA_FENETRE.y}" width="448" height="30" fill="${beton}" stroke="#8a7a58" stroke-width="1.6"/><rect x="6" y="${TETA_FENETRE.y + 23}" width="448" height="7" fill="#000" opacity=".16"/>
${feuillageGM(40, 284, 20, 40, VERTS_GM, 131)}${feuillageGM(66, 296, 12, 18, FLEURS_GM, 132)}${feuillageGM(316, 278, 18, 34, VERTS_GM, 133)}${feuillageGM(420, 286, 22, 44, VERTS_GM, 134)}
<rect x="14" y="312" width="${w - 28}" height="${h - 312}" fill="#8a7458"/><rect x="196" y="320" width="70" height="${h - 320}" fill="#2a2420" stroke="#c8b490" stroke-width="4"/><path d="M231,322 V${h} M197,348 H265" stroke="#c8b490"/>
<rect x="272" y="330" width="44" height="16" fill="#1f3a7a" stroke="#fff"/><text x="294" y="342" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">بيت تيتا</text>
${[56, 114, 340, 398].map((x, i) => `<rect x="${x - 20}" y="${h - 22}" width="40" height="22" fill="#c4764a" stroke="#7a3c1c"/>${feuillageGM(x, h - 40, 20, 34, VERTS_GM, 140 + i)}`).join("")}`;
  svg("gmBeitTeta", w, h, s);
})();
