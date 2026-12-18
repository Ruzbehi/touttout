// Sprite de l'Œuf (Beyrouth) : ancien cinéma City Centre éventré pendant la guerre, squelette de béton aux étages ouverts sous une coque ovale.

const colonne = (x, y0, y1, w, i) =>
  `<rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="#b8ab94" stroke="#6e6452"/><rect x="${x}" y="${y0}" width="${w * 0.3}" height="${y1 - y0}" fill="#fff" opacity=".16"/><rect x="${x + w * 0.76}" y="${y0}" width="${w * 0.24}" height="${y1 - y0}" fill="#000" opacity=".13"/>` +
  (i % 3 === 0 ? `<rect x="${x + 2}" y="${y0 + (y1 - y0) * 0.4}" width="${w - 4}" height="${(y1 - y0) * 0.22}" fill="${["#b8483a", "#4a8f94", "#d8d0c0"][i % 3 === 0 ? (i / 3) % 3 : 0]}" opacity=".7"/>` : "") +
  `<line x1="${x + w / 2}" y1="${y0}" x2="${x + w / 2 + (i % 2 ? 3 : -3)}" y2="${y0 - 6}" stroke="#4a3f33" stroke-width="1.4"/>`;

const dalle = (x0, x1, y) =>
  `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="13" fill="#a99e88" stroke="#6e6452"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="3.4" fill="#d3c9b2"/><rect x="${x0}" y="${y + 9}" width="${x1 - x0}" height="4" fill="#000" opacity=".2"/>` +
  Array.from({ length: Math.floor((x1 - x0) / 38) }, (_, i) => `<line x1="${x0 + 10 + i * 38}" y1="${y + 13}" x2="${x0 + 12 + i * 38}" y2="${y + 21 + (i % 3) * 3}" stroke="#4a3f33" stroke-width="1.2"/>`).join("") +
  `<path d="M${x0},${y + 4} l-10,-3 M${x0},${y + 9} l-8,4 M${x1},${y + 4} l10,-3 M${x1},${y + 9} l8,4" stroke="#4a3f33" stroke-width="1.4"/>`;

svg(
  "oeuf",
  470,
  400,
  `
${[[34, 128, 18], [104, 128, 20], [184, 128, 18], [262, 128, 22], [352, 128, 18], [424, 128, 20]].map(([x, y, w], i) => colonne(x, y + 12, 226, w, i + 1)).join("")}
<rect x="262" y="160" width="86" height="52" fill="#c4904c" stroke="#6e5232"/>${Array.from({ length: 5 }, (_, i) => `<line x1="262" y1="${170 + i * 10}" x2="348" y2="${170 + i * 10}" stroke="#7a5a30"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<line x1="${276 + i * 14}" y1="160" x2="${276 + i * 14}" y2="212" stroke="#7a5a30"/>`).join("")}
${Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 7}" y1="${210 - i * 3}" x2="${96 + i * 7}" y2="${210 - i * 3}" stroke="#6e6452" stroke-width="1.6"/>`).join("")}
${dalle(14, 456, 226)}
${[[14, 226, 20], [92, 226, 20], [172, 226, 20], [252, 226, 22], [334, 226, 20], [414, 226, 22]].map(([x, y, w], i) => colonne(x, y + 13, 312, w, i + 2)).join("")}
<rect x="304" y="262" width="60" height="40" fill="#b86a4a" opacity=".85" stroke="#6e4a32"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${306 + i * 10}" y1="302" x2="${316 + i * 10}" y2="${262 + (i % 2) * 6}" stroke="#6e4a32"/>`).join("")}
${dalle(0, 470, 312)}
${[[8, 20], [66, 24], [138, 22], [212, 24], [286, 22], [362, 24], [438, 22]].map(([x, w], i) => colonne(x, 325, 400, w, i + 1)).join("")}
<path fill-rule="evenodd" d="M44,140 Q22,66 112,32 Q232,-2 350,22 Q448,44 452,140 Z M96,76 h156 v46 h-156 Z M270,68 h118 v46 h-118 Z M398,78 q18,6 22,34 h-22 Z" fill="#c4aa84" stroke="#6e5a3c" stroke-width="2"/>
<path d="M44,140 Q22,66 112,32 Q232,-2 350,22 Q448,44 452,140" fill="none" stroke="#e0cca0" stroke-width="3" opacity=".7"/>
<rect x="96" y="122" width="292" height="6" fill="#8a7658"/><rect x="252" y="76" width="18" height="48" fill="#b8ab94" stroke="#6e6452"/><rect x="388" y="70" width="12" height="52" fill="#b8ab94" stroke="#6e6452"/>
<path d="M114,104 h136 M274,98 h112" stroke="#7a5a3a" stroke-width="3" opacity=".7"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${112 + i * 11}" y1="116" x2="${112 + i * 11}" y2="104" stroke="#7a5a3a" opacity=".6"/>`).join("")}
<text x="316" y="52" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#5c4f3c" opacity=".75">الثورة</text>
${[70, 130, 200, 280, 340, 404].map((x, i) => `<path d="M${x},${22 + Math.abs(x - 240) * 0.16} l${i % 2 ? 4 : -4},-12 M${x + 8},${20 + Math.abs(x - 232) * 0.16} l${i % 2 ? -3 : 5},-9" stroke="#3d342a" stroke-width="1.4" fill="none"/>`).join("")}
${dalle(30, 446, 140)}
<path d="M16,396 H454" stroke="#8a4a3a" stroke-width="2"/><path d="M0,360 H470" stroke="#8a4a3a" stroke-width="2.4"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 58}" y="352" width="4" height="48" fill="#8a4a3a"/>`).join("")}${Array.from({ length: 78 }, (_, i) => `<line x1="${i * 6}" y1="362" x2="${i * 6 + 8}" y2="394" stroke="#8a4a3a" stroke-opacity=".22"/>`).join("")}`,
);
