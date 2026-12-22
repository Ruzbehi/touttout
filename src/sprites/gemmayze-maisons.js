// Sprites de Gemmayzé (1/2), de jour : restaurants, maisons traditionnelles et escaliers (daraj) colorés.
// Les fenêtres, volets et garde-corps (archeMM, voletMM, ferMM, neonMM) viennent des sprites de Mar Mikhaël.

// Mur enduit avec ombre légère à droite et assise sombre
const murGM = (x, y, w, h, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w - 8}" y="${y}" width="8" height="${h}" fill="#000" opacity=".12"/><rect x="${x}" y="${y}" width="5" height="${h}" fill="#fff" opacity=".18"/>`;

// Fenêtre rectangulaire à meneaux
const fenGM = (x, y, w, h, cadre = "#f4ecd8", vitre = "#3a4a5c") =>
  `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" fill="${cadre}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${vitre}"/><path d="M${x + w / 2},${y} V${y + h} M${x},${y + h * 0.3} H${x + w}" stroke="${cadre}" stroke-width="1.6"/><path d="M${x + 2},${y + h - 3} L${x + w * 0.4},${y + 3}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`;

// Arc brisé (maisons de Beyrouth) : (x, y) = coin haut gauche
const ogiveGM = (x, y, w, h, fill, cadre = "#f4ecd8", ep = 3) =>
  `<path d="M${x},${y + h} V${y + w * 0.6} Q${x},${y + w * 0.18} ${x + w / 2},${y} Q${x + w},${y + w * 0.18} ${x + w},${y + w * 0.6} V${y + h} Z" fill="${fill}" stroke="${cadre}" stroke-width="${ep}"/>`;

// Corbeaux de pierre sous un balcon
const corbeauxGM = (x, y, w, n, c = "#f1e3c4") =>
  Array.from({ length: n }, (_, i) => `<path d="M${x + (i * (w - 9)) / (n - 1)},${y} h9 v3 q-8,2 -9,14 Z" fill="${c}" stroke="#8a7658" stroke-width=".8"/>`).join("");

// Devanture de restaurant : salle chaude, bouteilles, porte et auvent avec le nom
const devantureGM = (w, y, h, nom, auvent, texte = "#fff", police = "Georgia, serif") => {
  let s = `<rect x="8" y="${y + 28}" width="${w - 16}" height="${h - 28}" fill="#2c1e18"/><rect x="14" y="${y + 34}" width="${w - 28}" height="${h - 40}" fill="#f3c47a"/>`;
  for (let x = 20; x < w - 22; x += 9) s += `<rect x="${x}" y="${y + 44 - ((x * 3) % 5)}" width="5" height="${11 + ((x * 3) % 5)}" rx="1" fill="${["#2e6a46", "#7a2432", "#b87a1c"][x % 3]}"/>`;
  s += `<rect x="14" y="${y + 56}" width="${w - 28}" height="2.4" fill="#7a4a26"/>`;
  for (let x = 14; x <= w - 14; x += (w - 28) / 4) s += `<rect x="${x - 2}" y="${y + 34}" width="4" height="${h - 34}" fill="#3a2820"/>`;
  s += `<path d="M2,${y + 8} H${w - 2} L${w + 0},${y + 32} H0 Z" fill="${auvent}" stroke="#000" stroke-opacity=".35"/>`;
  for (let x = 0; x < w - 6; x += 12) s += `<path d="M${x},${y + 32} q6,7 12,0 Z" fill="${auvent}"/>`;
  s += `<text x="${w / 2}" y="${y + 27}" text-anchor="middle" font-family="${police}" font-weight="bold" font-size="17" fill="${texte}">${nom}</text>`;
  return s;
};

// Lierre, bougainvillier ou feuillage en grappe
const feuillageGM = (x, y, r, n, couleurs, graine) => {
  const a = mulberry32(graine);
  let s = "";
  for (let i = 0; i < n; i++) s += `<circle cx="${x + (a() - 0.5) * r * 2}" cy="${y + (a() - 0.5) * r * 2}" r="${3 + a() * 4}" fill="${couleurs[Math.floor(a() * couleurs.length)]}"/>`;
  return s;
};
const VERTS_GM = ["#2f6b34", "#418a3e", "#57a04a"],
  FLEURS_GM = ["#c2307a", "#dc4f96", "#3f7f3a"];

// Mayrig : grand immeuble rose à trois rangs de balcons en fer sur corbeaux, terrasse sous auvent brun
(() => {
  const w = 280,
    h = 390;
  let s = `${murGM(0, 14, w, h - 14, "#eeb6a2")}<rect x="0" y="8" width="${w}" height="10" fill="#f6dcc8" stroke="#a8705c"/>`;
  for (let f = 0; f < 3; f++) {
    const y = 34 + f * 84;
    [16, 58].forEach((x) => (s += fenGM(x + 4, y, 26, 60, f === 2 ? "#a84a34" : "#2c5a8a", "#31404e")));
    for (let i = 0; i < 4; i++) s += fenGM(104 + i * 34, y + 6, 28, 54, "#5a6a7a");
    s += fenGM(246, y, 24, 60, "#2c5a8a");
    s += `${corbeauxGM(14, y + 68, w - 28, 8)}${ferMM(8, y + 47, w - 16)}`;
  }
  s += `<rect x="4" y="280" width="${w - 8}" height="110" fill="#b39678"/>`;
  for (let y = 284; y < 310; y += 9) for (let x = 6 + ((y / 9) % 2) * 9; x < w - 20; x += 20) s += `<rect x="${x}" y="${y}" width="17" height="7" fill="#c8ac8c"/>`;
  s += devantureGM(w, 292, 98, "mayrig", "#6e4a30", "#ffd98a", "Georgia, serif");
  s += `<text x="${w / 2}" y="290" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="9" fill="#3a2418">cuisine arménienne</text>`;
  svg("gmMayrig", w, h, s);
})();

// Petit restaurant jaune à un étage : Le Chef
svg(
  "gmChef",
  196,
  250,
  `${murGM(0, 26, 196, 224, "#e8c268")}<path d="M0,28 L30,4 H166 L196,28 Z" fill="#b2503a" stroke="#6e2c1e"/>
${[24, 82, 140].map((x) => `${archeMM(x + 4, 46, 26, 78, false, "#f4ecd8")}${voletMM(x - 8, 60, 10, 64, "#3c6a52")}${voletMM(x + 32, 60, 10, 64, "#3c6a52")}`).join("")}${ferMM(10, 108, 176)}
<rect x="0" y="142" width="196" height="108" fill="#d8ac54"/>${devantureGM(196, 150, 100, "LE CHEF", "#f4f0e2", "#a8241c", "Arial Black, Arial")}`,
);

// Maison blanche aux triples arcades ajourées, volets gris, néon rouge « LOST »
(() => {
  const w = 250,
    h = 336;
  const dentelle = (x, y) => ogiveGM(x, y, 30, 58, "#4a6a8c", "#8a6a4a", 2.4) + `<path d="M${x + 3},${y + 18} L${x + 15},${y + 4} L${x + 27},${y + 18} M${x + 3},${y + 18} H${x + 27} M${x + 9},${y + 18} L${x + 15},${y + 10} L${x + 21},${y + 18}" stroke="#f4f0e6" stroke-width="1.4" fill="none"/>`;
  let s = `${murGM(0, 12, w, h - 12, "#efebe0")}<rect x="0" y="6" width="${w}" height="9" fill="#d8d2c2" stroke="#8a8474"/>`;
  [30, 128].forEach((y, f) => {
    [0, 1, 2].forEach((i) => (s += dentelle(76 + i * 34, y)));
    [14, 46, 186, 218].forEach((x) => (s += fenGM(x, y + 14, 18, 42, "#f4f0e6") + voletMM(x - 7, y + 14, 6, 42, "#8a8884") + voletMM(x + 19, y + 14, 6, 42, "#8a8884")));
    s += `<rect x="66" y="${y + 62}" width="118" height="7" fill="#e4ded0" stroke="#8a8474"/>${corbeauxGM(72, y + 69, 106, 4, "#c9b28a")}<rect x="68" y="${y + 40}" width="114" height="2" fill="#c8c8c4"/>${Array.from({ length: 16 }, (_, i) => `<line x1="${70 + i * 7.3}" y1="${y + 40}" x2="${70 + i * 7.3}" y2="${y + 62}" stroke="#d8d8d4" stroke-width="1.6"/>`).join("")}`;
    if (f) s += feuillageGM(170, y + 52, 12, 18, VERTS_GM, 5);
  });
  s += `<path d="M8,222 H${w - 8} V240 H8 Z" fill="#4f7a58"/>
<rect x="84" y="244" width="62" height="92" fill="#241a18"/><path d="M92,336 V268 q23,-22 46,0 V336 Z" fill="#3a2a22"/>${[64, 146].map((x) => `<rect x="${x}" y="246" width="20" height="90" fill="#9ab89a" stroke="#4a6a4a"/><rect x="${x + 4}" y="252" width="12" height="40" fill="#3a4a4a"/>`).join("")}
${[12, 190].map((x) => `<path d="M${x},336 V262 q24,-24 48,0 V336 Z" fill="#3a5a6a" stroke="#6a9a9a" stroke-width="4"/><path d="M${x + 24},250 V336 M${x},292 H${x + 48}" stroke="#6a9a9a" stroke-width="2"/>`).join("")}
${neonMM("LOST", 115, 263, 17, "#ff3048")}`;
  svg("gmLost", w, h, s);
})();

// Grande maison ocre : loggia à arcades au dernier étage, volets verts à frontons, balcons de pierre, Em Nazih au rez-de-chaussée
(() => {
  const w = 250,
    h = 376;
  let s = `${murGM(0, 16, w, h - 16, "#d99c66")}<rect x="0" y="10" width="${w}" height="8" fill="#e8d4b0" stroke="#8a6a48"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${10 + i * 29}" cy="8" r="4" fill="#d8c29c"/>`).join("")}
<rect x="10" y="22" width="230" height="62" fill="#f0e4cc"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${18 + i * 44},84 V48 a18,18 0 0 1 36,0 V84 Z" fill="#8a7a6a"/><rect x="${11 + i * 44}" y="48" width="5" height="36" fill="#fbf6e8"/>`).join("")}<rect x="232" y="48" width="5" height="36" fill="#fbf6e8"/>
<rect x="8" y="66" width="234" height="3" fill="#fbf6e8"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${12 + i * 7.7}" y="69" width="3.4" height="14" fill="#fbf6e8"/>`).join("")}<rect x="6" y="83" width="238" height="6" fill="#e8d4b0" stroke="#8a6a48"/>`;
  [106, 196].forEach((y) => {
    [20, 196].forEach((x) => (s += fenGM(x + 4, y, 26, 50) + voletMM(x - 9, y - 1, 11, 52, "#3f7a52") + voletMM(x + 32, y - 1, 11, 52, "#3f7a52") + `<path d="M${x - 2},${y - 5} l19,-11 l19,11 Z" fill="#c98a54" stroke="#7a5030"/>`));
    [70, 98, 126, 154].forEach((x) => (s += fenGM(x + 2, y + 2, 24, 54)));
    s += `<rect x="58" y="${y + 58}" width="134" height="11" fill="#c8a47c" stroke="#7a5a3c"/>${corbeauxGM(66, y + 69, 118, 4, "#a88460")}${ferMM(64, y + 38, 122)}`;
  });
  for (let y = 284; y < h; y += 13) for (let x = ((y / 13) % 2) * 12; x < w; x += 25) s += `<rect x="${x}" y="${y}" width="23" height="11" fill="#b9885c"/>`;
  s += `${[16, 98, 180].map((x, i) => `<path d="M${x},${h} V322 q27,-30 54,0 V${h} Z" fill="${i === 1 ? "#f0c27a" : "#2a1c18"}" stroke="#e0c49c" stroke-width="5"/><path d="M${x + 27},310 V${h} M${x},340 H${x + 54}" stroke="#5a3a28" stroke-width="2"/>`).join("")}
<rect x="76" y="284" width="98" height="22" rx="3" fill="#7a2420" stroke="#f4ecd8"/><text x="125" y="300" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#fff">Em Nazih</text>
<rect x="230" y="318" width="9" height="34" fill="#fff" stroke="#666"/>${[0, 1, 2].map((i) => `<path d="M230,${324 + i * 11} l9,-6 v5 l-9,6 Z" fill="${i % 2 ? "#2a58a8" : "#c8202c"}"/>`).join("")}`;
  svg("gmOcre", w, h, s);
})();

// Maison de pierre de taille : triple arc brisé, balcon en fer galbé, rideaux métalliques et affiches
(() => {
  const w = 260,
    h = 344;
  let s = `${murGM(0, 14, w, h - 14, "#b99874")}<rect x="0" y="6" width="${w}" height="10" fill="#d8bc94" stroke="#7a5c3c"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${4 + i * 13}" y="16" width="6" height="5" fill="#8a6c4c"/>`).join("")}`;
  for (let y = 26; y < h; y += 14) for (let x = ((y / 14) % 2) * 13; x < w - 10; x += 27) s += `<rect x="${x}" y="${y}" width="25" height="12" fill="${(x + y) % 5 ? "#a98862" : "#c4a47e"}" opacity=".65"/>`;
  [38, 140].forEach((y) => {
    [0, 1, 2].forEach((i) => (s += ogiveGM(78 + i * 36, y, 32, 82, "#3c4650", "#e2c9a0", 4) + `<path d="M${94 + i * 36},${y + 6} V${y + 82} M${78 + i * 36},${y + 34} H${110 + i * 36}" stroke="#d8c8a8" stroke-width="1.4"/>`));
    [18, 212].forEach((x) => (s += `<rect x="${x - 5}" y="${y + 8}" width="40" height="72" fill="#d8bc94"/>` + fenGM(x, y + 16, 30, 56, "#e8d8b8") + `<path d="M${x - 9},${y + 8} h48 l-6,-9 h-36 Z" fill="#e2c9a0" stroke="#7a5c3c"/>`));
    s += `<rect x="66" y="${y + 80}" width="130" height="8" fill="#d8bc94" stroke="#7a5c3c"/>${corbeauxGM(72, y + 88, 118, 4, "#c4a47e")}<path d="M68,${y + 56} H194" stroke="#17171c" stroke-width="2.6"/>${Array.from({ length: 19 }, (_, i) => `<path d="M${70 + i * 6.8},${y + 56} q5,12 0,24" stroke="#17171c" stroke-width="1.3" fill="none"/>`).join("")}`;
  });
  s += [14, 98, 182].map((x, i) => `<path d="M${x},${h} V268 q32,-22 64,0 V${h} Z" fill="#6c6258" stroke="#e2c9a0" stroke-width="5"/>${Array.from({ length: 9 }, (_, j) => `<line x1="${x}" y1="${274 + j * 8}" x2="${x + 64}" y2="${274 + j * 8}" stroke="#3a342e"/>`).join("")}<rect x="${x + 8 + i * 12}" y="${292 + i * 7}" width="18" height="24" fill="${["#e8e4da", "#9ec0d8", "#e0c860"][i]}" transform="rotate(${i * 3 - 3} ${x + 20} 300)"/>`).join("");
  svg("gmPierre", w, h, s);
})();

// Couqley : petit bistrot français bleu gris sous un toit de tuiles
svg(
  "gmCouqley",
  206,
  262,
  `${murGM(0, 30, 206, 232, "#9db4bc")}<path d="M0,32 L36,4 H170 L206,32 Z" fill="#b2503a" stroke="#6e2c1e"/><rect x="150" y="4" width="12" height="20" fill="#8a6050"/>
${[0, 1, 2].map((i) => ogiveGM(62 + i * 28, 50, 24, 78, "#3a4a5c", "#f4ecd8", 2.6)).join("")}${[16, 168].map((x) => fenGM(x + 2, 66, 22, 58) + voletMM(x - 8, 66, 8, 58, "#e8e4d8") + voletMM(x + 26, 66, 8, 58, "#e8e4d8")).join("")}${ferMM(52, 112, 102)}
<rect x="0" y="152" width="206" height="110" fill="#1f3a52"/>${devantureGM(206, 160, 102, "Couqley", "#a8241c", "#fff")}${feuillageGM(10, 142, 16, 26, FLEURS_GM, 9)}`,
);

// Enab : maison crème à volets verts envahie de vigne
svg(
  "gmEnab",
  200,
  304,
  `${murGM(0, 18, 200, 286, "#f0dfb8")}<rect x="0" y="8" width="200" height="6" fill="#c8b08c"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${5 + i * 12.4}" y="12" width="5" height="10" fill="#e2cda4"/>`).join("")}
${[34, 112].map((y) => [22, 87, 152].map((x) => fenGM(x, y, 26, 52) + voletMM(x - 11, y, 9, 52, "#4a7a4a") + voletMM(x + 28, y, 9, 52, "#4a7a4a")).join("") + ferMM(12, y + 40, 176)).join("")}
<rect x="0" y="192" width="200" height="112" fill="#d8c296"/>${devantureGM(200, 202, 102, "Enab", "#4f7a3a", "#fff")}${feuillageGM(14, 90, 14, 40, VERTS_GM, 3)}${feuillageGM(8, 150, 10, 30, VERTS_GM, 4)}${feuillageGM(60, 194, 16, 24, VERTS_GM, 6)}${feuillageGM(132, 190, 14, 18, VERTS_GM, 7)}`,
);

// Mur peint d'une impasse : portrait de chanteuse au diadème, fenêtre aux volets bleus, volée de marches à droite
(() => {
  const w = 236,
    h = 262,
    r = mulberry32(77);
  let s = `${murGM(0, 14, w, h - 14, "#c98e66")}<rect x="0" y="8" width="${w}" height="9" fill="#d8c0a0" stroke="#7a5a40"/>`;
  for (let i = 0; i < 70; i++) s += `<path d="M${r() * w},${30 + r() * 210} q${r() * 18 - 4},${-r() * 14} ${r() * 20},${r() * 6}" stroke="${r() < 0.6 ? "#f4e6cc" : "#5a3424"}" stroke-width="${1 + r() * 3}" stroke-opacity=".55" fill="none"/>`;
  s += `<path d="M24,${h - 40} Q14,150 46,92 Q76,52 110,84 Q128,110 118,150 Q110,200 130,${h - 30} Z" fill="#17161a"/>
<path d="M70,92 Q104,84 112,116 L118,138 L108,142 Q112,170 92,178 Q68,180 60,150 Q52,108 70,92 Z" fill="#f4efe6"/>
<path d="M58,92 Q84,66 114,96" stroke="#f4efe6" stroke-width="3" fill="none"/>${Array.from({ length: 7 }, (_, i) => `<circle cx="${62 + i * 8}" cy="${84 - Math.sin((i / 6) * Math.PI) * 12}" r="3" fill="#f4efe6"/>`).join("")}
<path d="M80,116 q12,-8 22,0 q-10,8 -22,0 Z" fill="#17161a"/><path d="M76,107 q16,-9 30,0" stroke="#17161a" stroke-width="3" fill="none"/><path d="M94,154 q10,-7 17,2 q-8,11 -17,-2 Z" fill="#3a1c20"/>
<rect x="128" y="72" width="62" height="100" fill="#3a2a24"/>${[134, 161].map((x) => fenGM(x, 80, 22, 84, "#38a8d8", "#7a4a30")).join("")}<rect x="112" y="70" width="18" height="104" fill="#38a8d8" stroke="#1a6a94"/><rect x="188" y="70" width="18" height="104" fill="#38a8d8" stroke="#1a6a94"/><rect x="124" y="170" width="70" height="6" fill="#2a88b4"/>
<text x="159" y="190" text-anchor="middle" font-family="Arial Black, Arial" font-size="10" fill="#17161a">DARAJ EL FAN</text>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${150 + i * 14}" y="${h - 11 * (i + 1)}" width="${w - 150 - i * 14}" height="11" fill="${i % 2 ? "#b8a890" : "#a8987e"}"/><rect x="${150 + i * 14}" y="${h - 11 * (i + 1)}" width="${w - 150 - i * 14}" height="2.4" fill="#d8ccb4"/>`;
  s += `<path d="M150,${h - 36} L232,${h - 102}" stroke="#55585c" stroke-width="3"/>${feuillageGM(16, 70, 18, 60, VERTS_GM, 11)}${feuillageGM(12, 140, 12, 30, VERTS_GM, 12)}
<path d="M8,${h - 34} h34 l-6,34 h-22 Z" fill="#c4542c" stroke="#7a2c14"/>${feuillageGM(26, h - 50, 17, 30, VERTS_GM, 13)}`;
  svg("gmGraffiti", w, h, s);
})();

// Escaliers aux motifs géométriques : marches peintes de triangles, mur à volets verts, vieux mur de pierre et grand arbre au sommet
// Géométrie des marches (axe, bas, haut, largeurs) pour y faire grimper des passants
const DARAJ_COULEURS = { w: 240, h: 390, cx: 120, bas: 390, haut: 120, l0: 188, l1: 96 };
(() => {
  const { w, h, cx, bas, haut, l0, l1 } = DARAJ_COULEURS,
    r = mulberry32(33),
    couleurs = ["#e8262e", "#f7b500", "#14a8b8", "#7a2a9a", "#e8368a", "#2a6ad0", "#38a852", "#f26a1b"],
    n = 17,
    pas = (bas - haut) / n,
    larg = (i) => l0 - ((l0 - l1) * i) / n;
  let s = `<rect x="56" y="40" width="128" height="${haut - 36}" fill="#a88a62"/>`;
  for (let y = 44; y < haut; y += 10) for (let x = 58 + ((y / 10) % 2) * 8; x < 176; x += 18) s += `<rect x="${x}" y="${y}" width="15" height="8" fill="#8a6c48"/>`;
  s += `${murGM(0, 26, 62, h - 26, "#efe4c8")}${[52, 128, 204].map((y) => fenGM(20, y, 20, 46) + voletMM(10, y, 9, 46, "#4a9a62") + voletMM(41, y, 9, 46, "#4a9a62")).join("")}<rect x="54" y="30" width="5" height="300" fill="#b8b4a8"/>
${murGM(178, 40, w - 178, h - 40, "#d8bc88")}<rect x="190" y="52" width="46" height="34" fill="#f4efe2" stroke="#555"/><text x="213" y="66" text-anchor="middle" font-family="Arial" font-size="7" font-weight="bold" fill="#222">طبيب أسنان</text><text x="213" y="78" text-anchor="middle" font-family="Arial" font-size="7" fill="#222">DENTISTE</text>
<rect x="196" y="104" width="26" height="70" fill="#1c2230"/><text transform="translate(213,139) rotate(-90)" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#fff">inkaan</text>${fenGM(198, 196, 26, 44)}${ferMM(190, 228, 46)}`;
  for (let i = 0; i < n; i++) {
    const y = bas - (i + 1) * pas,
      a = larg(i),
      g = cx - a / 2,
      t = Math.max(6, a / 9);
    s += `<rect x="${g}" y="${y}" width="${a}" height="${pas}" fill="${couleurs[(i * 3) % 8]}"/>`;
    for (let k = 0; k * t < a - 1; k++) {
      const x = g + k * t,
        fin = Math.min(x + t, g + a);
      if (i % 4 === 3) s += `<rect x="${x}" y="${y}" width="${fin - x}" height="${pas}" fill="${couleurs[(k + i) % 8]}"/>`;
      else s += `<path d="M${x},${y + pas} L${(x + fin) / 2},${y + 3} L${fin},${y + pas} Z" fill="${couleurs[Math.floor(r() * 8)]}"/>`;
    }
    s += `<rect x="${g}" y="${y}" width="${a}" height="3" fill="#b8b2a6"/>`;
  }
  s += `${feuillageGM(98, 62, 30, 90, VERTS_GM, 21)}${feuillageGM(142, 46, 26, 60, VERTS_GM, 22)}${feuillageGM(66, 300, 12, 26, VERTS_GM, 23)}${feuillageGM(174, 236, 12, 24, FLEURS_GM, 24)}
<rect x="170" y="0" width="7" height="330" fill="#6a4a30"/><path d="M150,12 H196 M156,24 H190" stroke="#3a2a1c" stroke-width="3"/>`;
  svg("gmDarajCouleurs", w, h, s);
})();

// Escaliers de pierre dorée entre maisons à tuiles : loggia à colonnes, bougainvilliers et potelets ; la vue reste ouverte sur les tours
const DARAJ_PIERRE = { w: 280, h: 390, cx: 140, bas: 390, haut: 236, l0: 156, l1: 82 };
(() => {
  const { w, h, cx, bas, haut, l0, l1 } = DARAJ_PIERRE,
    n = 14,
    pas = (bas - haut) / n;
  let s = `<path d="M70,196 H118 V150 H136 V196 H150 V120 H168 V196 H186 V166 H210 V${haut + 6} H70 Z" fill="#cfd6da"/>
<path d="M96,${haut + 4} V202 H180 V${haut + 4} H158 q0,-26 -20,-26 q-20,0 -20,26 Z" fill="#c4a06a" stroke="#8a6c40"/>`;
  [[0, 26, 86], [200, 66, 80]].forEach(([x, y, lw]) => {
    s += `${murGM(x, y, lw, h - y, "#d8b078")}`;
    for (let yy = y + 8; yy < h; yy += 13) for (let xx = x + ((yy / 13) % 2) * 10; xx < x + lw - 18; xx += 21) s += `<rect x="${xx}" y="${yy}" width="19" height="11" fill="#c8a068" opacity=".7"/>`;
    s += `<path d="M${x - 4},${y} L${x + 14},${y - 24} H${x + lw - 14} L${x + lw + 4},${y} Z" fill="#c05a36" stroke="#7a2e18"/>`;
  });
  s += `${[8, 36, 64].map((x) => archeMM(x - 2, 42, 22, 66, false, "#f0dcb4")).join("")}${ferMM(2, 90, 82)}${[14, 50].map((x) => fenGM(x, 134, 18, 46) + voletMM(x - 8, 134, 7, 46, "#8a5a30")).join("")}
${[212, 248].map((x) => [90, 170, 250].map((y) => archeMM(x, y, 18, 48, false, "#f0dcb4")).join("")).join("")}${ferMM(206, 204, 68)}
<path d="M12,${h} V300 q22,-26 44,0 V${h} Z" fill="#4a3020" stroke="#f0dcb4" stroke-width="3"/>`;
  for (let i = 0; i < n; i++) {
    const y = bas - (i + 1) * pas,
      a = l0 - ((l0 - l1) * i) / n;
    s += `<rect x="${cx - a / 2}" y="${y}" width="${a}" height="${pas}" fill="${i % 2 ? "#8d8a84" : "#a09c94"}"/><rect x="${cx - a / 2}" y="${y}" width="${a}" height="3" fill="#d8d0bc"/>`;
  }
  s += [0, 1, 2, 3].map((i) => `<rect x="${cx - 3}" y="${bas - 44 - i * 36}" width="${5 - i * 0.6}" height="${28 - i * 3}" fill="#22242a"/>`).join("");
  s += `${feuillageGM(78, 196, 18, 55, FLEURS_GM, 41)}${feuillageGM(206, 148, 16, 45, FLEURS_GM, 42)}${feuillageGM(196, 232, 14, 34, FLEURS_GM, 43)}${feuillageGM(32, 92, 9, 12, FLEURS_GM, 44)}
<rect x="74" y="${h - 58}" width="22" height="3" fill="#4a3020"/><rect x="83" y="${h - 56}" width="3" height="34" fill="#4a3020"/>`;
  svg("gmDarajPierre", w, h, s);
})();
