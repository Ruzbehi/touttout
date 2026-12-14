// Sprites de la route de l'aéroport (Tariq el Matar) : lampadaires, bannières, horizon, stade, portique, panneaux.

// Lampadaire à bras courbe (le drapeau s'accroche à x = 13)
svg(
  "poteau",
  100,
  300,
  `
<defs><linearGradient id="pt" x1="0" x2="1"><stop offset="0" stop-color="#cfd8dc"/><stop offset="1" stop-color="#78909c"/></linearGradient></defs>
<rect x="8" y="16" width="5" height="284" fill="url(#pt)" stroke="#455a64"/>
<path d="M10.5,22 Q10,3 50,3 Q72,3 86,11" fill="none" stroke="#546e7a" stroke-width="4" stroke-linecap="round"/>
<rect x="80" y="8" width="20" height="8" rx="3" fill="#90a4ae" stroke="#37474f" stroke-width="1.5"/>
<rect x="84" y="15" width="12" height="3" fill="#fff59d"/>
<rect x="4" y="280" width="13" height="20" fill="#78909c" stroke="#455a64"/>`,
);

// Bannière libanaise verticale : rouge, blanc avec cèdre, rouge
svg(
  "banLiban",
  36,
  100,
  `
<defs><linearGradient id="pli" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".3" stop-color="#000" stop-opacity=".16"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient></defs>
<rect x="1" y="1" width="34" height="98" fill="#fff"/>
<rect x="1" y="1" width="34" height="26" fill="#d32f2f"/><rect x="1" y="73" width="34" height="26" fill="#d32f2f"/>
<rect x="17" y="58" width="3" height="8" fill="#5d4037"/>
<g fill="#2e7d32"><polygon points="18.5,30 13,41 24,41"/><polygon points="18.5,37 11,50 26,50"/><polygon points="18.5,45 9,59 28,59"/></g>
<rect x="1" y="1" width="34" height="98" fill="url(#pli)" stroke="#222" stroke-width="1.8"/>`,
);

// Bannière jaune (emblème vert simplifié)
svg(
  "banJaune",
  36,
  100,
  `
<defs><linearGradient id="pja" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".3" stop-color="#000" stop-opacity=".16"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient></defs>
<rect x="1" y="1" width="34" height="98" fill="#f9d423"/>
<circle cx="18" cy="34" r="5" fill="#2e7d32"/>
<path d="M9,66 Q18,40 27,66" fill="none" stroke="#2e7d32" stroke-width="3.5"/>
<rect x="9" y="72" width="18" height="3.5" fill="#2e7d32"/><rect x="12" y="79" width="12" height="3" fill="#2e7d32"/>
<rect x="1" y="1" width="34" height="98" fill="url(#pja)" stroke="#222" stroke-width="1.8"/>`,
);

// Bannière vert lime
svg(
  "banVerte",
  36,
  100,
  `
<defs><linearGradient id="pve" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".3" stop-color="#000" stop-opacity=".16"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient></defs>
<rect x="1" y="1" width="34" height="98" fill="#a6c93a"/>
<circle cx="18" cy="40" r="9" fill="none" stroke="#1b5e20" stroke-width="2.5"/>
<circle cx="18" cy="40" r="3" fill="#1b5e20"/>
<rect x="8" y="64" width="20" height="3" fill="#1b5e20"/><rect x="11" y="71" width="14" height="3" fill="#1b5e20"/>
<rect x="1" y="1" width="34" height="98" fill="url(#pve)" stroke="#222" stroke-width="1.8"/>`,
);

// Collines lointaines dans la brume (se répète sans coupure : même hauteur aux deux bords)
svg(
  "collines",
  900,
  150,
  `
<path d="M0,100 Q90,40 210,78 T430,60 T660,84 T900,100 L900,150 L0,150 Z" fill="#aab6bb" opacity=".8"/>
<path d="M0,118 Q120,78 260,104 T520,92 T760,110 T900,118 L900,150 L0,150 Z" fill="#b9c3c7" opacity=".9"/>`,
);

// Ville lointaine : immeubles beiges dans la brume
svg(
  "villeLoin",
  900,
  110,
  `
<rect x="0" y="80" width="900" height="30" fill="#bfc4c2"/>
${[60, 82, 50, 96, 70, 56, 88, 66, 92, 52, 76, 62, 84, 58, 90, 68, 54, 80]
  .map(
    (h, k) =>
      `<rect x="${k * 50 + 2}" y="${110 - h}" width="44" height="${h}" fill="${k % 3 ? "#c9ccc7" : "#d6d0c0"}" stroke="#a5aaa6"/>
   <rect x="${k * 50 + 8}" y="${116 - h}" width="32" height="3" fill="#9aa3a6" opacity=".5"/>
   <rect x="${k * 50 + 8}" y="${126 - h}" width="32" height="3" fill="#9aa3a6" opacity=".5"/>`,
  )
  .join("")}`,
);

// Treillis de la tour d'éclairage penchée (deux montants + croisillons)
function treillisStade() {
  const A = (t) => [225 + 95 * t, 310 - 270 * t],
    B = (t) => [250 + 87 * t, 310 - 270 * t];
  let s = `<line x1="225" y1="310" x2="320" y2="40" stroke-width="3"/><line x1="250" y1="310" x2="337" y2="40" stroke-width="3"/>`;
  for (let i = 0; i < 9; i++) {
    const [a0x, a0y] = A(i / 9),
      [a1x, a1y] = A((i + 1) / 9),
      [b0x, b0y] = B(i / 9),
      [b1x, b1y] = B((i + 1) / 9);
    s += `<line x1="${a0x}" y1="${a0y}" x2="${b0x}" y2="${b0y}"/><line x1="${a0x}" y1="${a0y}" x2="${b1x}" y2="${b1y}"/>`;
  }
  return s;
}

// Grande bâche verte du stade (emblème neutre : disque jaune, cèdre, bandeau)
const baracheStade = (x, y, w) => `
<rect x="${x}" y="${y}" width="${w}" height="128" fill="#6b7a35" stroke="#3d4a1c" stroke-width="2"/>
<circle cx="${x + w / 2}" cy="${y + 52}" r="30" fill="#f6d94c"/>
<g fill="#2e5d2a"><polygon points="${x + w / 2},${y + 30} ${x + w / 2 - 10},${y + 46} ${x + w / 2 + 10},${y + 46}"/>
<polygon points="${x + w / 2},${y + 40} ${x + w / 2 - 15},${y + 62} ${x + w / 2 + 15},${y + 62}"/></g>
<rect x="${x}" y="${y + 104}" width="${w}" height="24" fill="#f6d94c"/>
<path d="M${x + 14},${y + 118} q10,-14 20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#222" stroke-width="3"/>`;

// Arcade avec rideau métallique
const arcade = (
  x,
  w,
) => `<path d="M${x},340 V282 a${w / 2},${w / 2} 0 0 1 ${w},0 V340 Z" fill="#f2f0ea" stroke="#6d5f42" stroke-width="2"/>
${[290, 300, 310, 320, 330].map((y) => `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#cfcabb"/>`).join("")}`;

// Stade : mur en pierre, arcades, bâches, drapeaux, toit en porte-à-faux, tour d'éclairage penchée, chaises
svg(
  "stade",
  900,
  340,
  `
<defs>
  <linearGradient id="pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c8a2"/><stop offset="1" stop-color="#b8a47e"/></linearGradient>
  <pattern id="bl" width="46" height="22" patternUnits="userSpaceOnUse"><path d="M0,0 H46 M0,11 H46 M23,0 V11 M0,11 V22 M46,11 V22" stroke="#a8946c" stroke-width="1" fill="none" opacity=".45"/></pattern>
  <pattern id="ba" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="2" height="10" fill="#6d6d6d"/></pattern>
  <pattern id="ch" width="12" height="10" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="9" height="8" rx="2" fill="#e2d4b4" stroke="#b9a47c"/></pattern>
</defs>
${[40, 80, 120, 160, 200, 240, 280, 320, 360, 400].map((x) => `<line x1="${x}" y1="130" x2="${x}" y2="172" stroke="#8d8778" stroke-width="3"/>`).join("")}
<rect x="10" y="168" width="880" height="172" fill="url(#pi)" stroke="#8d7c58" stroke-width="2"/>
<rect x="10" y="168" width="880" height="172" fill="url(#bl)"/>
<rect x="10" y="160" width="880" height="9" fill="#c9b88e" stroke="#8d7c58"/>
<rect x="10" y="148" width="880" height="12" fill="url(#ba)"/><rect x="10" y="147" width="880" height="2" fill="#6d6d6d"/>
${arcade(222, 44)}${arcade(455, 50)}${arcade(775, 50)}
<rect x="40" y="190" width="44" height="86" fill="#e8d44d" stroke="#6d5f42" stroke-width="2"/>
<path d="M50,255 L50,215 M50,230 L66,215 M62,258 L72,240" stroke="#2e5d2a" stroke-width="3" fill="none"/>
<g stroke="#6d5f42" stroke-width="2"><rect x="100" y="186" width="70" height="90" fill="#fff"/>
<rect x="100" y="186" width="70" height="24" fill="#d32f2f"/><rect x="100" y="252" width="70" height="24" fill="#d32f2f"/></g>
<g fill="#2e7d32"><polygon points="135,214 125,232 145,232"/><polygon points="135,224 121,246 149,246"/></g><rect x="133" y="244" width="4" height="8" fill="#5d4037"/>
${baracheStade(290, 186, 150)}${baracheStade(555, 186, 170)}
${[190, 300, 452, 640, 760, 860]
  .map(
    (x) => `<line x1="${x}" y1="128" x2="${x}" y2="150" stroke="#555" stroke-width="2"/>
<rect x="${x + 1}" y="128" width="18" height="4" fill="#d32f2f"/><rect x="${x + 1}" y="132" width="18" height="6" fill="#fff"/><rect x="${x + 1}" y="138" width="18" height="4" fill="#d32f2f"/>`,
  )
  .join("")}
<polygon points="10,168 60,128 200,112 330,122 480,142 480,154 330,136 200,128 70,146 10,182" fill="#e8e1d0" stroke="#8d8778" stroke-width="2"/>
<line x1="60" y1="128" x2="200" y2="112" stroke="#fff" stroke-width="2"/>
<g stroke="#90a4ae" stroke-width="1.8" fill="none">${treillisStade()}</g>
<g transform="rotate(18 322 34)"><rect x="294" y="6" width="58" height="38" fill="#607d8b" stroke="#263238" stroke-width="2"/>
${[0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => `<rect x="${298 + i * 13.5}" y="${10 + j * 11}" width="10" height="8" fill="#fff59d"/>`).join("")).join("")}</g>
<rect x="10" y="318" width="880" height="22" fill="url(#ch)"/>`,
);

// Panneau directionnel vert : villes en latin à gauche, en arabe à droite, flèche vers le bas
const panneauVert = (x, lat, ar) => `
<rect x="${x}" y="10" width="200" height="100" rx="4" fill="#1e9e6a" stroke="#fff" stroke-width="3"/>
${lat.map((t, i) => `<text x="${x + 10}" y="${34 + i * 21}" font-family="Arial" font-weight="bold" font-size="15" fill="#fff">${t}</text>`).join("")}
${ar.map((t, i) => `<text x="${x + 190}" y="${34 + i * 21}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="15" fill="#fff">${t}</text>`).join("")}
<path d="M${x + 100},82 V103 M${x + 92},95 L${x + 100},104 L${x + 108},95" stroke="#fff" stroke-width="3" fill="none"/>`;

// Portique routier (560×250, sol en bas) : panneau bleu « Baabda » à gauche, poutre portant deux panneaux verts
svg(
  "portique",
  560,
  250,
  `
<defs><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#cfd8dc"/><stop offset="1" stop-color="#78909c"/></linearGradient></defs>
<rect x="49" y="100" width="7" height="150" fill="url(#mt)" stroke="#455a64"/>
<rect x="0" y="24" width="106" height="76" rx="4" fill="#1565c0" stroke="#fff" stroke-width="3"/>
<text x="98" y="46" text-anchor="end" font-family="Arial" font-weight="bold" font-size="15" fill="#fff">بعبدا</text>
<text x="8" y="66" font-family="Arial" font-weight="bold" font-size="15" fill="#fff">Baabda</text>
<path d="M36,94 L16,76 M16,76 H28 M16,76 V88" stroke="#fff" stroke-width="3" fill="none"/>
<rect x="330" y="8" width="7" height="242" fill="url(#mt)" stroke="#455a64"/>
<rect x="548" y="0" width="8" height="250" fill="url(#mt)" stroke="#455a64"/>
<rect x="118" y="0" width="440" height="9" fill="url(#mt)" stroke="#455a64"/>
${[160, 290, 380, 510].map((x) => `<rect x="${x}" y="8" width="3" height="4" fill="#455a64"/>`).join("")}
${panneauVert(130, ["Chiyah", "Haret Hreyk", "Sayda"], ["الشياح", "حارة حريك", "صيدا"])}
${panneauVert(345, ["Beyrouth", "Jounieh", "Tripoli"], ["بيروت", "جونيه", "طرابلس"])}`,
);

// Panneau publicitaire gris vide, sur deux poteaux avec passerelle (260×190)
svg(
  "pubGrise",
  260,
  190,
  `
<rect x="40" y="120" width="9" height="70" fill="#5d6d73"/><rect x="211" y="120" width="9" height="70" fill="#5d6d73"/>
<rect x="8" y="8" width="244" height="120" fill="#6e777b" stroke="#2b3236" stroke-width="3"/>
<rect x="16" y="16" width="228" height="104" fill="#8a9396"/>
${[1, 2, 3, 4].map((i) => `<line x1="${16 + i * 45.6}" y1="16" x2="${16 + i * 45.6}" y2="120" stroke="#6e777b" stroke-width="2"/>`).join("")}
<polygon points="16,16 244,16 244,40 16,70" fill="#fff" opacity=".1"/>
<rect x="4" y="128" width="252" height="8" fill="#3e464a"/>`,
);

// Panneau publicitaire bleu nuit : trois téléphones et lignes de texte neutres (260×190)
svg(
  "pubBleue",
  260,
  190,
  `
<rect x="40" y="120" width="9" height="70" fill="#5d6d73"/><rect x="211" y="120" width="9" height="70" fill="#5d6d73"/>
<rect x="8" y="8" width="244" height="120" fill="#14245a" stroke="#0a1233" stroke-width="3"/>
${[0, 1, 2].map((i) => `<rect x="${24 + i * 34}" y="24" width="28" height="82" rx="5" fill="#f5f7fa" stroke="#9aa5b1"/><rect x="${28 + i * 34}" y="32" width="20" height="62" fill="#c8d6f0"/>`).join("")}
<rect x="136" y="30" width="96" height="9" rx="2" fill="#fff"/><rect x="150" y="48" width="82" height="9" rx="2" fill="#fff"/>
<rect x="164" y="70" width="68" height="6" rx="2" fill="#90a4d4"/><rect x="164" y="84" width="68" height="6" rx="2" fill="#90a4d4"/>
<rect x="196" y="12" width="40" height="12" rx="2" fill="#e53935"/>
<rect x="4" y="128" width="252" height="8" fill="#3e464a"/>`,
);
