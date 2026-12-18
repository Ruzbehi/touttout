// Sprites d'Achrafieh (1/2) : place Sassine (mât du drapeau, portrait de Bachir, immeubles à balcons) et ABC Mall.

// Immeuble de rapport beyrouthin des années 60-70 : balcons filants à garde-corps, baies, stores, climatiseurs, citerne sur le toit, commerces au rez-de-chaussée
// o = { mur, mur2, dalle, balcon ("fer" ou "verre"), rdc (couleur des enseignes), stores (couleurs des stores) }
function immBalcons(nom, w, etages, o) {
  const top = 36,
    fh = 50,
    hRdc = 58,
    h = top + etages * fh + hRdc,
    baies = Math.max(2, Math.round((w - 14) / 46)),
    bw = (w - 14) / baies;
  let s = `<defs><linearGradient id="ib" x1="0" x2="1"><stop offset="0" stop-color="${o.mur}"/><stop offset="1" stop-color="${o.mur2}"/></linearGradient></defs>
<rect x="${w * 0.16}" y="${top - 26}" width="28" height="22" fill="#8f9397" stroke="#5a5d61"/><rect x="${w * 0.16 + 4}" y="${top - 32}" width="20" height="7" fill="#a8acb0" stroke="#5a5d61"/>
<line x1="${w * 0.7}" y1="${top - 6}" x2="${w * 0.7}" y2="${top - 34}" stroke="#555" stroke-width="2"/><line x1="${w * 0.7 - 7}" y1="${top - 26}" x2="${w * 0.7 + 7}" y2="${top - 26}" stroke="#555"/>
<rect x="0" y="${top - 6}" width="${w}" height="${h - top + 6}" fill="url(#ib)"/><rect x="-2" y="${top - 8}" width="${w + 4}" height="6" fill="${o.dalle}" stroke="#00000040"/>
<rect x="0" y="${top - 6}" width="6" height="${h - top + 6}" fill="#fff" opacity=".16"/><rect x="${w - 9}" y="${top - 6}" width="9" height="${h - top + 6}" fill="#000" opacity=".1"/>`;
  for (let f = 0; f < etages; f++) {
    const y = top + f * fh;
    for (let b = 0; b < baies; b++) {
      const x = 7 + b * bw + bw * 0.14,
        ww = bw * 0.72,
        k = (f * 5 + b * 3) % 7;
      s += `<rect x="${x - 2}" y="${y + 5}" width="${ww + 4}" height="30" fill="${o.dalle}" stroke="#00000030"/><rect x="${x}" y="${y + 7}" width="${ww}" height="26" fill="#2f3b46"/><path d="M${x + 2},${y + 30} L${x + ww * 0.4},${y + 8}" stroke="#fff" stroke-opacity=".22" stroke-width="2"/><line x1="${x + ww / 2}" y1="${y + 7}" x2="${x + ww / 2}" y2="${y + 33}" stroke="${o.dalle}"/>`;
      if (k === 1) s += `<rect x="${x}" y="${y + 7}" width="${ww}" height="${10 + (k * 3) % 12}" fill="${o.stores[(f + b) % o.stores.length]}" opacity=".9"/>`;
      if (k === 4) s += `<rect x="${x + ww * 0.1}" y="${y + 36}" width="12" height="8" fill="#e6e6e0" stroke="#8d8d88"/>`;
    }
    s += `<rect x="-2" y="${y + fh - 10}" width="${w + 4}" height="5" fill="${o.dalle}" stroke="#00000040"/>`;
    if (o.balcon === "verre") s += `<rect x="2" y="${y + 24}" width="${w - 4}" height="${fh - 34}" fill="#bfe0ea" opacity=".35" stroke="#7aa0ac" stroke-opacity=".6"/>`;
    else s += `<rect x="2" y="${y + fh - 24}" width="${w - 4}" height="2.4" fill="#2a2a2a"/>` + Array.from({ length: Math.floor((w - 4) / 7) }, (_, i) => `<line x1="${4 + i * 7}" y1="${y + fh - 24}" x2="${4 + i * 7}" y2="${y + fh - 10}" stroke="#2a2a2a"/>`).join("");
  }
  const y0 = top + etages * fh;
  s += `<rect x="0" y="${y0}" width="${w}" height="${hRdc}" fill="${o.mur2}"/><rect x="0" y="${y0}" width="${w}" height="4" fill="${o.dalle}"/>`;
  const n = Math.max(2, Math.round(w / 70)),
    sw = (w - 12) / n;
  for (let i = 0; i < n; i++) {
    const x = 6 + i * sw;
    s += `<rect x="${x + 2}" y="${y0 + 14}" width="${sw - 4}" height="${hRdc - 14}" fill="#1f262d"/><rect x="${x + 5}" y="${y0 + 18}" width="${sw - 10}" height="${hRdc - 20}" fill="${i % 2 ? "#e9d9a8" : "#9fb4be"}" opacity=".75"/>` +
      `<path d="M${x},${y0 + 14} h${sw} l3,12 h${-sw - 6} z" fill="${o.stores[i % o.stores.length]}"/><rect x="${x + 4}" y="${y0 + 5}" width="${sw - 8}" height="8" fill="${o.rdc}"/>`;
  }
  svg(nom, w, h, s);
}
immBalcons("achB1", 210, 6, { mur: "#e0cba2", mur2: "#cfb785", dalle: "#f1e6cc", balcon: "fer", rdc: "#7a2d2a", stores: ["#b4472b", "#e8d9a8", "#4f7f66"] });
immBalcons("achB2", 190, 7, { mur: "#d8b98e", mur2: "#c19c6c", dalle: "#eadcc0", balcon: "verre", rdc: "#274a63", stores: ["#2f6a8c", "#e8d9a8", "#b4472b"] });
immBalcons("achB3", 230, 5, { mur: "#ecd9b4", mur2: "#d9c08e", dalle: "#fbf3de", balcon: "fer", rdc: "#3d5a38", stores: ["#4f7f66", "#c9a24a", "#9a3a2a"] });
immBalcons("achB4", 200, 8, { mur: "#c9b8a0", mur2: "#b09c82", dalle: "#e3d8c6", balcon: "fer", rdc: "#5a3a6a", stores: ["#7a5a9a", "#e8d9a8", "#2f6a8c"] });
immBalcons("achB5", 220, 6, { mur: "#e8c8a8", mur2: "#d4a67c", dalle: "#f6e6d2", balcon: "verre", rdc: "#8a4a2a", stores: ["#c9772a", "#e8d9a8", "#4f7f66"] });

// Panneau-portrait de Bachir Gemayel (x, y = coin haut gauche) : fond clair, buste en tenue militaire, main près de l'oreille, légende en arabe
const portraitBachir = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eceae4" stroke="#8d8a82" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${h * 0.12}" fill="#b9b6ae"/>
<path d="M${x + w * 0.18},${y + h * 0.76} Q${x + w * 0.2},${y + h * 0.5} ${x + w * 0.5},${y + h * 0.48} Q${x + w * 0.82},${y + h * 0.5} ${x + w * 0.84},${y + h * 0.76} Z" fill="#4a5048"/>
<path d="M${x + w * 0.4},${y + h * 0.5} L${x + w * 0.5},${y + h * 0.62} L${x + w * 0.6},${y + h * 0.5} Z" fill="#d8d4c8"/>
<rect x="${x + w * 0.43}" y="${y + h * 0.4}" width="${w * 0.14}" height="${h * 0.1}" fill="#c4a07e"/>
<ellipse cx="${x + w * 0.5}" cy="${y + h * 0.32}" rx="${w * 0.15}" ry="${h * 0.12}" fill="#d2ad88"/><path d="M${x + w * 0.35},${y + h * 0.3} Q${x + w * 0.5},${y + h * 0.14} ${x + w * 0.66},${y + h * 0.3} Q${x + w * 0.62},${y + h * 0.2} ${x + w * 0.5},${y + h * 0.19} Q${x + w * 0.38},${y + h * 0.2} ${x + w * 0.35},${y + h * 0.3} Z" fill="#2a2018"/>
<circle cx="${x + w * 0.45}" cy="${y + h * 0.31}" r="1.6" fill="#222"/><circle cx="${x + w * 0.56}" cy="${y + h * 0.31}" r="1.6" fill="#222"/><path d="M${x + w * 0.46},${y + h * 0.38} q${w * 0.04},${h * 0.02} ${w * 0.08},0" stroke="#7a4a3a" fill="none" stroke-width="1.4"/>
<rect x="${x + w * 0.04}" y="${y + h * 0.3}" width="${w * 0.2}" height="${h * 0.16}" fill="#2a2a2a" opacity=".55" transform="rotate(-18 ${x + w * 0.14} ${y + h * 0.38})"/><circle cx="${x + w * 0.27}" cy="${y + h * 0.34}" r="${w * 0.04}" fill="#d2ad88"/>
<rect x="${x}" y="${y + h * 0.82}" width="${w}" height="${h * 0.18}" fill="#f6f4ee"/><text x="${x + w / 2}" y="${y + h * 0.93}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="${w * 0.1}" fill="#1c1c1c">ترتفعون.. يبقى لبنان</text>`;

// Immeuble d'angle arrondi de la place Sassine : balcons incurvés à gauche, panneau de Bachir au centre, commerces au rez-de-chaussée
svg(
  "sassineRond",
  320,
  380,
  `
<defs><linearGradient id="sr" x1="0" x2="1"><stop offset="0" stop-color="#d9b676"/><stop offset=".55" stop-color="#e6c88a"/><stop offset="1" stop-color="#b8935a"/></linearGradient></defs>
<rect x="150" y="14" width="26" height="26" fill="#8f9397" stroke="#5a5d61"/><line x1="224" y1="40" x2="224" y2="6" stroke="#555" stroke-width="2"/><line x1="216" y1="14" x2="232" y2="14" stroke="#555"/>
<path d="M10,60 Q10,36 40,36 H300 V380 H10 Z" fill="url(#sr)"/>
<rect x="150" y="48" width="60" height="250" fill="#9fb6c0" opacity=".8" stroke="#5d7280"/>${Array.from({ length: 5 }, (_, i) => `<line x1="150" y1="${48 + i * 50}" x2="210" y2="${48 + i * 50}" stroke="#5d7280"/>`).join("")}${[165, 180, 195].map((x) => `<line x1="${x}" y1="48" x2="${x}" y2="298" stroke="#5d7280" stroke-opacity=".6"/>`).join("")}
${Array.from({ length: 6 }, (_, f) => {
  const y = 52 + f * 40;
  return `<path d="M${6},${y + 30} Q${6},${y + 24} 24,${y + 24} H148 V${y + 30} Z" fill="#f1e2bc" stroke="#8a6c3a"/><path d="M${8},${y + 8} Q${8},${y + 2} 26,${y + 2} H148 V${y + 24} H8 Z" fill="none"/><rect x="${10}" y="${y + 6}" width="136" height="2" fill="#2a2a2a"/>${Array.from({ length: 19 }, (_, i) => `<line x1="${12 + i * 7.4}" y1="${y + 6}" x2="${12 + i * 7.4}" y2="${y + 24}" stroke="#2a2a2a"/>`).join("")}<rect x="40" y="${y + 6}" width="14" height="16" fill="#2f3b46" opacity=".0"/>`;
}).join("")}
${Array.from({ length: 6 }, (_, f) => `<rect x="214" y="${52 + f * 40 + 6}" width="${f % 2 ? 36 : 40}" height="24" fill="#2f3b46" stroke="#f1e2bc" stroke-width="2"/><rect x="${264}" y="${52 + f * 40 + 6}" width="${28}" height="24" fill="#2f3b46" stroke="#f1e2bc" stroke-width="2"/><rect x="212" y="${52 + f * 40 + 30}" width="84" height="4" fill="#f1e2bc" stroke="#8a6c3a" stroke-width=".6"/>`).join("")}
<rect x="16" y="296" width="296" height="84" fill="#c8a468"/>
${[[20, 70, "#2d6a4f"], [96, 66, "#b4472b"], [168, 70, "#274a63"], [244, 64, "#5a3a6a"]].map(([x, w, c]) => `<rect x="${x}" y="316" width="${w}" height="62" fill="#1f262d"/><rect x="${x + 4}" y="322" width="${w - 8}" height="54" fill="#e9d9a8" opacity=".65"/><path d="M${x - 3},316 h${w + 6} l4,14 h${-w - 14} z" fill="${c}"/><rect x="${x + 4}" y="300" width="${w - 8}" height="12" fill="${c}"/>`).join("")}
${portraitBachir(104, 104, 84, 136)}
<rect x="2" y="294" width="316" height="6" fill="#f1e2bc" stroke="#8a6c3a"/>`,
);

// Haute tour de la place Sassine : pierre crème, colonne de balcons arrondis, bandeaux de baies, portique d'angle à colonnes
svg(
  "sassineTour",
  180,
  520,
  `
<defs><linearGradient id="st2" x1="0" x2="1"><stop offset="0" stop-color="#f0dcab"/><stop offset=".6" stop-color="#e2c78a"/><stop offset="1" stop-color="#b79a62"/></linearGradient></defs>
<rect x="30" y="0" width="150" height="430" fill="url(#st2)" stroke="#9a8250"/>
${Array.from({ length: 14 }, (_, i) => `<rect x="34" y="${14 + i * 30}" width="40" height="24" rx="6" fill="#d2b57a" stroke="#8a7240"/><rect x="38" y="${18 + i * 30}" width="32" height="2" fill="#2a2a2a"/><line x1="44" y1="${18 + i * 30}" x2="44" y2="${36 + i * 30}" stroke="#2a2a2a" stroke-opacity=".6"/><line x1="54" y1="${18 + i * 30}" x2="54" y2="${36 + i * 30}" stroke="#2a2a2a" stroke-opacity=".6"/><line x1="64" y1="${18 + i * 30}" x2="64" y2="${36 + i * 30}" stroke="#2a2a2a" stroke-opacity=".6"/>`).join("")}
<rect x="82" y="8" width="92" height="418" fill="#2d3a45"/>${Array.from({ length: 14 }, (_, i) => `<rect x="86" y="${12 + i * 30}" width="40" height="22" fill="#5b7a8c" opacity=".7"/><rect x="132" y="${12 + i * 30}" width="38" height="22" fill="#5b7a8c" opacity=".7"/><rect x="82" y="${34 + i * 30}" width="92" height="4" fill="#e2c78a"/>`).join("")}
<rect x="30" y="430" width="150" height="90" fill="#c9ad72"/><rect x="24" y="428" width="162" height="8" fill="#f0dcab" stroke="#8a7240"/>
${[36, 88].map((x) => `<rect x="${x}" y="436" width="16" height="84" fill="#f4e8c4" stroke="#8a7240"/>`).join("")}
<path d="M56,520 V478 q0,-26 20,-26 q20,0 20,26 V520 Z" fill="#6a4a2a" opacity="0"/>
<rect x="110" y="448" width="62" height="72" fill="#1f262d"/><rect x="114" y="452" width="54" height="64" fill="#e9d9a8" opacity=".6"/><rect x="118" y="460" width="22" height="34" fill="#c98a8a"/><circle cx="129" cy="470" r="6" fill="#e8c7a8"/><text x="140" y="500" font-family="Arial" font-weight="bold" font-size="7" fill="#fff">CHEAIB</text>`,
);

// Poteau jaune et noir du carrefour, avec son feu tricolore et sa lanterne
svg(
  "poteauJaune",
  34,
  230,
  `
<rect x="12" y="34" width="10" height="196" fill="#16161a"/>${Array.from({ length: 10 }, (_, i) => `<rect x="12" y="${40 + i * 20}" width="10" height="10" fill="#f2c317"/>`).join("")}
<rect x="6" y="2" width="22" height="34" rx="3" fill="#1b1d20" stroke="#000"/><circle cx="17" cy="10" r="4.4" fill="#5a1a1a"/><circle cx="17" cy="20" r="4.4" fill="#5c4a14"/><circle cx="17" cy="30" r="4.4" fill="#2fd05a"/>`,
);

// Mât du grand drapeau (le tissu est animé en direct) : fût blanc effilé, socle en pierre
svg(
  "matDrapeau",
  44,
  430,
  `
<defs><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eceff1"/><stop offset="1" stop-color="#9ea6ab"/></linearGradient></defs>
<path d="M18,428 L19,30 L25,30 L26,428 Z" fill="url(#mt)" stroke="#8a9096" stroke-width=".8"/><path d="M12,428 L16,330 H28 L32,428 Z" fill="url(#mt)" stroke="#8a9096" stroke-width=".8"/>
<circle cx="22" cy="24" r="6" fill="#d9c27a" stroke="#8a7240"/><rect x="4" y="414" width="36" height="14" fill="#cfc9b8" stroke="#8f8a7a"/>`,
);

// Arbre fin de ville, tronc dégagé et houppier ovale (devant l'ABC)
function arbreFin(nom, h, couleurs) {
  const r = mulberry32(h);
  let s = `<rect x="38" y="${h * 0.36}" width="6" height="${h * 0.64}" fill="#6b5a45"/>`;
  s += `<ellipse cx="41" cy="${h * 0.3}" rx="30" ry="${h * 0.3}" fill="${couleurs[0]}"/>`;
  for (let i = 0; i < 70; i++) {
    const a = r() * 6.283,
      d = Math.sqrt(r());
    s += `<circle cx="${(41 + Math.cos(a) * d * 30).toFixed(1)}" cy="${(h * 0.3 + Math.sin(a) * d * h * 0.3).toFixed(1)}" r="${(4 + r() * 5).toFixed(1)}" fill="${couleurs[Math.floor(r() * couleurs.length)]}" opacity=".9"/>`;
  }
  svg(nom, 82, h, s);
}
arbreFin("arbreFin1", 260, ["#3f8a3c", "#4f9c45", "#2f7433", "#69ad52"]);
arbreFin("arbreFin2", 230, ["#4a8f3a", "#5ea748", "#357a30", "#7ab85a"]);

// ABC, aile de verre : façade de verre fumé à plans inclinés, grande bannière turquoise « The New Wave » sous un auvent vitré à tirants
svg(
  "abcVerre",
  290,
  310,
  `
<defs><linearGradient id="av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c555b"/><stop offset="1" stop-color="#252b30"/></linearGradient><linearGradient id="av2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0bc"/><stop offset="1" stop-color="#2d4350"/></linearGradient></defs>
<rect x="0" y="0" width="290" height="310" fill="url(#av)"/>
${[0, 1, 2].map((i) => `<path d="M${18 + i * 4},${38 + i * 56} L${250 + i * 8},${12 + i * 56} V${58 + i * 56} L${18 + i * 4},${88 + i * 56} Z" fill="url(#av2)" stroke="#161a1d" stroke-width="2"/><path d="M${30 + i * 4},${70 + i * 56} L${240},${46 + i * 56}" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>`).join("")}
<rect x="40" y="190" width="212" height="90" fill="#19c0b4"/><rect x="40" y="190" width="212" height="90" fill="#fff" opacity=".12"/>
<text x="196" y="214" text-anchor="middle" font-family="Georgia, serif" font-size="9" fill="#f4fffd" letter-spacing="2">THE NEW WAVE</text>
<path d="M78,276 q8,-60 20,-62 q14,4 6,62 Z" fill="#f2f2f0" opacity=".9"/><circle cx="92" cy="206" r="7" fill="#d6a98c"/><path d="M112,276 q10,-52 24,-52 q16,6 4,52 Z" fill="#f6b8cf" opacity=".9"/><circle cx="130" cy="218" r="6" fill="#d6a98c"/>
${[28, 72, 130, 190, 244].map((x) => `<line x1="${x}" y1="172" x2="${x + 18}" y2="196" stroke="#2a2f33" stroke-width="2"/>`).join("")}<path d="M24,170 L270,170 L254,188 L40,188 Z" fill="#dfe6e8" opacity=".55" stroke="#2a2f33"/>
${[52, 128, 206, 262].map((x) => `<rect x="${x}" y="188" width="5" height="122" fill="#aeb4b8" stroke="#6f767a" stroke-width=".8" transform="rotate(${x < 150 ? 3 : -2} ${x} 300)"/>`).join("")}
<rect x="0" y="282" width="290" height="28" fill="#1b2025"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${10 + i * 31}" y="286" width="22" height="20" fill="#e9d9a8" opacity=".35"/>`).join("")}`,
);

// ABC, rotonde : tambour de verre vert-de-gris aux persiennes de métal, corniche ronde, socle de pierre
svg(
  "abcRotonde",
  340,
  280,
  `
<defs><linearGradient id="ar" x1="0" x2="1"><stop offset="0" stop-color="#7d9a98"/><stop offset=".45" stop-color="#b5cbc8"/><stop offset="1" stop-color="#5f7a7a"/></linearGradient></defs>
<path d="M0,84 Q0,34 80,26 Q170,12 260,26 Q340,34 340,84 V226 H0 Z" fill="#e6e2d6" stroke="#8d897c"/>
<path d="M10,90 Q10,48 84,40 Q170,28 256,40 Q330,48 330,90 V210 H10 Z" fill="url(#ar)"/>
${Array.from({ length: 6 }, (_, i) => `<path d="M10,${96 + i * 20} Q170,${112 + i * 20} 330,${96 + i * 20} V${106 + i * 20} Q170,${122 + i * 20} 10,${106 + i * 20} Z" fill="#c4c9c6" stroke="#7a807d" stroke-width=".8"/>`).join("")}
${Array.from({ length: 22 }, (_, i) => `<line x1="${22 + i * 14.4}" y1="${60 + Math.abs(i - 10.5) * 1.8}" x2="${22 + i * 14.4}" y2="210" stroke="#3f5654" stroke-opacity=".5"/>`).join("")}
<path d="M0,84 Q0,34 80,26 Q170,12 260,26 Q340,34 340,84" fill="none" stroke="#f6f2e6" stroke-width="6"/><path d="M60,26 Q170,6 280,26 V14 Q170,-4 60,14 Z" fill="#cfd5d2" stroke="#8d897c"/>
<rect x="0" y="210" width="340" height="70" fill="#cdbd9d" stroke="#8a7a58"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${10 + i * 37}" y="226" width="28" height="44" fill="#1f262d"/><rect x="${13 + i * 37}" y="230" width="22" height="36" fill="#e9d9a8" opacity=".45"/>`).join("")}
<rect x="262" y="52" width="40" height="30" fill="#2f9fd8"/><text x="282" y="73" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="22" fill="#fff">t</text>`,
);

// ABC, aile de pierre : mur de grès rose, deux grands logos circulaires, escalier d'accès et immense toit-ombrelle blanc à nervures sur la terrasse
svg(
  "abcPierre",
  330,
  330,
  `
<defs><linearGradient id="ap" x1="0" x2="1"><stop offset="0" stop-color="#d8bfa6"/><stop offset="1" stop-color="#b79d86"/></linearGradient></defs>
<g opacity=".96"><ellipse cx="200" cy="40" rx="126" ry="26" fill="#fbfbf9" stroke="#9aa0a4"/><path d="M82,44 Q200,66 322,44 V56 Q200,80 82,56 Z" fill="#e4e7e8" stroke="#9aa0a4"/>
${Array.from({ length: 15 }, (_, i) => `<line x1="${200 + (i - 7) * 4}" y1="16" x2="${84 + i * 17}" y2="56" stroke="#aab0b4" stroke-width="1.4"/>`).join("")}
${[110, 160, 220, 280].map((x) => `<rect x="${x}" y="56" width="4" height="44" fill="#e4e7e8" stroke="#9aa0a4" stroke-width=".7"/>`).join("")}</g>
<rect x="20" y="100" width="300" height="20" fill="#b8bec0" stroke="#7d8386"/>
<path d="M60,120 H320 V330 H60 Z" fill="url(#ap)"/>${Array.from({ length: 10 }, (_, i) => `<line x1="60" y1="${136 + i * 20}" x2="320" y2="${136 + i * 20}" stroke="#7a604a" stroke-opacity=".18"/>`).join("")}
${[130, 230].map((x) => `<circle cx="${x}" cy="152" r="16" fill="none" stroke="#6a5a4a" stroke-width="3"/><circle cx="${x}" cy="152" r="9" fill="none" stroke="#6a5a4a" stroke-width="2"/><path d="M${x - 9},152 q9,-14 18,0 q-9,14 -18,0" fill="#6a5a4a" opacity=".5"/>`).join("")}
<rect x="260" y="120" width="60" height="140" fill="#9a8672" opacity=".5"/>
<rect x="76" y="226" width="150" height="104" fill="#26292d"/><rect x="82" y="232" width="138" height="92" fill="#e9d9a8" opacity=".5"/>${[100, 150, 196].map((x) => `<rect x="${x}" y="232" width="3" height="98" fill="#8a8f93"/>`).join("")}
<path d="M0,330 L40,270 H70 V330 Z" fill="#a89380" stroke="#6a5a4a"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${6 + i * 6}" y1="330" x2="${42 + i * 4}" y2="270" stroke="#6a5a4a" stroke-opacity=".5"/>`).join("")}<line x1="0" y1="262" x2="64" y2="262" stroke="#7a8084" stroke-width="3"/>`,
);
