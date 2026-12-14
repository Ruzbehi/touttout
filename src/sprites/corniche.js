// Sprites de Raouché, du Luna Park, du phare de Manara et de la Corniche.

// ---------- Rochers de Raouché ----------
// Rocher en calcaire : strates, coulures sombres, ombre vers l'eau ; d = contour (le pied reste ouvert sur la mer)
function rocheSVG(nom, w, h, d, buissons) {
  const stries = Array.from({ length: 11 }, (_, i) => {
    const y = 30 + (i * (h - 44)) / 11;
    return `<path d="M0,${y} Q${w / 2},${y + (i % 2 ? 12 : -9)} ${w},${y + (i % 3) * 5}" stroke="#8a6b50" stroke-width="1.5" fill="none" opacity=".42"/>`;
  }).join("");
  const taches = [0.62, 0.7, 0.8, 0.5]
    .map((f, i) => `<path d="M${w * f},${h * 0.25 + i * 14} q5,${h * 0.18} -2,${h * 0.34} q12,-${h * 0.17} 7,-${h * 0.34} z" fill="#4b382c" opacity=".5"/>`)
    .join("");
  svg(
    nom,
    w,
    h,
    `
<defs>
  <clipPath id="cp"><path d="${d}"/></clipPath>
  <linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#dcc29c"/><stop offset=".55" stop-color="#bb966d"/><stop offset="1" stop-color="#7d5f48"/></linearGradient>
  <linearGradient id="rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#2a3a4a" stop-opacity=".1"/><stop offset="1" stop-color="#0d2a3a" stop-opacity=".55"/></linearGradient>
</defs>
<path d="${d}" fill="url(#rg)" stroke="#5d4636" stroke-width="2"/>
<g clip-path="url(#cp)">${stries}${taches}<rect width="${w}" height="${h}" fill="url(#rh)"/></g>
${buissons}`,
  );
}
// Le grand rocher avec son arche
rocheSVG(
  "rocheRaouche",
  400,
  300,
  "M36,292 C28,262 34,214 62,176 C70,140 94,102 132,84 C150,66 182,54 212,56 C236,50 262,58 280,76 C312,86 338,114 352,150 C366,186 376,228 384,262 L388,292 L268,292 L266,244 C262,210 238,192 206,192 C174,192 152,214 150,248 L152,292 Z",
  `<ellipse cx="212" cy="56" rx="42" ry="8" fill="#6b8a3e"/><ellipse cx="256" cy="62" rx="22" ry="6" fill="#58762f"/><ellipse cx="170" cy="66" rx="16" ry="5" fill="#7a9a4a"/>`,
);
// Le second rocher, plus fin
rocheSVG(
  "rocheRaouche2",
  130,
  280,
  "M22,276 C16,216 22,150 36,96 C42,60 56,30 76,26 C92,26 100,60 106,100 C116,150 122,214 118,276 Z",
  `<ellipse cx="78" cy="28" rx="16" ry="5" fill="#6b8a3e"/>`,
);

// ---------- Bateaux à moteur (nez à droite) ----------
// Vedette : coque blanche à liseré bleu, cabine vitrée, taud, deux passagers
svg(
  "vedette",
  170,
  70,
  `
<rect x="62" y="2" width="58" height="5" rx="2" fill="#f4f4f4" stroke="#8a949a"/>
<line x1="68" y1="7" x2="68" y2="34" stroke="#8a949a" stroke-width="2"/><line x1="114" y1="7" x2="114" y2="34" stroke="#8a949a" stroke-width="2"/>
<polygon points="72,34 92,14 124,14 134,34" fill="#8fc2e0" stroke="#4d6b7c" stroke-width="1.5"/>
<circle cx="86" cy="22" r="5" fill="#e8b98e"/><circle cx="104" cy="22" r="5" fill="#d9a577"/><rect x="82" y="26" width="9" height="8" fill="#c0392b"/><rect x="100" y="26" width="9" height="8" fill="#2c6fa8"/>
<path d="M6,40 L148,34 Q164,32 168,26 L160,56 Q150,64 130,64 L22,64 Q8,62 6,40 Z" fill="#fafafa" stroke="#7d8a90" stroke-width="2"/>
<path d="M8,46 L150,40 L148,46 L10,52 Z" fill="#1f6fb2"/>
<rect x="0" y="36" width="9" height="26" rx="2" fill="#2b2b2b"/><rect x="-1" y="58" width="6" height="8" fill="#555"/>`,
);
// Hors-bord ouvert : coque blanche et rouge, moteur hors-bord, pilote à casquette
svg(
  "horsbord",
  150,
  62,
  `
<rect x="60" y="14" width="3" height="22" fill="#6d6d6d"/><polygon points="63,14 90,22 63,30" fill="#e53935" opacity=".9"/>
<circle cx="86" cy="26" r="5" fill="#e8b98e"/><path d="M81,25 a5,5 0 0 1 10,0 Z" fill="#1f4e79"/><rect x="81" y="30" width="10" height="9" rx="3" fill="#f4efe2"/>
<circle cx="104" cy="28" r="4.5" fill="#d9a577"/><rect x="99" y="32" width="10" height="8" rx="3" fill="#c0392b"/>
<path d="M4,38 L128,32 Q144,30 148,24 L140,52 Q128,60 108,60 L14,60 Q6,58 4,38 Z" fill="#f2f2f2" stroke="#7d8a90" stroke-width="2"/>
<path d="M6,44 L140,38 L138,45 L9,52 Z" fill="#d32f2f"/>
<rect x="0" y="34" width="11" height="24" rx="3" fill="#222"/><rect x="2" y="56" width="3" height="8" fill="#555"/>`,
);

// ---------- Phare de Manara : tour rayée rouge et blanc, anneau bleu, lanterne et antennes ----------
const bandesPhare = Array.from({ length: 9 }, (_, i) => `<rect x="52" y="${134 + i * 27.5}" width="26" height="27.5" fill="${i % 2 ? "#d32f2f" : "#f4f4f4"}"/>`).join("");
svg(
  "phareManara",
  130,
  420,
  `
<defs>
  <linearGradient id="cyl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
</defs>
<line x1="65" y1="0" x2="65" y2="34" stroke="#555" stroke-width="2"/><line x1="55" y1="10" x2="75" y2="10" stroke="#555" stroke-width="2"/><line x1="58" y1="20" x2="72" y2="20" stroke="#555" stroke-width="2"/>
<line x1="86" y1="30" x2="86" y2="12" stroke="#555" stroke-width="1.6"/>
<rect x="48" y="32" width="34" height="26" fill="#2c3e50" stroke="#1a252f"/>
<rect x="52" y="36" width="26" height="12" fill="#8fb4cc"/>
<rect x="30" y="56" width="70" height="6" fill="#cfd6da" stroke="#7d8a90"/>
${Array.from({ length: 10 }, (_, i) => `<line x1="${33 + i * 7}" y1="48" x2="${33 + i * 7}" y2="56" stroke="#7d8a90" stroke-width="1.2"/>`).join("")}
<rect x="40" y="62" width="50" height="50" fill="#a9b9c6" stroke="#5f7482"/>
${[0, 1, 2, 3, 4].map((i) => `<rect x="${44 + i * 9}" y="80" width="6" height="12" fill="#243642"/>`).join("")}
<rect x="40" y="62" width="50" height="50" fill="url(#cyl)"/>
<rect x="46" y="110" width="38" height="8" fill="#6f8696" stroke="#3f5260"/>
<rect x="49" y="116" width="32" height="20" fill="#2d7dd2" stroke="#1b4f8c"/><rect x="49" y="116" width="32" height="20" fill="url(#cyl)"/>
${bandesPhare}
<rect x="52" y="134" width="26" height="248" fill="url(#cyl)"/>
<rect x="46" y="380" width="38" height="8" fill="#9a9486" stroke="#6d6859"/>
<rect x="22" y="386" width="88" height="34" fill="#c9c2b0" stroke="#8d8778" stroke-width="1.5"/>
${[0, 1, 2, 3].map((i) => `<rect x="${28 + i * 20}" y="396" width="12" height="10" fill="#4a5a64"/>`).join("")}
<rect x="2" y="398" width="24" height="22" fill="#b9b2a0" stroke="#8d8778"/><rect x="98" y="378" width="2" height="42" fill="#666"/>`,
);

// ---------- Luna Park ----------
// Bâtiment à toit rouge et annexe jaune avec panneau
svg(
  "lunaBatiment",
  340,
  130,
  `
<polygon points="4,38 26,14 236,14 258,38" fill="#c94a3a" stroke="#7d2a20" stroke-width="2"/>
${Array.from({ length: 16 }, (_, i) => `<line x1="${22 + i * 15}" y1="14" x2="${12 + i * 15.5}" y2="38" stroke="#a83a2d" opacity=".6"/>`).join("")}
<rect x="6" y="38" width="250" height="92" fill="#e5cf8c" stroke="#a89572" stroke-width="2"/>
<rect x="10" y="46" width="242" height="22" fill="#2d3a42"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="${14 + i * 20}" y="49" width="14" height="16" fill="#8fb4cc" opacity=".8"/>`).join("")}
${[0, 1, 2, 3].map((i) => `<rect x="${26 + i * 56}" y="84" width="34" height="46" fill="#3b3a38"/><rect x="${26 + i * 56}" y="84" width="34" height="10" fill="${["#c0392b", "#2c6fa8", "#f1c40f", "#27ae60"][i]}"/>`).join("")}
<rect x="256" y="30" width="76" height="100" fill="#f2c230" stroke="#a37d00" stroke-width="2"/>
<rect x="262" y="38" width="64" height="36" rx="2" fill="#1f6fb2" stroke="#0e3d66"/>
<text x="294" y="53" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">LUNA</text>
<text x="294" y="66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd54f">PARK</text>
<rect x="268" y="86" width="52" height="44" fill="#c0392b"/><rect x="274" y="92" width="40" height="38" fill="#ffe3a8" opacity=".7"/>`,
);

// Arche d'entrée : piliers rayés, lettres colorées, guirlande d'ampoules
svg(
  "archeLuna",
  260,
  180,
  `
${[10, 214].map((x) => `<rect x="${x}" y="50" width="36" height="130" fill="#f4f4f4" stroke="#444" stroke-width="2"/>
${Array.from({ length: 6 }, (_, i) => `<rect x="${x}" y="${56 + i * 22}" width="36" height="11" fill="#d32f2f"/>`).join("")}
<rect x="${x - 4}" y="44" width="44" height="10" fill="#ffd54f" stroke="#a37d00"/>`).join("")}
<path d="M28,58 Q130,-10 232,58" fill="none" stroke="#1f6fb2" stroke-width="12"/>
<path d="M28,58 Q130,-10 232,58" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>
${"LUNA PARK"
  .split("")
  .map((c, i) => {
    const t = (i + 0.5) / 9,
      x = 28 + 204 * t,
      y = 58 - 136 * t * (1 - t);
    return c === " " ? "" : `<circle cx="${x}" cy="${y - 2}" r="11" fill="${["#e53935", "#fdd835", "#43a047", "#1e88e5", "", "#8e24aa", "#fb8c00", "#e53935", "#43a047"][i]}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 2}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#fff">${c}</text>`;
  })
  .join("")}
${Array.from({ length: 21 }, (_, i) => `<circle cx="${28 + i * 10.2}" cy="${58 - 136 * (i / 20) * (1 - i / 20)}" r="2" fill="#fff59d"/>`).join("")}`,
);

// Stand forain : comptoir, auvent rayé, enseigne ; avec ballons ou vitrine à pop-corn
const standForain = (nom, c1, titre, ballons) =>
  svg(
    nom,
    110,
    150,
    `
${ballons ? [[20, 18, "#e53935"], [38, 8, "#fdd835"], [56, 20, "#43a047"], [74, 10, "#1e88e5"], [90, 22, "#8e24aa"], [48, 30, "#fb8c00"], [30, 32, "#ec407a"]].map(([x, y, c]) => `<line x1="${x}" y1="${y + 10}" x2="55" y2="60" stroke="#888" stroke-width=".8"/><ellipse cx="${x}" cy="${y}" rx="8" ry="10" fill="${c}" stroke="#00000040"/><ellipse cx="${x - 2.5}" cy="${y - 3}" rx="2" ry="3" fill="#fff" opacity=".5"/>`).join("") : ""}
<rect x="10" y="56" width="4" height="94" fill="#6d4c41"/><rect x="96" y="56" width="4" height="94" fill="#6d4c41"/>
<rect x="14" y="70" width="82" height="80" fill="#fff3d6" stroke="#8d6e63" stroke-width="1.5"/>
<rect x="18" y="92" width="74" height="34" fill="${ballons ? "#ffe3a8" : "#fff8e1"}" stroke="#8d6e63"/>
${ballons ? "" : `<polygon points="30,126 36,104 74,104 80,126" fill="#f6d65a" stroke="#c9a227"/><circle cx="44" cy="102" r="5" fill="#fff"/><circle cx="56" cy="99" r="6" fill="#fffaf0"/><circle cx="68" cy="102" r="5" fill="#fff"/>`}
<rect x="8" y="126" width="94" height="8" fill="#8d6e63" stroke="#5d4037"/>
${Array.from({ length: 8 }, (_, i) => `<path d="M${6 + i * 12.25},58 h12.25 l${i < 4 ? 1 : -1},16 h-12.25 Z" fill="${i % 2 ? "#fff" : c1}" stroke="#00000033" stroke-width=".6"/>`).join("")}
<rect x="24" y="76" width="62" height="14" rx="2" fill="${c1}" stroke="#fff"/>
<text x="55" y="86.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">${titre}</text>`,
  );
standForain("standBallons", "#1e88e5", "BALLONS", true);
standForain("standPopcorn", "#d32f2f", "POP-CORN", false);

// ---------- Corniche ----------
// Garde-corps blanc à montants courbes (tuile de 120 px, un montant tous les 20 px)
svg(
  "gardeCorps",
  120,
  44,
  `
<g fill="none" stroke-linecap="round">
${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 20 + 10},44 L${i * 20 + 10},20 Q${i * 20 + 10},8 ${i * 20 + 20},8" stroke="#8d9aa3" stroke-width="5"/>`).join("")}
<line x1="0" y1="8" x2="120" y2="8" stroke="#8d9aa3" stroke-width="5"/><line x1="0" y1="34" x2="120" y2="34" stroke="#8d9aa3" stroke-width="4"/>
${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 20 + 10},44 L${i * 20 + 10},20 Q${i * 20 + 10},8 ${i * 20 + 20},8" stroke="#fafafa" stroke-width="2.6"/>`).join("")}
<line x1="0" y1="8" x2="120" y2="8" stroke="#fafafa" stroke-width="2.4"/><line x1="0" y1="34" x2="120" y2="34" stroke="#fafafa" stroke-width="2"/>
</g>`,
);

// Rochers du bord de mer avec écume (tuile de 400 px)
svg(
  "rochers",
  400,
  40,
  `
${[[30, 26, 30, 13, "#b5ab97"], [80, 30, 26, 10, "#a39a86"], [130, 24, 34, 15, "#bdb39f"], [190, 29, 28, 11, "#9d9480"], [245, 25, 32, 14, "#b5ab97"], [300, 29, 26, 10, "#a39a86"], [352, 25, 32, 14, "#bdb39f"]]
  .map(([x, y, rx, ry, c]) => `<ellipse cx="${x}" cy="${y + 3}" rx="${rx}" ry="${ry}" fill="#00000030"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="#6f6857"/><ellipse cx="${x - rx * 0.3}" cy="${y - ry * 0.35}" rx="${rx * 0.45}" ry="${ry * 0.3}" fill="#fff" opacity=".25"/>`)
  .join("")}
<rect x="0" y="34" width="400" height="6" fill="#7b6f5c"/>
${Array.from({ length: 20 }, (_, i) => `<ellipse cx="${10 + i * 20}" cy="${33 + (i % 2) * 2}" rx="9" ry="2.4" fill="#fff" opacity=".7"/>`).join("")}`,
);

// Lampadaire de promenade : fût noir, bras courbe, lanterne
svg(
  "lampeCorniche",
  56,
  220,
  `
<rect x="18" y="198" width="14" height="22" fill="#2a2f35"/><rect x="14" y="186" width="22" height="14" rx="3" fill="#3a4148"/>
<rect x="22" y="30" width="5" height="160" fill="#2a2f35"/><rect x="20" y="150" width="9" height="4" fill="#888"/>
<path d="M24,36 Q24,6 44,8" fill="none" stroke="#2a2f35" stroke-width="4"/>
<path d="M30,6 L52,6 L48,24 L34,24 Z" fill="#2a2f35"/><rect x="35" y="22" width="12" height="4" fill="#fff4b0"/>`,
);

// Banc en bois sur pieds en béton
svg(
  "banc",
  80,
  44,
  `
<rect x="6" y="24" width="8" height="20" fill="#b9b2a0" stroke="#8d8778"/><rect x="66" y="24" width="8" height="20" fill="#b9b2a0" stroke="#8d8778"/>
<rect x="2" y="22" width="76" height="6" fill="#8d6e63" stroke="#5d4037"/><rect x="2" y="12" width="76" height="5" fill="#8d6e63" stroke="#5d4037"/><rect x="4" y="2" width="72" height="5" fill="#8d6e63" stroke="#5d4037"/>`,
);

// Poubelle verte à couvercle blanc
svg(
  "poubelle",
  26,
  38,
  `<rect x="4" y="8" width="18" height="30" rx="2" fill="#3f9a5a" stroke="#1e5e33"/><rect x="2" y="3" width="22" height="7" rx="3" fill="#f0f0f0" stroke="#999"/>`,
);

// Palmier Washingtonia : fût fin, couronne dense, jupe de palmes sèches
svg(
  "washingtonia",
  130,
  240,
  `
<path d="M62,240 Q66,150 64,80 L70,80 Q72,150 70,240 Z" fill="#8a6a50" stroke="#5d4636"/>
${[200, 170, 140, 110].map((y) => `<line x1="63" y1="${y}" x2="70" y2="${y}" stroke="#5d4636"/>`).join("")}
<path d="M58,78 Q54,100 50,112 L84,112 Q78,100 74,78 Z" fill="#8c7a5a" stroke="#5d4636"/>
${Array.from({ length: 16 }, (_, i) => {
    const a = -170 + i * 22;
    return `<path transform="translate(66,76) rotate(${a})" d="M0,0 Q22,-20 52,-6 Q54,6 44,18 Q24,0 0,0 Z" fill="${i % 2 ? "#2e7d32" : "#43a047"}" stroke="#1b5e20" stroke-width=".8"/>`;
  }).join("")}
<circle cx="66" cy="76" r="7" fill="#2e7d32"/>`,
);
