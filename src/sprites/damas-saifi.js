// Sprites de la zone Saifi / rue de Damas (1/2) : boulangerie Paul, maisons de Saifi Village, Dermapro, église arménienne Saint-Grégoire.

// Fenêtre encadrée d'un chambranle (couleur cadre) avec deux battants de volets ouverts de chaque côté
const fenetreVolets = (x, y, w, h, cadre, volet, verre = "#2c3a46") =>
  `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" fill="${cadre}" stroke="#00000030"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${verre}"/><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${cadre}" stroke-width="1.6"/><path d="M${x + 2},${y + h * 0.3} L${x + w * 0.45},${y + 2}" stroke="#fff" stroke-opacity=".25"/>` +
  [-1, 1].map((d) => {
    const sx = d < 0 ? x - w * 0.46 - 2 : x + w + 2;
    return `<rect x="${sx}" y="${y - 1}" width="${w * 0.46}" height="${h + 2}" fill="${volet}" stroke="#00000040"/>${Array.from({ length: Math.floor(h / 5) }, (_, i) => `<line x1="${sx + 1}" y1="${y + 3 + i * 5}" x2="${sx + w * 0.46 - 1}" y2="${y + 3 + i * 5}" stroke="#000" stroke-opacity=".22"/>`).join("")}`;
  }).join("");

// Balcon sur consoles de pierre : dalle, deux consoles moulurées, garde-corps de fer ; x..x+w à la hauteur y (dessus de la dalle)
const balconConsoles = (x, y, w, pierre = "#c9a678") =>
  `<rect x="${x}" y="${y}" width="${w}" height="6" fill="${pierre}" stroke="#7a6444"/>${[x + 4, x + w - 14].map((cx) => `<path d="M${cx},${y + 6} h10 v6 q-8,2 -8,14 h-2 z" fill="${pierre}" stroke="#7a6444"/>`).join("")}<rect x="${x}" y="${y - 22}" width="${w}" height="2.4" fill="#222"/>${Array.from({ length: Math.floor(w / 6) }, (_, i) => `<line x1="${x + 3 + i * 6}" y1="${y - 20}" x2="${x + 3 + i * 6}" y2="${y}" stroke="#222"/>`).join("")}`;

// Maison de Saifi Village : façade pastel, volets colorés, balcons sur consoles, rez-de-chaussée à arcades
// o = { mur, mur2, volet, cadre, etages, toit (tuiles rouges), balcons (étages à balcon), rdc }
function maisonSaifi(nom, w, o) {
  const hRdc = 66,
    fh = 60,
    dy = o.toit ? 38 : 8,
    h = dy + o.etages * fh + hRdc,
    baies = Math.max(2, Math.round((w - 20) / 58)),
    bw = (w - 20) / baies;
  let s = `<defs><linearGradient id="mu" x1="0" x2="1"><stop offset="0" stop-color="${o.mur}"/><stop offset="1" stop-color="${o.mur2}"/></linearGradient></defs>`;
  if (o.toit) {
    s += `<polygon points="-4,${dy} 30,4 ${w - 30},4 ${w + 4},${dy}" fill="#b4472b" stroke="#6e2a18"/>${Array.from({ length: Math.round(w / 9) }, (_, i) => `<line x1="${i * 9}" y1="${dy}" x2="${30 + (i * (w - 60)) / Math.round(w / 9)}" y2="4" stroke="#6e2a18" stroke-opacity=".4"/>`).join("")}<rect x="${w * 0.7}" y="-6" width="14" height="22" fill="#d9b48a" stroke="#7a6444"/><rect x="${w * 0.7 - 2}" y="-9" width="18" height="4" fill="#bfa079" stroke="#7a6444"/>`;
  }
  s += `<rect x="0" y="${dy}" width="${w}" height="${h - dy}" fill="url(#mu)"/><rect x="-3" y="${dy - 3}" width="${w + 6}" height="7" fill="${o.cadre}" stroke="#7a6444" stroke-opacity=".6"/><rect x="${w - 8}" y="${dy}" width="8" height="${h - dy}" fill="#000" opacity=".08"/><rect x="0" y="${dy}" width="5" height="${h - dy}" fill="#fff" opacity=".16"/>`;
  for (let f = 0; f < o.etages; f++) {
    const y = dy + 8 + f * fh;
    for (let b = 0; b < baies; b++) {
      const x = 10 + b * bw + bw * 0.28;
      s += fenetreVolets(x, y + 6, bw * 0.44, 36, o.cadre, o.volet);
    }
    if (o.balcons.includes(f)) s += balconConsoles(10 + bw * 0.12, y + 50, w - 20 - bw * 0.24, o.cadre);
    else s += `<rect x="4" y="${y + 50}" width="${w - 8}" height="4" fill="${o.cadre}" opacity=".7"/>`;
  }
  const y0 = h - hRdc,
    n = Math.max(2, Math.round((w - 16) / 62)),
    aw = (w - 16) / n;
  s += `<rect x="0" y="${y0}" width="${w}" height="${hRdc}" fill="${o.rdc || o.mur2}"/>`;
  for (let i = 0; i < n; i++) {
    const x = 8 + i * aw + 6;
    s += `<path d="M${x},${h} V${y0 + 22} A${(aw - 12) / 2},${(aw - 12) / 2} 0 0 1 ${x + aw - 12},${y0 + 22} V${h} Z" fill="${o.cadre}" stroke="#7a6444"/>` +
      `<path d="M${x + 4},${h} V${y0 + 24} A${(aw - 20) / 2},${(aw - 20) / 2} 0 0 1 ${x + aw - 16},${y0 + 24} V${h} Z" fill="${i % 2 ? "#f2dca4" : "#26303a"}"/><line x1="${x + aw / 2 - 6}" y1="${y0 + 20}" x2="${x + aw / 2 - 6}" y2="${h}" stroke="${o.cadre}" opacity=".8"/>`;
  }
  svg(nom, w, h, s);
}
maisonSaifi("saifiRose", 250, { mur: "#ecb2a0", mur2: "#dd9783", volet: "#7a8f5c", cadre: "#f3e3d0", etages: 4, balcons: [0, 2] });
maisonSaifi("saifiJaune", 230, { mur: "#f3d98a", mur2: "#e5c05f", volet: "#b73a2c", cadre: "#fbf2dc", etages: 3, balcons: [1], toit: true });
maisonSaifi("saifiOcre", 260, { mur: "#efb878", mur2: "#d99a58", volet: "#5d7a8e", cadre: "#f6e7cc", etages: 4, balcons: [1, 3] });
maisonSaifi("saifiCreme", 210, { mur: "#f6e8c0", mur2: "#e6d09c", volet: "#a8452f", cadre: "#fff8e8", etages: 3, balcons: [0, 2], toit: true });
maisonSaifi("saifiOrange", 240, { mur: "#f0a874", mur2: "#d98652", volet: "#6e8c64", cadre: "#f8e9d2", etages: 3, balcons: [0, 1, 2], rdc: "#e8b88a" });

// Groupe de n fenêtres en arc brisé, cernées de blanc, sur un petit balcon de fer ; x = bord gauche, y = haut des arcs
const ogives = (x, y, n) => {
  const w = 26,
    h = 56;
  return Array.from({ length: n }, (_, i) => {
    const cx = x + i * (w + 8);
    return `<path d="M${cx - 3},${y + h} V${y + 22} Q${cx - 3},${y + 2} ${cx + w / 2},${y - 3} Q${cx + w + 3},${y + 2} ${cx + w + 3},${y + 22} V${y + h} Z" fill="#f6efe6" stroke="#8c7060" stroke-opacity=".5"/><path d="M${cx},${y + h} V${y + 22} Q${cx},${y + 6} ${cx + w / 2},${y + 1} Q${cx + w},${y + 6} ${cx + w},${y + 22} V${y + h} Z" fill="#2a2e34"/><path d="M${cx + 3},${y + 40} q3,-26 12,-30" stroke="#fff" stroke-opacity=".18" fill="none"/>${Array.from({ length: 5 }, (_, k) => `<line x1="${cx + 2 + k * 5.4}" y1="${y + 40}" x2="${cx + 2 + k * 5.4}" y2="${y + h}" stroke="#16181c"/>`).join("")}`;
  }).join("") + `<rect x="${x - 6}" y="${y + h}" width="${n * (w + 8) + 4}" height="3" fill="#f6efe6" stroke="#8c7060" stroke-opacity=".5"/>`;
};

// Fenêtre rectangulaire étroite à chambranle blanc et garde-corps de fer
const fenetreBlanche = (x, y, w, h) =>
  `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="#f6efe6" stroke="#8c7060" stroke-opacity=".5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2a2e34"/><rect x="${x}" y="${y}" width="${w}" height="9" fill="#cfc8bc" opacity=".35"/>${[0, 1, 2, 3].map((k) => `<line x1="${x + 2 + k * 5}" y1="${y + h * 0.6}" x2="${x + 2 + k * 5}" y2="${y + h}" stroke="#16181c"/>`).join("")}`;

// Dermapro : étage de fenêtres vénitiennes sur un rez-de-chaussée à trois grandes arches à imposte rayonnante, battants de bois sombres ouverts, vitrines éclairées
svg(
  "dermapro",
  360,
  300,
  `
<defs><linearGradient id="rs" x1="0" x2="1"><stop offset="0" stop-color="#e9a99c"/><stop offset="1" stop-color="#d98d80"/></linearGradient></defs>
<rect x="0" y="6" width="360" height="294" fill="url(#rs)"/><rect x="-3" y="2" width="366" height="8" fill="#f1e2d0" stroke="#8c7060" stroke-opacity=".5"/>
<rect x="0" y="8" width="360" height="6" fill="#000" opacity=".05"/>
${[12].map((x) => ogives(x, 22, 3)).join("")}${[168, 290].map((x) => ogives(x, 22, 2)).join("")}
${[128, 252].map((x) => fenetreBlanche(x, 26, 18, 34)).join("")}
${[[50, 90], [131, 90], [262, 90], [320, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#f6efe6" stroke="#8c7060" stroke-opacity=".5"/><circle cx="${x}" cy="${y}" r="5.6" fill="#2a2e34"/>`).join("")}
<rect x="-3" y="104" width="366" height="9" fill="#f1e2d0" stroke="#8c7060" stroke-opacity=".5"/>
<g transform="translate(0,100)">
${[0, 1, 2].map((k) => {
  const x = 16 + k * 114,
    open = k === 2;
  return `<path d="M${x - 8},200 V${88} A${53},${53} 0 0 1 ${x + 98},88 V200 Z" fill="#f4e6d6" stroke="#8c7060"/>
<path d="M${x},200 V90 A${45},${45} 0 0 1 ${x + 90},90 V200 Z" fill="${open ? "#f6f1e8" : "#fbf6ec"}"/>
<path d="M${x},90 A45,45 0 0 1 ${x + 90},90 Z" fill="#3a2d24"/>${Array.from({ length: 9 }, (_, i) => `<line x1="${x + 45}" y1="90" x2="${x + 45 + 45 * Math.cos(Math.PI + (i * Math.PI) / 8)}" y2="${90 + 45 * Math.sin(Math.PI + (i * Math.PI) / 8)}" stroke="#b7a68a" stroke-width="1.2"/>`).join("")}
<path d="M${x + 4},90 A41,41 0 0 1 ${x + 86},90" fill="none" stroke="#c9b48a"/>`;
}).join("")}
<rect x="22" y="100" width="78" height="100" fill="#fffaf0"/><rect x="136" y="100" width="78" height="100" fill="#fffaf0"/>
<rect x="250" y="100" width="78" height="100" fill="#f3eee5"/><rect x="274" y="110" width="30" height="62" fill="#3e8aa0"/><path d="M280,128 q9,-8 18,0 v30 h-18 z" fill="#e9c9b3" opacity=".9"/><rect x="262" y="176" width="48" height="24" fill="#e6dccc"/>
<rect x="40" y="140" width="10" height="26" fill="#e8e1d6" stroke="#bbb"/><rect x="60" y="150" width="10" height="16" fill="#e8e1d6" stroke="#bbb"/><rect x="156" y="144" width="12" height="22" fill="#e8e1d6" stroke="#bbb"/><rect x="176" y="152" width="10" height="14" fill="#e8e1d6" stroke="#bbb"/>
<rect x="22" y="166" width="78" height="3" fill="#d8cdbb"/><rect x="136" y="166" width="78" height="3" fill="#d8cdbb"/>
<rect x="236" y="104" width="12" height="96" fill="#6a4038" stroke="#3d2420"/><rect x="330" y="104" width="12" height="96" fill="#6a4038" stroke="#3d2420"/><rect x="2" y="104" width="14" height="96" fill="#6a4038" stroke="#3d2420"/><rect x="122" y="104" width="14" height="96" fill="#6a4038" stroke="#3d2420"/>
<rect x="270" y="86" width="40" height="9" fill="#17110e"/><text x="290" y="93.4" text-anchor="middle" font-family="Georgia, serif" font-size="6.2" fill="#f1e6d0" letter-spacing=".4">Dermapro</text>
<rect x="0" y="194" width="360" height="6" fill="#bfae98"/></g>`,
);

// Lanterne de fer forgé fixée en façade, avec sa console à volutes
svg(
  "lanterneMur",
  44,
  64,
  `
<path d="M0,6 H24 M4,6 q8,0 10,14" stroke="#17181a" stroke-width="2.6" fill="none"/><path d="M24,6 q4,-4 8,0 q-2,6 -8,4" stroke="#17181a" stroke-width="1.6" fill="none"/>
<line x1="31" y1="12" x2="31" y2="20" stroke="#17181a" stroke-width="2"/>
<path d="M24,20 h14 l-2,6 h-10 z" fill="#17181a"/><rect x="26" y="26" width="10" height="18" fill="#ffe9a8" stroke="#17181a" stroke-width="2"/><path d="M24,44 h14 l-3,8 h-8 z" fill="#17181a"/>
<circle cx="31" cy="35" r="9" fill="#ffe08a" opacity=".25"/>`,
);

// Borne sphérique de pierre qui barre la rue pavée de Saifi
svg(
  "boulePierre",
  46,
  44,
  `
<defs><radialGradient id="bp" cx=".35" cy=".3"><stop offset="0" stop-color="#f4f2ec"/><stop offset="1" stop-color="#aaa79c"/></radialGradient></defs>
<ellipse cx="23" cy="40" rx="20" ry="4" fill="#000" opacity=".18"/><circle cx="23" cy="22" r="20" fill="url(#bp)" stroke="#8c897e"/>`,
);

// Jardinière ronde en pierre avec un buisson taillé
svg(
  "jardiniereRonde",
  86,
  50,
  `
<path d="M4,22 h78 l-6,26 h-66 z" fill="#4a4d4c" stroke="#2b2e2d"/><rect x="2" y="18" width="82" height="7" fill="#5a5e5c" stroke="#2b2e2d"/>
<ellipse cx="43" cy="14" rx="36" ry="12" fill="#3b7a3d"/><ellipse cx="30" cy="9" rx="18" ry="8" fill="#4d9650"/><ellipse cx="58" cy="11" rx="16" ry="7" fill="#2e6a33"/>`,
);

// Panneau de sens interdit sur poteau gris
svg(
  "panneauStop",
  28,
  120,
  `
<rect x="12" y="20" width="4" height="100" fill="#8e949a"/>
<rect x="6" y="2" width="16" height="16" rx="8" fill="#d32f2f" stroke="#fff" stroke-width="1.6"/><rect x="9" y="8.4" width="10" height="3.2" fill="#fff"/>
<rect x="6" y="22" width="16" height="16" rx="8" fill="#fff" stroke="#d32f2f" stroke-width="2.4"/><path d="M9,34 L19,26" stroke="#d32f2f" stroke-width="2.4"/>`,
);

// Feu tricolore : mât, boîtier à trois feux, pied de béton
svg(
  "feuTricolore",
  34,
  150,
  `
<rect x="14" y="26" width="5" height="124" fill="#2a2d30"/><rect x="10" y="136" width="13" height="14" fill="#3a3e42"/>
<rect x="8" y="2" width="17" height="44" rx="3" fill="#1b1d20" stroke="#000"/><circle cx="16.5" cy="11" r="4.6" fill="#5a1a1a"/><circle cx="16.5" cy="24" r="4.6" fill="#5c4a14"/><circle cx="16.5" cy="37" r="4.6" fill="#2fd05a"/>
<circle cx="16.5" cy="37" r="9" fill="#2fd05a" opacity=".18"/>`,
);

// Arbre mort d'hiver aux branches nues (rue Gouraud)
svg(
  "arbreNu",
  150,
  180,
  `
<path d="M74,180 Q78,130 72,96 M72,110 Q50,92 34,62 M73,104 Q96,86 118,58 M60,86 Q50,64 54,34 M86,84 Q96,60 90,30 M40,70 Q24,64 14,46 M112,66 Q132,58 142,42 M36,66 q-6,-14 0,-24 M118,62 q8,-14 4,-26" stroke="#6b5645" stroke-width="5" fill="none" stroke-linecap="round"/>
${Array.from({ length: 34 }, (_, i) => `<circle cx="${14 + ((i * 47) % 126)}" cy="${18 + ((i * 31) % 80)}" r="${3 + (i % 3)}" fill="${["#7fa04a", "#a3b957", "#6c8f3d"][i % 3]}" opacity=".85"/>`).join("")}`,
);

// Haie taillée à la française
svg(
  "haie",
  180,
  46,
  `
<rect x="0" y="12" width="180" height="34" rx="9" fill="#2f6b33" stroke="#1d4a22"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${8 + i * 6.8}" cy="${14 + (i % 3) * 3}" r="7" fill="${i % 2 ? "#3d8142" : "#2a6330"}"/>`).join("")}`,
);

// Boulangerie Paul (rue Gouraud) : immeuble crème aux encadrements ocre, balcons de pierre, rez-de-chaussée à stores blancs
svg(
  "paul",
  340,
  360,
  `
<defs><linearGradient id="cr" x1="0" x2="1"><stop offset="0" stop-color="#f2e6bd"/><stop offset="1" stop-color="#dcc990"/></linearGradient></defs>
<rect x="0" y="14" width="340" height="346" fill="url(#cr)"/>
<rect x="-4" y="4" width="348" height="12" fill="#e6d29a" stroke="#a88f4e"/><rect x="-2" y="14" width="344" height="5" fill="#c9ab5c"/>
<rect x="0" y="14" width="8" height="346" fill="#fff" opacity=".16"/><rect x="326" y="14" width="14" height="346" fill="#000" opacity=".08"/>
${Array.from({ length: 4 }, (_, f) => {
  const y = 30 + f * 66;
  return `<rect x="-3" y="${y + 56}" width="346" height="6" fill="#e6d29a" stroke="#a88f4e" stroke-width=".8"/>` + [0, 1, 2, 3].map((b) => {
    const x = 22 + b * 76;
    return `<path d="M${x - 5},${y + 54} V${y + 12} q0,-10 12,-12 h22 q12,2 12,12 V${y + 54} Z" fill="#d9a53a" stroke="#8c6a1c"/><rect x="${x}" y="${y + 6}" width="34" height="46" fill="#2d3b48"/><path d="M${x},${y + 6} h34 v8 h-34 z" fill="#6f8da6" opacity=".6"/><line x1="${x + 17}" y1="${y + 6}" x2="${x + 17}" y2="${y + 52}" stroke="#f6f0dc" stroke-width="2"/><line x1="${x}" y1="${y + 26}" x2="${x + 34}" y2="${y + 26}" stroke="#f6f0dc" stroke-width="1.6"/><rect x="${x - 8}" y="${y + 44}" width="50" height="10" fill="#9aa0a4" stroke="#575c60"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${x - 6 + i * 6.2}" y1="${y + 36}" x2="${x - 6 + i * 6.2}" y2="${y + 44}" stroke="#575c60"/>`).join("")}`;
  }).join("");
}).join("")}
<rect x="0" y="290" width="340" height="70" fill="#e4d4a2"/><rect x="-3" y="286" width="346" height="6" fill="#d9a53a" stroke="#8c6a1c"/>
${[0, 1, 2, 3].map((b) => {
  const x = 16 + b * 78;
  return `<path d="M${x},360 V318 A28,28 0 0 1 ${x + 56},318 V360 Z" fill="#d9a53a" stroke="#8c6a1c"/><path d="M${x + 6},360 V320 A22,22 0 0 1 ${x + 50},320 V360 Z" fill="${b === 1 ? "#2b2420" : "#f6ddb2"}"/>`;
}).join("")}
<path d="M94,358 V320 A22,22 0 0 1 138,320 V358 Z" fill="#f3d9a0"/><rect x="98" y="334" width="36" height="22" fill="#a8744a"/><rect x="104" y="340" width="10" height="8" fill="#e6c27a"/><rect x="118" y="338" width="10" height="10" fill="#c78a4f"/>
<path d="M10,318 h60 l8,20 h-76 z" fill="#f4eee0" stroke="#bdb59f"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${12 + i * 10}" y1="318" x2="${6 + i * 12}" y2="338" stroke="#d6cdb4"/>`).join("")}
<path d="M168,318 h60 l8,20 h-76 z" fill="#f4eee0" stroke="#bdb59f"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${170 + i * 10}" y1="318" x2="${164 + i * 12}" y2="338" stroke="#d6cdb4"/>`).join("")}
<path d="M246,318 h60 l8,20 h-76 z" fill="#f4eee0" stroke="#bdb59f"/>
<rect x="12" y="298" width="54" height="16" fill="#161616" stroke="#c9ab5c"/><text x="39" y="310.4" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" letter-spacing="2" fill="#fff">PAUL</text>
<rect x="84" y="300" width="9" height="30" fill="#1c1c1c"/><rect x="86" y="304" width="5" height="3" fill="#fff"/><rect x="86" y="310" width="5" height="2" fill="#aaa"/><rect x="86" y="316" width="5" height="2" fill="#aaa"/>`,
);


// Église arménienne Saint-Grégoire l'Illuminateur : pierre claire, tambour sous un cône de tuiles rouges, clocher à horloge, portail à mosaïque dorée
const croix = (x, y, h, c = "#7b7b7b") =>
  `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="${c}" stroke-width="2.6"/><line x1="${x - h * 0.3}" y1="${y + h * 0.3}" x2="${x + h * 0.3}" y2="${y + h * 0.3}" stroke="${c}" stroke-width="2.6"/>`;
const tuiles = (pts, haut, bas, x0, x1) =>
  `<polygon points="${pts}" fill="url(#tl)" stroke="#6e2a18"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="${x0 + ((x1 - x0) * i) / 11}" y1="${bas}" x2="${(x0 + x1) / 2}" y2="${haut}" stroke="#6e2a18" stroke-opacity=".35"/>`).join("");
svg(
  "stGregoire",
  420,
  420,
  `
<defs><linearGradient id="pj" x1="0" x2="1"><stop offset="0" stop-color="#f7eed8"/><stop offset=".65" stop-color="#ead9b4"/><stop offset="1" stop-color="#cdb98f"/></linearGradient>
<linearGradient id="tl" x1="0" x2="1"><stop offset="0" stop-color="#c0603f"/><stop offset="1" stop-color="#8e3a26"/></linearGradient></defs>
<rect x="88" y="344" width="326" height="76" fill="url(#pj)" stroke="#a8946a"/>
<polygon points="84,346 108,320 394,320 418,346" fill="url(#tl)" stroke="#6e2a18"/>
${Array.from({ length: 30 }, (_, i) => `<line x1="${86 + i * 11}" y1="346" x2="${108 + i * 9.5}" y2="320" stroke="#6e2a18" stroke-opacity=".3"/>`).join("")}
${[116, 146, 346, 376].map((x) => `<path d="M${x},392 V372 q0,-9 6,-9 q6,0 6,9 V392 Z" fill="#3b3b3b"/>`).join("")}
<rect x="164" y="190" width="172" height="140" fill="url(#pj)" stroke="#a8946a"/>
${[0, 1, 2, 3, 4].map((i) => `<path d="M${178 + i * 30},238 V218 q0,-10 7,-10 q7,0 7,10 V238 Z" fill="#3b3b3b"/>`).join("")}
${tuiles("154,196 250,92 346,196", 92, 196, 154, 346)}
<rect x="236" y="76" width="28" height="20" fill="url(#pj)" stroke="#a8946a"/><path d="M242,94 V86 q0,-5 8,-5 q8,0 8,5 V94 Z" fill="#3b3b3b"/>
<polygon points="232,78 250,56 268,78" fill="url(#tl)" stroke="#6e2a18"/>${croix(250, 28, 30)}
<polygon points="178,332 250,268 322,332" fill="url(#tl)" stroke="#6e2a18"/>
<rect x="186" y="326" width="128" height="94" fill="url(#pj)" stroke="#a8946a"/>
<polygon points="178,330 250,270 322,330 314,330 250,282 186,330" fill="#d9c79c" stroke="#a8946a"/>
<rect x="232" y="296" width="36" height="28" fill="url(#pj)" stroke="#a8946a"/><path d="M238,324 V310 q0,-8 12,-8 q12,0 12,8 V324 Z" fill="#3b3b3b"/>
<path d="M214,420 V372 q0,-30 36,-30 q36,0 36,30 V420 Z" fill="#e4d2aa" stroke="#a8946a" stroke-width="2"/>
<path d="M224,420 V374 q0,-22 26,-22 q26,0 26,22 V420 Z" fill="#6a4426" stroke="#3d2814" stroke-width="1.6"/><line x1="250" y1="352" x2="250" y2="420" stroke="#3d2814" stroke-width="2"/>
<path d="M224,376 q0,-22 26,-22 q26,0 26,22 Z" fill="#e0b13c" stroke="#a8802a"/><circle cx="250" cy="372" r="8" fill="#b4472b"/><circle cx="250" cy="368" r="3.6" fill="#f2d7a8"/>
<rect x="200" y="412" width="100" height="8" fill="#cfc7b4" stroke="#8f887a"/><rect x="206" y="408" width="88" height="5" fill="#ddd6c4" stroke="#8f887a"/>
<polygon points="18,114 54,50 90,114" fill="url(#tl)" stroke="#6e2a18"/>${croix(54, 14, 38)}
<rect x="24" y="112" width="60" height="62" fill="url(#pj)" stroke="#a8946a"/>
${[0, 1].map((i) => `<path d="M${33 + i * 24},160 V134 q0,-10 8,-10 q8,0 8,10 V160 Z" fill="#3b3b3b"/>`).join("")}
<rect x="20" y="172" width="68" height="8" fill="#e4d2aa" stroke="#a8946a"/>
<rect x="26" y="180" width="56" height="240" fill="url(#pj)" stroke="#a8946a"/><rect x="26" y="180" width="8" height="240" fill="#fff" opacity=".2"/><rect x="74" y="180" width="8" height="240" fill="#000" opacity=".08"/>
<circle cx="54" cy="212" r="19" fill="#f8f4ea" stroke="#6b5a36" stroke-width="3"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="${54 + 14.5 * Math.sin((i * Math.PI) / 6)}" y1="${212 - 14.5 * Math.cos((i * Math.PI) / 6)}" x2="${54 + 17 * Math.sin((i * Math.PI) / 6)}" y2="${212 - 17 * Math.cos((i * Math.PI) / 6)}" stroke="#222"/>`).join("")}
<line x1="54" y1="212" x2="54" y2="200" stroke="#222" stroke-width="2"/><line x1="54" y1="212" x2="62" y2="216" stroke="#222" stroke-width="2"/>
${[270, 330].map((y) => `<path d="M48,${y + 26} V${y + 8} q0,-7 6,-7 q6,0 6,7 V${y + 26} Z" fill="#3b3b3b"/>`).join("")}
<rect x="26" y="300" width="56" height="3" fill="#a8946a" opacity=".5"/>`,
);
