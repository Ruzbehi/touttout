// Sprites du Downtown (3/3) : souk de Beyrouth (immeubles de pierre et boutiques de luxe, arcades, enseignes, cinéma, mosquées).

const fenetreArquee = (x, y, w, h, fond = "#34444d") =>
  `<path d="M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h} Z" fill="${fond}" stroke="#6b5636" stroke-width="1.6"/><line x1="${x + w / 2}" y1="${y + 2}" x2="${x + w / 2}" y2="${y + h}" stroke="#6b5636"/><path d="M${x + 2},${y + w / 2} Q${x + 3},${y + 5} ${x + w * 0.4},${y + 3}" fill="none" stroke="#fff" stroke-opacity=".3"/>`;

// Garde-corps de fer forgé noir : lisse, barreaux, volutes ; x0..x1 à la hauteur y
const fer = (x0, x1, y) => {
  let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#16161a" stroke-width="2"/><line x1="${x0}" y1="${y + 12}" x2="${x1}" y2="${y + 12}" stroke="#16161a" stroke-width="2"/>`;
  for (let x = x0 + 3; x < x1; x += 6) s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="#16161a" stroke-width="1"/>`;
  for (let x = x0 + 8; x < x1 - 8; x += 18) s += `<circle cx="${x}" cy="${y + 6}" r="3.4" fill="none" stroke="#16161a" stroke-width="1.2"/>`;
  return s;
};

// Immeuble de pierre ocre du souk : fenêtres en arc, balcons de fer forgé, loggia, boutique de luxe au rez-de-chaussée
// o = { pierre, pierre2, enseigne (texte du magasin), cEnseigne, loggia (étage de la loggia), volets }
function immeubleSouk(nom, w, etages, o) {
  const hRdc = 78,
    h = hRdc + etages * 54 + 18,
    baies = Math.max(3, Math.round((w - 20) / 38)),
    bw = (w - 20) / baies;
  let s = `<defs><linearGradient id="pi" x1="0" x2="1"><stop offset="0" stop-color="${o.pierre}"/><stop offset="1" stop-color="${o.pierre2}"/></linearGradient>
<linearGradient id="vi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8"/><stop offset="1" stop-color="#e9a95b"/></linearGradient></defs>
<rect x="0" y="12" width="${w}" height="${h - 12}" fill="url(#pi)"/>
${Array.from({ length: Math.floor(h / 9) }, (_, i) => `<line x1="0" y1="${14 + i * 9}" x2="${w}" y2="${14 + i * 9}" stroke="#000" stroke-opacity=".06"/>`).join("")}
<rect x="-3" y="6" width="${w + 6}" height="8" fill="${o.pierre}" stroke="#8a7550"/>
<rect x="-5" y="0" width="${w + 10}" height="7" fill="${o.pierre2}" stroke="#8a7550"/>
${Array.from({ length: Math.round(w / 9) }, (_, i) => `<rect x="${i * 9 + 1}" y="14" width="5" height="5" fill="#8a7550" opacity=".6"/>`).join("")}
<rect x="0" y="12" width="5" height="${h - 12}" fill="#fff" opacity=".13"/><rect x="${w - 8}" y="12" width="8" height="${h - 12}" fill="#000" opacity=".12"/>`;
  for (let f = 0; f < etages; f++) {
    const y = 20 + f * 54;
    s += `<rect x="-2" y="${y + 48}" width="${w + 4}" height="6" fill="${o.pierre}" stroke="#8a7550" stroke-width=".8"/>`;
    if (o.loggia === f) {
      const n = Math.floor((w - 40) / 22);
      s += `<rect x="16" y="${y + 6}" width="${w - 32}" height="42" fill="#2a3338"/>`;
      for (let i = 0; i < n; i++) {
        const x = 20 + i * ((w - 40) / n);
        s += `<path d="M${x},${y + 46} V${y + 20} A${(w - 40) / n / 2 - 1},12 0 0 1 ${x + (w - 40) / n - 2},${y + 20} V${y + 46}" fill="#46585f" stroke="${o.pierre}" stroke-width="4"/>`;
      }
      s += fer(16, w - 16, y + 36);
      continue;
    }
    for (let b = 0; b < baies; b++) {
      const x = 10 + b * bw + bw * 0.2;
      s += fenetreArquee(x, y + 10, bw * 0.6, 34);
      if (o.volets && (b + f) % 2 === 0) s += `<rect x="${x - 5}" y="${y + 20}" width="5" height="24" fill="#8b5a2b"/><rect x="${x + bw * 0.6}" y="${y + 20}" width="5" height="24" fill="#8b5a2b"/>`;
    }
    if (f % 2 === 0) s += fer(6, w - 6, y + 34);
    else s += `<rect x="4" y="${y + 40}" width="${w - 8}" height="4" fill="${o.pierre}" stroke="#8a7550" stroke-width=".7"/>`;
  }
  const y0 = h - hRdc;
  s += `<rect x="0" y="${y0}" width="${w}" height="${hRdc}" fill="${o.pierre2}"/><rect x="0" y="${y0 - 2}" width="${w}" height="5" fill="${o.pierre}" stroke="#8a7550" stroke-width=".8"/>
<rect x="10" y="${y0 + 14}" width="${w - 20}" height="${hRdc - 14}" fill="#17171b" stroke="#c9a227" stroke-width="1"/>
<rect x="18" y="${y0 + 32}" width="${w - 36}" height="${hRdc - 32}" fill="url(#vi)" stroke="#6b4b1c"/>
<ellipse cx="${w / 2 - 22}" cy="${h - 38}" rx="7" ry="24" fill="#2c2c30" opacity=".75"/><circle cx="${w / 2 - 22}" cy="${h - 64}" r="5" fill="#2c2c30" opacity=".75"/>
<ellipse cx="${w / 2 + 22}" cy="${h - 36}" rx="8" ry="22" fill="#6b1a26" opacity=".7"/><circle cx="${w / 2 + 22}" cy="${h - 60}" r="5" fill="#2c2c30" opacity=".7"/>
<text x="${w / 2}" y="${y0 + 27}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="${o.enseigne.length > 8 ? 11 : 14}" letter-spacing="3" fill="${o.cEnseigne || "#e6c36a"}">${o.enseigne}</text>`;
  svg(nom, w, h, s);
}

const PIERRES = [
  ["#dcc08a", "#c4a46c"],
  ["#e3cfa6", "#c9b184"],
  ["#d1b07a", "#b7955d"],
  ["#e8d4ae", "#cfb78a"],
];
immeubleSouk("soukDior", 210, 5, { pierre: PIERRES[0][0], pierre2: PIERRES[0][1], enseigne: "DIOR", cEnseigne: "#fff", loggia: 2, volets: true });
immeubleSouk("soukFendi", 190, 4, { pierre: PIERRES[1][0], pierre2: PIERRES[1][1], enseigne: "FENDI", cEnseigne: "#e8c050", volets: true });
immeubleSouk("soukValentino", 200, 5, { pierre: PIERRES[2][0], pierre2: PIERRES[2][1], enseigne: "VALENTINO", cEnseigne: "#e6c36a", loggia: 1 });
immeubleSouk("soukBulgari", 180, 4, { pierre: PIERRES[3][0], pierre2: PIERRES[3][1], enseigne: "BVLGARI", cEnseigne: "#f2e2b0", volets: true });
immeubleSouk("soukCartier", 220, 4, { pierre: PIERRES[0][0], pierre2: PIERRES[2][1], enseigne: "CARTIER", cEnseigne: "#d9344a", loggia: 2 });
immeubleSouk("soukGucci", 190, 5, { pierre: PIERRES[1][0], pierre2: PIERRES[0][1], enseigne: "GUCCI", cEnseigne: "#2f8f5b", volets: true });

// Arcades du souk : arcs en ogive blancs, lames de bois sombres, boutiques vitrées sous les piliers, verrière
svg(
  "arcadesSouk",
  690,
  270,
  (() => {
    const n = 7,
      bw = 690 / n,
      noms = ["ZAHAR", "MODA", "ZAHAR", "KIDS", "OPTIC", "ZAHAR", "MODA"];
    let s = `<defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d2"/><stop offset="1" stop-color="#f1c98a"/></linearGradient>
<pattern id="lm" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="4" height="10" fill="#5a4234"/><rect x="4" width="3" height="10" fill="#2b1f18"/></pattern></defs>
<rect x="0" y="0" width="690" height="270" fill="#d9d2bf"/>
<rect x="0" y="0" width="690" height="150" fill="url(#lm)"/>
<rect x="0" y="0" width="690" height="12" fill="#f4f1ea" stroke="#b9b29c"/>`;
    for (let i = 0; i < n; i++) {
      const x = i * bw;
      s += `<path d="M${x},150 Q${x + 4},40 ${x + bw / 2},10 Q${x + bw - 4},40 ${x + bw},150 L${x + bw - 12},150 Q${x + bw - 16},52 ${x + bw / 2},24 Q${x + 16},52 ${x + 12},150 Z" fill="#f6f3ec" stroke="#aaa391"/>
<path d="M${x + 12},150 Q${x + 16},52 ${x + bw / 2},24 Q${x + bw - 16},52 ${x + bw - 12},150 Z" fill="#cfc8b6" opacity=".25"/>
<rect x="${x + 12}" y="${150}" width="${bw - 24}" height="14" fill="#2f2924"/>
<rect x="${x + 16}" y="166" width="${bw - 32}" height="100" fill="url(#gl)" stroke="#5a4a3a" stroke-width="1.6"/>
<rect x="${x + 18}" y="150" width="${bw - 36}" height="14" fill="#1d6fb8"/><text x="${x + bw / 2}" y="161" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff" letter-spacing="1">${noms[i]}</text>
<ellipse cx="${x + bw * 0.3}" cy="236" rx="6" ry="20" fill="#3a3a40" opacity=".7"/><circle cx="${x + bw * 0.3}" cy="212" r="5" fill="#3a3a40" opacity=".7"/>
<ellipse cx="${x + bw * 0.7}" cy="238" rx="6" ry="18" fill="${i % 2 ? "#c0392b" : "#2c6fa8"}" opacity=".75"/><circle cx="${x + bw * 0.7}" cy="216" r="5" fill="#3a3a40" opacity=".7"/>`;
    }
    for (let i = 0; i <= n; i++) s += `<rect x="${i * bw - 7}" y="140" width="14" height="130" fill="#b39b78" stroke="#7d6a4a"/><rect x="${i * bw - 7}" y="140" width="5" height="130" fill="#fff" opacity=".18"/>`;
    s += `<rect x="0" y="262" width="690" height="8" fill="#8f8a7a"/>`;
    return s;
  })(),
);

// Lettres « I ♥ Beirut » en volumes colorés sur leur estrade
svg(
  "iLoveBeirut",
  560,
  150,
  (() => {
    const L = (corps, c) => `<g transform="translate(5,6)" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="16" stroke-linecap="butt">${corps}</g><g fill="none" stroke="${c}" stroke-width="16" stroke-linecap="butt">${corps}</g>`;
    return `
<rect x="4" y="124" width="552" height="14" fill="#8e8e8a" stroke="#5a5a56"/><rect x="4" y="124" width="552" height="3" fill="#c9c9c3"/>
${L(`<line x1="34" y1="28" x2="34" y2="122"/>`, "#e0242c")}
<path transform="translate(7,6)" d="M122,58 C110,22 68,38 82,76 C90,96 112,112 122,120 C132,112 154,96 162,76 C176,38 134,22 122,58 Z" fill="#000" opacity=".3"/>
<path d="M112,54 C100,18 58,34 72,72 C80,92 102,108 112,116 C122,108 144,92 152,72 C166,34 124,18 112,54 Z" fill="#e0242c" stroke="#a5161d" stroke-width="2"/>
<path d="M84,40 C90,32 100,32 104,40" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>
${L(`<line x1="206" y1="28" x2="206" y2="122"/><path d="M206,36 H230 Q248,36 248,54 Q248,72 230,74 H206 M230,74 Q250,74 250,98 Q250,122 230,122 H206"/>`, "#e0242c")}
${L(`<path d="M342,96 A22,22 0 1 0 337,113"/><line x1="298" y1="96" x2="342" y2="96" stroke-width="9"/>`, "#2f86d9")}
${L(`<line x1="382" y1="70" x2="382" y2="122"/>`, "#b0306a")}<circle cx="382" cy="46" r="12" fill="#d9467f" stroke="#7d1d4a"/>
${L(`<line x1="420" y1="70" x2="420" y2="122"/><path d="M420,86 Q424,70 446,72"/>`, "#f07f1c")}
${L(`<path d="M470,68 V100 Q470,122 492,122 Q514,122 514,100 V68"/>`, "#c8307a")}
${L(`<line x1="544" y1="38" x2="544" y2="108"/><line x1="528" y1="74" x2="554" y2="74"/><path d="M544,108 Q544,122 556,122"/>`, "#1fb0b0")}`;
  })(),
);

// Hammam ottoman en pierre dorée, dôme bas et niche en arc (derrière les lettres)
svg(
  "hammam",
  240,
  200,
  `
<defs><linearGradient id="ps" x1="0" x2="1"><stop offset="0" stop-color="#d1b277"/><stop offset="1" stop-color="#b4935a"/></linearGradient></defs>
<path d="M30,100 Q120,-4 210,100 Z" fill="#cdb585" stroke="#8c7344"/><path d="M60,92 Q120,20 180,92" fill="none" stroke="#a88c58" opacity=".6"/>
<rect x="20" y="100" width="200" height="100" fill="url(#ps)" stroke="#8c7344"/>
${Array.from({ length: 9 }, (_, r) => `<line x1="20" y1="${108 + r * 11}" x2="220" y2="${108 + r * 11}" stroke="#7b6232" stroke-opacity=".28"/>${Array.from({ length: 10 }, (_, c) => `<line x1="${20 + c * 22 + (r % 2) * 11}" y1="${108 + r * 11}" x2="${20 + c * 22 + (r % 2) * 11}" y2="${119 + r * 11}" stroke="#7b6232" stroke-opacity=".22"/>`).join("")}`).join("")}
<path d="M70,200 V140 Q70,108 120,108 Q170,108 170,140 V200 Z" fill="#a8864d" stroke="#6e5530"/><path d="M82,200 V144 Q82,120 120,120 Q158,120 158,144 V200 Z" fill="#8c6c3a"/>
<rect x="20" y="96" width="200" height="8" fill="#e0c892" stroke="#8c7344"/>`,
);

// Minaret de grès : fût, deux balcons, coiffe conique et croissant
const minaret = (nom, w, h, c1, c2) =>
  svg(
    nom,
    w,
    h,
    `
<defs><linearGradient id="fu" x1="0" x2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".5" stop-color="#f1e6c9"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
<polygon points="${w * 0.1},${h * 0.2} ${w * 0.5},0 ${w * 0.9},${h * 0.2}" fill="#d9c9a0" stroke="#8c7344" transform="translate(0,${h * 0.06})"/>
<path d="M${w * 0.5},${h * 0.06} v-10" stroke="#8c7344" stroke-width="1.6"/><circle cx="${w * 0.5}" cy="${h * 0.06 - 12}" r="3" fill="none" stroke="#b08d2e"/>
<rect x="${w * 0.16}" y="${h * 0.26}" width="${w * 0.68}" height="${h * 0.74}" fill="url(#fu)" stroke="#8c7344"/>
<rect x="${w * 0.04}" y="${h * 0.2}" width="${w * 0.92}" height="${h * 0.04}" fill="#e6d6ad" stroke="#8c7344"/><rect x="${w * 0.04}" y="${h * 0.24}" width="${w * 0.92}" height="${h * 0.02}" fill="#8c7344"/>
<rect x="${w * 0.04}" y="${h * 0.56}" width="${w * 0.92}" height="${h * 0.03}" fill="#e6d6ad" stroke="#8c7344"/>
${[0.3, 0.38, 0.46, 0.66, 0.76].map((y) => `<path d="M${w * 0.4},${h * (y + 0.05)} v-${h * 0.04} q${w * 0.1},-${w * 0.18} ${w * 0.2},0 v${h * 0.04} z" fill="#4a3c28"/>`).join("")}`,
  );
minaret("minaret", 62, 340, "#d3c29a", "#b5a278");
minaret("minaretFin", 46, 300, "#d8c9a2", "#bda980");

// Mosquée de grès : coupole centrale et petites coupoles, fenêtres en arc, minaret accolé
svg(
  "mosqueeSouk",
  340,
  260,
  `
<defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#dcc999"/><stop offset="1" stop-color="#bda371"/></linearGradient><radialGradient id="co" cx=".35" cy=".3"><stop offset="0" stop-color="#f5ecd3"/><stop offset="1" stop-color="#cdb98b"/></radialGradient></defs>
<rect x="24" y="116" width="216" height="144" fill="url(#gr)" stroke="#8c7344"/>
<path d="M60,116 A60,66 0 0 1 180,116 Z" fill="url(#co)" stroke="#8c7344"/><rect x="116" y="38" width="8" height="14" fill="#b08d2e"/>
<path d="M24,116 A28,26 0 0 1 80,116 Z" fill="url(#co)" stroke="#8c7344"/><path d="M160,116 A28,26 0 0 1 216,116 Z" fill="url(#co)" stroke="#8c7344"/>
<rect x="20" y="112" width="224" height="8" fill="#ecdcae" stroke="#8c7344"/>
${[44, 88, 132, 176, 200].map((x) => `<path d="M${x},196 V158 q0,-22 14,-22 q14,0 14,22 V196 Z" fill="#46564f" stroke="#6b5636" stroke-width="2"/>`).join("")}
<path d="M96,260 V214 q0,-26 20,-26 q20,0 20,26 V260 Z" fill="#6f553a" stroke="#4b381f" stroke-width="2"/>
<rect x="240" y="60" width="44" height="200" fill="url(#gr)" stroke="#8c7344"/><rect x="236" y="56" width="52" height="8" fill="#ecdcae" stroke="#8c7344"/>
<polygon points="238,56 262,6 286,56" fill="#d9c9a0" stroke="#8c7344"/><circle cx="262" cy="2" r="3" fill="none" stroke="#b08d2e"/>
<rect x="236" y="110" width="52" height="6" fill="#ecdcae" stroke="#8c7344"/>`,
);

// Cinéma moderne du souk : volume de lames métalliques, hall vitré, enseigne lumineuse, affiches
svg(
  "cinemaSouk",
  380,
  260,
  `
<defs><linearGradient id="la" x1="0" x2="1"><stop offset="0" stop-color="#d4c3a0"/><stop offset="1" stop-color="#a99a78"/></linearGradient>
<linearGradient id="ve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a4a"/><stop offset="1" stop-color="#101822"/></linearGradient></defs>
<polygon points="0,260 0,40 150,10 150,260" fill="url(#la)" stroke="#6e6246"/>
${Array.from({ length: 24 }, (_, i) => `<line x1="${i * 6.25}" y1="${40 - i * 1.2}" x2="${i * 6.25}" y2="260" stroke="#6e6246" stroke-opacity=".45"/>`).join("")}
<polygon points="0,40 150,10 150,26 0,56" fill="#8f8266" opacity=".6"/>
<rect x="150" y="70" width="230" height="190" fill="#e9e4d8" stroke="#9b947f"/>
<rect x="162" y="140" width="210" height="112" fill="url(#ve)" stroke="#111" stroke-width="2"/>
${Array.from({ length: 7 }, (_, i) => `<rect x="${166 + i * 30}" y="144" width="26" height="104" fill="#ffd9a0" opacity="${0.14 + (i % 3) * 0.08}"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<rect x="${160 + i * 26}" y="140" width="3" height="112" fill="#111"/>`).join("")}
<rect x="158" y="84" width="214" height="40" fill="#111319" stroke="#d9262c" stroke-width="2"/>
<text x="265" y="112" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="26" letter-spacing="3" fill="#ff3b4a">CINEMA CITY</text>
<text x="265" y="112" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="26" letter-spacing="3" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8">CINEMA CITY</text>
${Array.from({ length: 20 }, (_, i) => `<circle cx="${162 + i * 10.4}" cy="${i % 2 ? 88 : 120}" r="1.8" fill="#ffe08a"/>`).join("")}
${[["#c0392b", "#f1c40f"], ["#1f56b3", "#7ed6df"], ["#2e7d32", "#f9e79f"], ["#8e44ad", "#f8c291"], ["#e67e22", "#2c3e50"]].map(([a, b], i) => `<rect x="${172 + i * 38}" y="${152}" width="30" height="44" fill="${a}" stroke="#fff" stroke-width="1.4"/><circle cx="${187 + i * 38}" cy="172" r="8" fill="${b}"/><rect x="${176 + i * 38}" y="186" width="22" height="6" fill="${b}" opacity=".8"/>`).join("")}
<rect x="150" y="256" width="230" height="4" fill="#7d7869"/>`,
);

// Lampadaire de style ancien, fût noir et lanterne dorée
svg(
  "lampeSouk",
  44,
  200,
  `
<rect x="16" y="182" width="12" height="18" fill="#17171a"/><rect x="12" y="172" width="20" height="12" fill="#26262b"/>
<rect x="20" y="40" width="4" height="134" fill="#17171a"/>
<path d="M22,58 Q4,52 6,34 M22,58 Q40,52 38,34" fill="none" stroke="#17171a" stroke-width="3"/>
<g fill="#ffe6a0" stroke="#17171a" stroke-width="2"><rect x="0" y="14" width="12" height="20" rx="3"/><rect x="32" y="14" width="12" height="20" rx="3"/></g>
<path d="M-2,14 L6,6 L14,14 M30,14 L38,6 L46,14" fill="#17171a"/>`,
);
