// Sprites de Hamra : immeubles années 60/70, cafés et restaurants, campus de l'American University of Beirut.

// ---------- Éléments de façade réutilisés ----------
// Climatiseur posé sur un balcon
const climSVG = (x, y) =>
  `<rect x="${x}" y="${y}" width="15" height="9" rx="1.5" fill="#f1f1ec" stroke="#8f989b"/><circle cx="${x + 7.5}" cy="${y + 4.5}" r="3" fill="none" stroke="#8f989b"/>`;
// Citerne d'eau sur pieds
const citerneSVG = (x, y) =>
  `<rect x="${x}" y="${y}" width="18" height="14" rx="3" fill="#8fa5b0" stroke="#4f636e"/><rect x="${x + 4}" y="${y + 14}" width="2" height="6" fill="#4f636e"/><rect x="${x + 12}" y="${y + 14}" width="2" height="6" fill="#4f636e"/>`;
// Antenne parabolique
const paraboleSVG = (x, y) =>
  `<line x1="${x}" y1="${y + 6}" x2="${x}" y2="${y + 14}" stroke="#555"/><ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#ececec" stroke="#7d8588" transform="rotate(-30 ${x} ${y})"/>`;
// Auvent rayé de commerce
const auvent = (x, y, w, c1) => {
  const n = Math.max(4, Math.round(w / 11)),
    sw = w / n;
  return Array.from(
    { length: n },
    (_, i) =>
      `<path d="M${x + i * sw},${y} h${sw} l${i < n / 2 ? 1 : -1},11 h${-sw} Z" fill="${i % 2 ? "#f4efe2" : c1}" stroke="#00000033" stroke-width=".6"/>`,
  ).join("");
};
// Devanture : enseigne, auvent rayé, vitrine éclairée
const vitrine = (x, y, w, h, col, lat) => `
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#222d35" stroke="#10181d"/>
<rect x="${x + 2}" y="${y + 30}" width="${w - 4}" height="${h - 30}" fill="#f6d68a" opacity=".55"/>
${[0, 1, 2].map((i) => `<rect x="${x + 5 + (i * (w - 10)) / 3}" y="${y + 36}" width="${(w - 10) / 3 - 4}" height="${h - 44}" fill="${i % 2 ? "#c0392b" : "#e7dcc3"}" opacity=".7"/>`).join("")}
<rect x="${x}" y="${y}" width="${w}" height="15" fill="${col}" stroke="#10181d"/>
<text x="${x + w / 2}" y="${y + 11.5}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">${lat}</text>
${auvent(x, y + 15, w, col)}`;

// Fenêtre à arc plein cintre, cadre en pierre blanche (campus AUB)
const fenArc = (x, y, w, h, vitre = "#6f4a3c") =>
  `<path d="M${x - 3},${y + h} V${y + w / 2} a${w / 2 + 3},${w / 2 + 3} 0 0 1 ${w + 6},0 V${y + h} Z" fill="#f4ead2" stroke="#b79d68"/>
<path d="M${x},${y + h} V${y + w / 2} a${w / 2},${w / 2} 0 0 1 ${w},0 V${y + h} Z" fill="${vitre}"/>
<line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#f4ead2" stroke-width="1.6"/>
<line x1="${x}" y1="${y + h * 0.55}" x2="${x + w}" y2="${y + h * 0.55}" stroke="#f4ead2" stroke-width="1.3"/>`;
// Chaînage d'angle en pierre claire
const chaine = (x, y0, y1) =>
  Array.from({ length: Math.floor((y1 - y0) / 22) }, (_, i) => `<rect x="${x}" y="${y0 + i * 22}" width="${i % 2 ? 12 : 17}" height="21" fill="#f0ddb2" stroke="#c4a56a"/>`).join("");

// ---------- Immeubles de Hamra ----------
// Fabrique un immeuble : o = { style, mur, bande, contour, vitre, volet, rdc: [[enseigne, couleur, part de largeur]], hE, mural }
function immeubleHamra(nom, w, etages, o) {
  const hE = o.hE || 36,
    hRdc = 64,
    hToit = 26,
    h = hToit + etages * hE + hRdc,
    yRdc = h - hRdc;
  const n = Math.max(2, Math.floor(w / 32)),
    cell = w / n,
    xm = (o.mural || 0) * w;
  let s = `<defs>
<linearGradient id="om" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
<pattern id="bal" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="1.4" height="10" fill="${o.contour}" opacity=".7"/></pattern>
<pattern id="lou" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="3.5" height="10" fill="${o.volet}"/></pattern>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.vitre}"/><stop offset="1" stop-color="#0f2f3d"/></linearGradient>
<linearGradient id="mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3bbbd"/><stop offset="1" stop-color="#8c7f84"/></linearGradient>
</defs>`;
  // Toit : acrotère, citerne, parabole, antenne
  s += `<rect x="-2" y="${hToit - 6}" width="${w + 4}" height="6" fill="${o.bande}" stroke="${o.contour}"/>`;
  s += citerneSVG(w * 0.15, hToit - 26) + paraboleSVG(w * 0.62, hToit - 20);
  s += `<line x1="${w * 0.8}" y1="${hToit - 6}" x2="${w * 0.8}" y2="${hToit - 26}" stroke="#555"/><line x1="${w * 0.8 - 5}" y1="${hToit - 20}" x2="${w * 0.8 + 5}" y2="${hToit - 20}" stroke="#555"/>`;
  s += `<rect x="0" y="${hToit}" width="${w}" height="${yRdc - hToit}" fill="${o.style === "verre" ? "url(#gl)" : o.mur}" stroke="${o.contour}" stroke-width="1.5"/>`;
  for (let e = 0; e < etages; e++) {
    const y = hToit + e * hE;
    if (o.style === "verre") {
      s += `<rect x="0" y="${y + hE - 9}" width="${w}" height="9" fill="${o.bande}" opacity=".5"/>`;
      continue;
    }
    for (let i = 0; i < n; i++) {
      const x = i * cell + (cell - 20) / 2,
        v = (e * 5 + i * 3) % 7;
      if (x + 20 < xm - 4) continue; // zone occupée par la fresque
      s += `<rect x="${x}" y="${y + 5}" width="20" height="17" fill="${v === 0 ? o.volet : v === 1 ? "#e9e1cf" : o.vitre}" stroke="#f6f1e4" stroke-width="1.6"/>`;
      if (v > 1) s += `<line x1="${x + 10}" y1="${y + 5}" x2="${x + 10}" y2="${y + 22}" stroke="#f6f1e4"/>`;
      if (v === 0) s += [9, 13, 17].map((dy) => `<line x1="${x}" y1="${y + dy}" x2="${x + 20}" y2="${y + dy}" stroke="#00000030"/>`).join("");
    }
    if (o.style === "arrondi") {
      const gauche = e % 2 === 0;
      s += `<rect x="${gauche ? -3 : w / 2}" y="${y + hE - 12}" width="${w / 2 + 3}" height="12" rx="6" fill="${o.bande}" stroke="${o.contour}"/>`;
      s += `<rect x="${gauche ? 3 : w / 2 + 4}" y="${y + hE - 22}" width="${w / 2 - 7}" height="10" fill="url(#bal)"/>`;
    } else {
      s += `<rect x="-3" y="${y + hE - 5}" width="${w + 6}" height="5" fill="${o.bande}" stroke="${o.contour}"/>`;
      if (o.style !== "brise") s += `<rect x="${xm ? xm : -3}" y="${y + hE - 15}" width="${w + 6 - (xm ? xm : 0)}" height="10" fill="url(#bal)"/>`;
    }
    for (let i = 0; i < n; i++)
      if ((e + i) % 4 === 1 && i * cell + 4 >= xm) s += climSVG(i * cell + (cell - 15) / 2, y + hE - (o.style === "arrondi" ? 21 : 15));
  }
  if (o.style === "brise") s += `<rect x="0" y="${hToit}" width="${w}" height="${yRdc - hToit}" fill="url(#lou)" opacity=".78"/>`;
  if (o.style === "verre") {
    for (let x = 16; x < w; x += 16) s += `<line x1="${x}" y1="${hToit}" x2="${x}" y2="${yRdc}" stroke="#0f2f3d" stroke-width=".8" opacity=".7"/>`;
    s += `<polygon points="0,${hToit} ${w * 0.55},${hToit} ${w * 0.15},${yRdc} 0,${yRdc}" fill="#fff" opacity=".12"/>`;
    const yc = hToit + hE * 3; // terrasse courbe en encorbellement
    s += `<path d="M-6,${yc + 8} Q${w / 2},${yc - 14} ${w + 6},${yc + 8} L${w + 6},${yc + 15} Q${w / 2},${yc - 5} -6,${yc + 15} Z" fill="${o.bande}" stroke="${o.contour}"/>`;
  }
  if (xm) {
    // Fresque murale : portrait de femme, poussière blanche et éclaboussures rouges
    const yTop = hToit,
      hm = yRdc - hToit,
      cx = xm / 2;
    s += `<rect x="0" y="${yTop}" width="${xm}" height="${hm}" fill="url(#mu)" stroke="${o.contour}"/>`;
    s += Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 37) % xm}" cy="${yTop + ((i * 53) % hm)}" r="${1 + (i % 3) * 0.6}" fill="${i % 4 === 0 && (i * 53) % hm > hm * 0.55 ? "#e0584e" : "#fff"}" opacity=".6"/>`).join("");
    s += `<circle cx="${cx}" cy="${yTop + hm * 0.42}" r="${xm * 0.34}" fill="none" stroke="#f6f1ec" stroke-width="2.5" opacity=".7"/>`;
    s += `<path d="M${cx - 30},${yTop + hm * 0.66} Q${cx - 24},${yTop + hm * 0.55} ${cx},${yTop + hm * 0.54} Q${cx + 24},${yTop + hm * 0.55} ${cx + 30},${yTop + hm * 0.66} Z" fill="#f2ece6"/>`;
    s += `<ellipse cx="${cx}" cy="${yTop + hm * 0.42}" rx="${xm * 0.17}" ry="${xm * 0.22}" fill="#f6efe8"/>`;
    s += `<path d="M${cx - xm * 0.2},${yTop + hm * 0.46} Q${cx - xm * 0.22},${yTop + hm * 0.3} ${cx},${yTop + hm * 0.3} Q${cx + xm * 0.22},${yTop + hm * 0.3} ${cx + xm * 0.2},${yTop + hm * 0.46} Q${cx + xm * 0.14},${yTop + hm * 0.36} ${cx},${yTop + hm * 0.37} Q${cx - xm * 0.14},${yTop + hm * 0.36} ${cx - xm * 0.2},${yTop + hm * 0.46} Z" fill="#b8b0aa"/>`;
    s += `<circle cx="${cx - 7}" cy="${yTop + hm * 0.43}" r="1.6" fill="#555"/><circle cx="${cx + 7}" cy="${yTop + hm * 0.43}" r="1.6" fill="#555"/><path d="M${cx - 5},${yTop + hm * 0.5} Q${cx},${yTop + hm * 0.53} ${cx + 5},${yTop + hm * 0.5}" stroke="#c0564f" stroke-width="1.6" fill="none"/>`;
  }
  s += `<rect x="0" y="${hToit}" width="${w}" height="${yRdc - hToit}" fill="url(#om)"/>`;
  // Rez-de-chaussée commerçant
  s += `<rect x="-3" y="${yRdc - 3}" width="${w + 6}" height="6" fill="${o.bande}" stroke="${o.contour}"/>`;
  s += `<rect x="0" y="${yRdc + 3}" width="${w}" height="${hRdc - 3}" fill="#2a343b"/>`;
  let sx = 0;
  o.rdc.forEach(([lat, col, part]) => {
    const sw = w * part;
    s += vitrine(sx + 2, yRdc + 3, sw - 3, hRdc - 3, col, lat);
    sx += sw;
  });
  svg(nom, w + 6, h, `<g transform="translate(3 0)">${s}</g>`);
}

immeubleHamra("immBeige", 200, 6, {
  style: "bandeau",
  mur: "#e5d6b6",
  bande: "#cdbb97",
  contour: "#8c7a58",
  vitre: "#51697a",
  volet: "#a89572",
  rdc: [["PHARMACIE", "#2e8b57", 0.42], ["LIBRAIRIE", "#8e3b2f", 0.32], ["COIFFEUR", "#1f4e79", 0.26]],
});
immeubleHamra("immRose", 170, 5, {
  style: "arrondi",
  mur: "#ecd0c0",
  bande: "#fff4ea",
  contour: "#a8806c",
  vitre: "#3f5a6b",
  volet: "#b58a76",
  rdc: [["MODE", "#6c3483", 0.5], ["SNACK", "#c0392b", 0.5]],
});
immeubleHamra("immBrise", 210, 6, {
  style: "brise",
  mur: "#d9d0bf",
  bande: "#b9ad98",
  contour: "#6f6350",
  vitre: "#4a5f6d",
  volet: "#7d6a55",
  rdc: [["BANQUE", "#1f4e79", 0.55], ["CAFÉ", "#a04000", 0.45]],
});
immeubleHamra("immSlim", 150, 8, {
  style: "bandeau",
  mur: "#ddd2bd",
  bande: "#bfb299",
  contour: "#7f735c",
  vitre: "#2d6a9f",
  volet: "#9c8d72",
  rdc: [["OPTIQUE", "#7a5c2e", 0.5], ["TÉLÉCOM", "#c0392b", 0.5]],
});
immeubleHamra("immVerre", 160, 9, {
  style: "verre",
  hE: 30,
  mur: "#2f8f8a",
  bande: "#d8cdb2",
  contour: "#1d4f55",
  vitre: "#3aa39b",
  volet: "#1d4f55",
  rdc: [["HÔTEL", "#7a5c2e", 1]],
});
immeubleHamra("immMural", 200, 7, {
  style: "bandeau",
  hE: 34,
  mural: 0.52,
  mur: "#d8d4cc",
  bande: "#bdb7a8",
  contour: "#6f6a5c",
  vitre: "#1f4a7a",
  volet: "#7f7a6c",
  rdc: [["CAFÉ", "#d9541e", 0.62], ["ÉPICERIE", "#2e7d32", 0.38]],
});

// ---------- Cafés et restaurants ----------
// Arbre enroulé de guirlandes lumineuses
const arbreLumieres = (cx, haut, rayon) => `
<path d="M${cx},200 Q${cx - 6},${200 - haut / 2} ${cx},${200 - haut}" stroke="#8d6e63" stroke-width="7" fill="none" stroke-linecap="round"/>
${Array.from({ length: 14 }, (_, t) => `<circle cx="${cx + 4 * Math.sin(t * 1.7)}" cy="${196 - t * (haut / 15)}" r="4" fill="#ffd36b" opacity=".3"/><circle cx="${cx + 4 * Math.sin(t * 1.7)}" cy="${196 - t * (haut / 15)}" r="1.9" fill="#fff1b8"/>`).join("")}
<ellipse cx="${cx}" cy="${200 - haut - 4}" rx="${rayon}" ry="${rayon * 0.8}" fill="#7bbf5a" stroke="#3d7a33"/>
<ellipse cx="${cx - rayon * 0.3}" cy="${200 - haut - rayon * 0.3}" rx="${rayon * 0.5}" ry="${rayon * 0.35}" fill="#a3d97f" opacity=".7"/>`;

// Restaurant vitré sur deux niveaux : pavillon éclairé à l'étage, auvent rouge, enseigne ronde, arbres illuminés
svg(
  "restoVerre",
  330,
  200,
  `
<defs>
  <linearGradient id="int" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3b0"/><stop offset="1" stop-color="#d98a3a"/></linearGradient>
  <linearGradient id="brk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8562e"/><stop offset="1" stop-color="#7d2f19"/></linearGradient>
</defs>
<polygon points="14,22 304,8 318,24 14,38" fill="#4f5a5e" stroke="#2b3236" stroke-width="1.5"/>
<rect x="30" y="38" width="276" height="62" fill="url(#int)" stroke="#2f5d4a" stroke-width="2.5"/>
<rect x="30" y="64" width="276" height="9" fill="#c0392b" opacity=".85"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${52 + i * 56}" y="76" width="30" height="14" rx="2" fill="#7b2d1f" opacity=".8"/><circle cx="${67 + i * 56}" cy="72" r="5" fill="#fff6dc" opacity=".8"/>`).join("")}
${Array.from({ length: 7 }, (_, i) => `<line x1="${30 + i * 46}" y1="38" x2="${30 + i * 46}" y2="100" stroke="#2f5d4a" stroke-width="2.5"/>`).join("")}
<polygon points="30,38 120,38 70,100 30,100" fill="#fff" opacity=".13"/>
${[78, 130, 190, 244].map((x) => `<rect x="${x}" y="92" width="34" height="14" fill="#4c4c4c" stroke="#2a2a2a"/><line x1="${x + 5}" y1="96" x2="${x + 29}" y2="96" stroke="#e8e8e8" stroke-width="1.5"/><line x1="${x + 5}" y1="101" x2="${x + 20}" y2="101" stroke="#e8e8e8" stroke-width="1.5"/>`).join("")}
<rect x="22" y="100" width="292" height="12" fill="#cfd6d0" stroke="#7b8580"/>
<rect x="40" y="112" width="270" height="80" fill="url(#brk)" stroke="#2f5d4a" stroke-width="2.5"/>
${[0, 1, 2].map((i) => `<rect x="${108 + i * 70}" y="120" width="60" height="62" fill="#ffd38a" opacity=".6" stroke="#2f5d4a" stroke-width="2"/><circle cx="${138 + i * 70}" cy="132" r="6" fill="#fff3c8" opacity=".9"/>`).join("")}
<path d="M52,150 a14,14 0 0 1 28,0 a14,14 0 0 1 -28,0" fill="none" stroke="#ff4d2e" stroke-width="3"/>
<path d="M92,112 L146,112 L156,134 L82,134 Z" fill="#b3172b"/>
${[0, 1, 2, 3, 4].map((i) => `<path d="M${92 + i * 12.5},112 L${92 + (i + 1) * 12.5},112 L${95 + (i + 1) * 13.5 - 3},134 L${82 + i * 14.8},134 Z" fill="${i % 2 ? "#8c0f20" : "#c41f35"}" opacity=".7"/>`).join("")}
<line x1="199" y1="112" x2="199" y2="196" stroke="#cfd6d0" stroke-width="3"/>
<circle cx="276" cy="140" r="17" fill="#d63a2f" stroke="#fff" stroke-width="2.5"/>
<text x="276" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fff">RESTO</text>
<text x="276" y="148" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#fff">مطعم</text>
<rect x="34" y="176" width="270" height="18" rx="6" fill="#3f7d3a" stroke="#255a2a"/>
${Array.from({ length: 40 }, (_, i) => `<circle cx="${42 + i * 6.6}" cy="${182 + (i % 3) * 3.5}" r="1.5" fill="#ffe08a"/>`).join("")}
<rect x="0" y="192" width="330" height="8" fill="#b9b2a0" stroke="#8d8778"/>
${arbreLumieres(34, 92, 30)}${arbreLumieres(204, 120, 34)}${arbreLumieres(310, 84, 24)}`,
);

// Café années 70 : enseigne bleu nuit, auvent rayé, vitrine, terrasse avec parasols et clients attablés
const client = (x, y, col) =>
  `<circle cx="${x}" cy="${y - 15}" r="5" fill="#e8b98e"/><rect x="${x - 6.5}" y="${y - 10}" width="13" height="15" rx="4.5" fill="${col}"/>`;
svg(
  "cafeTerrasse",
  270,
  165,
  `
<rect x="2" y="20" width="168" height="124" fill="#efe3c9" stroke="#a89572" stroke-width="2"/>
<rect x="-2" y="14" width="176" height="8" fill="#cdbb97" stroke="#8c7a58"/>
<rect x="2" y="24" width="168" height="24" fill="#1f3b57" stroke="#0e1f30"/>
<text x="62" y="43" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="19" fill="#f4d37a">CAFÉ</text>
<text x="132" y="42" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="17" fill="#ff8a65">مقهى</text>
<rect x="8" y="56" width="156" height="42" fill="#2a343b" stroke="#10181d"/>
<rect x="10" y="62" width="152" height="34" fill="#ffd98a" opacity=".5"/>
${[0, 1, 2, 3].map((i) => `<rect x="${16 + i * 38}" y="76" width="22" height="20" fill="#7b4a2e" opacity=".7"/>`).join("")}
<rect x="118" y="58" width="36" height="86" fill="#3b2a22" stroke="#10181d"/><circle cx="148" cy="104" r="2" fill="#f4d37a"/>
${Array.from({ length: 14 }, (_, i) => `<path d="M${2 + i * 12},50 h12 l${i < 7 ? 1 : -1},14 h-12 Z" fill="${i % 2 ? "#f4efe2" : "#c0392b"}" stroke="#00000033" stroke-width=".6"/>`).join("")}
<path d="M2,64 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0 q6,6 12,0" fill="none" stroke="#a02a1d" stroke-width="1"/>
<rect x="132" y="82" width="14" height="14" fill="#2e7d32" rx="3"/><rect x="26" y="96" width="14" height="10" fill="#8d5b3a"/>
<line x1="206" y1="62" x2="206" y2="146" stroke="#555" stroke-width="3"/>
<path d="M174,66 L206,40 L238,66 Z" fill="#f4d03f" stroke="#a37d00"/><path d="M174,66 L190,53 L206,40 L206,66 Z" fill="#c0392b"/><path d="M206,40 L222,53 L238,66 L206,66 Z" fill="#c0392b" opacity=".9"/>
<ellipse cx="206" cy="124" rx="24" ry="5" fill="#f2f2f2" stroke="#999"/><line x1="206" y1="124" x2="206" y2="146" stroke="#777" stroke-width="3"/>
${client(190, 116, "#2c6fa8")}${client(224, 116, "#c0392b")}
<rect x="186" y="124" width="8" height="18" fill="#a02a1d" opacity=".0"/>
<ellipse cx="246" cy="130" rx="16" ry="4" fill="#f2f2f2" stroke="#999"/><line x1="246" y1="130" x2="246" y2="146" stroke="#777" stroke-width="3"/>
<rect x="232" y="126" width="9" height="20" fill="#c0392b" opacity=".85"/><rect x="252" y="126" width="9" height="20" fill="#c0392b" opacity=".85"/>
<rect x="0" y="144" width="270" height="21" fill="#b9b2a0" stroke="#8d8778"/>
<rect x="196" y="122" width="4" height="4" fill="#fff"/><rect x="214" y="122" width="4" height="4" fill="#fff"/>`,
);

// Kiosque à café : comptoir, parasol rayé, tasses
svg(
  "kiosque",
  100,
  130,
  `
<line x1="50" y1="16" x2="50" y2="60" stroke="#555" stroke-width="3"/>
<path d="M4,34 Q50,-6 96,34 Z" fill="#c0392b" stroke="#7b241c"/>
<path d="M4,34 Q20,12 36,34 Z M36,34 Q50,4 64,34 Z M64,34 Q80,12 96,34 Z" fill="#f4efe2" opacity=".9"/>
<rect x="14" y="58" width="72" height="58" fill="#2e7d6b" stroke="#1b4d41" stroke-width="2"/>
<rect x="10" y="54" width="80" height="8" fill="#d8cdb2" stroke="#8c7a58"/>
<rect x="20" y="68" width="60" height="22" fill="#ffe3a8" stroke="#1b4d41"/>
<text x="50" y="84" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#7b241c">قهوة</text>
<rect x="30" y="46" width="8" height="8" rx="2" fill="#fff" stroke="#999"/><rect x="46" y="46" width="8" height="8" rx="2" fill="#fff" stroke="#999"/>
<rect x="20" y="96" width="60" height="20" fill="#1b4d41" opacity=".5"/>
<rect x="8" y="116" width="84" height="14" fill="#b9b2a0" stroke="#8d8778"/>`,
);

// Scooter garé, nez à droite
const scooter = (nom, col) =>
  svg(
    nom,
    90,
    60,
    `
<circle cx="20" cy="46" r="10" fill="#1a1a1a"/><circle cx="20" cy="46" r="4" fill="#aaa"/>
<circle cx="72" cy="46" r="10" fill="#1a1a1a"/><circle cx="72" cy="46" r="4" fill="#aaa"/>
<path d="M6,36 Q8,22 24,21 L48,22 L54,32 L42,42 L10,42 Z" fill="${col}" stroke="#00000066"/>
<rect x="22" y="15" width="28" height="7" rx="3" fill="#1c1c1c"/>
<path d="M56,16 L68,40 L60,46 L50,40 L52,22 Z" fill="${col}" stroke="#00000066"/>
<line x1="63" y1="26" x2="72" y2="46" stroke="#555" stroke-width="3"/>
<line x1="58" y1="14" x2="68" y2="9" stroke="#222" stroke-width="3" stroke-linecap="round"/>
<line x1="64" y1="10" x2="62" y2="2" stroke="#222" stroke-width="1.6"/><ellipse cx="62" cy="2" rx="4" ry="2.4" fill="#9ec3d6" stroke="#222"/>
<rect x="64" y="24" width="6" height="5" rx="2" fill="#fff59d"/><rect x="36" y="42" width="26" height="4" fill="#333"/>`,
  );
scooter("scooterRouge", "#c4262e");
scooter("scooterBleu", "#2c5fa8");

// Lampadaire en fonte, globe lumineux
svg(
  "lampeVille",
  40,
  210,
  `
<rect x="14" y="190" width="12" height="20" fill="#2b2f33"/><rect x="11" y="180" width="18" height="12" fill="#3a4046"/>
<rect x="18" y="30" width="4" height="150" fill="#2b2f33"/>
<path d="M20,34 Q20,8 34,8" fill="none" stroke="#2b2f33" stroke-width="3"/>
<circle cx="34" cy="14" r="8" fill="#fff6d0" stroke="#2b2f33" stroke-width="2"/>
<rect x="28" y="4" width="12" height="4" fill="#2b2f33"/>`,
);

// Ficus de trottoir : tronc court, grosse couronne dense, grille au pied
svg(
  "ficus",
  150,
  190,
  `
<path d="M70,186 L72,112 Q60,100 40,92 M74,112 Q92,100 112,90" stroke="#6d4c41" stroke-width="9" fill="none" stroke-linecap="round"/>
<ellipse cx="75" cy="66" rx="64" ry="48" fill="#2f6b32" stroke="#1b4a22" stroke-width="2"/>
<ellipse cx="36" cy="92" rx="34" ry="26" fill="#2b6230" stroke="#1b4a22"/>
<ellipse cx="116" cy="92" rx="32" ry="25" fill="#35753a" stroke="#1b4a22"/>
<ellipse cx="60" cy="48" rx="34" ry="20" fill="#4d9a48" opacity=".75"/>
<ellipse cx="102" cy="64" rx="26" ry="14" fill="#5aab52" opacity=".6"/>
<ellipse cx="75" cy="187" rx="20" ry="4" fill="#4a4a4a" stroke="#2d2d2d"/>`,
);

// ---------- Fond : skyline de Hamra (tuile de 1000 px, bords bas pour un raccord invisible) ----------
svg(
  "skylineHamra",
  1000,
  260,
  `
${[
  [0, 70, 90, "#c3cdd5"], [70, 56, 150, "#b6c3cd"], [126, 70, 205, "#a7c4c2"], [196, 60, 130, "#c4ccd2"],
  [256, 74, 240, "#b0bfcb"], [330, 54, 175, "#c9d0d4"], [384, 66, 215, "#9fc3c0"], [450, 62, 150, "#c0c9d0"],
  [512, 72, 190, "#b4c2cc"], [584, 58, 120, "#c8cfd3"], [642, 70, 232, "#a9c5c3"], [712, 56, 160, "#bfc8cf"],
  [768, 76, 205, "#b2c0cb"], [844, 60, 125, "#c6ced3"], [904, 52, 100, "#bcc7cf"], [956, 44, 70, "#c3cdd5"],
]
  .map(
    ([x, w, h, c]) => `<rect x="${x}" y="${260 - h}" width="${w}" height="${h}" fill="${c}" stroke="#9aa8b2"/>
${Array.from({ length: Math.floor(h / 14) }, (_, i) => `<rect x="${x + 5}" y="${260 - h + 8 + i * 14}" width="${w - 10}" height="3" fill="#8fa0ab" opacity=".45"/>`).join("")}`,
  )
  .join("")}
<g stroke="#c9a227" stroke-width="2" fill="none">
  <line x1="700" y1="14" x2="700" y2="130"/><line x1="712" y1="14" x2="712" y2="130"/>
  ${Array.from({ length: 8 }, (_, i) => `<line x1="700" y1="${14 + i * 14.5}" x2="712" y2="${28.5 + i * 14.5}"/>`).join("")}
  <line x1="560" y1="14" x2="800" y2="14" stroke-width="3"/><line x1="706" y1="2" x2="640" y2="14"/><line x1="706" y1="2" x2="780" y2="14"/>
  <line x1="580" y1="14" x2="580" y2="46" stroke="#555" stroke-width="1.2"/>
</g>
<rect x="566" y="42" width="30" height="12" fill="#9a7b17"/>`,
);

// ---------- Campus de l'American University of Beirut ----------
// Pin parasol
svg(
  "pin",
  240,
  320,
  `
<path d="M116,320 Q108,230 120,150 Q124,110 128,88" stroke="#6a4a37" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M122,160 Q80,140 56,126 M124,130 Q170,120 192,122" stroke="#6a4a37" stroke-width="6" fill="none" stroke-linecap="round"/>
<ellipse cx="124" cy="82" rx="92" ry="32" fill="#27442a" stroke="#18301b"/>
<ellipse cx="58" cy="124" rx="52" ry="22" fill="#2b4c2d" stroke="#18301b"/>
<ellipse cx="192" cy="118" rx="46" ry="21" fill="#2b4c2d" stroke="#18301b"/>
<ellipse cx="112" cy="116" rx="40" ry="16" fill="#2f5632" stroke="#18301b"/>
<ellipse cx="104" cy="70" rx="46" ry="14" fill="#3f6b3a" opacity=".8"/><ellipse cx="170" cy="100" rx="22" ry="8" fill="#3f6b3a" opacity=".7"/><ellipse cx="48" cy="116" rx="26" ry="8" fill="#3f6b3a" opacity=".7"/>`,
);

// Cyprès
svg(
  "cypres",
  50,
  260,
  `
<path d="M25,0 C46,60 47,200 38,260 H12 C3,200 4,60 25,0 Z" fill="#274628" stroke="#173019"/>
<path d="M25,10 C38,70 40,190 32,256" fill="none" stroke="#3f6b3a" stroke-width="3" opacity=".6"/>
<path d="M20,40 C12,100 14,180 18,250" fill="none" stroke="#173019" stroke-width="3" opacity=".5"/>`,
);

// Mur d'enceinte en pierre dorée, grille et buissons derrière (tuile de 240 px)
svg(
  "murAUB",
  240,
  110,
  `
<defs><linearGradient id="mp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddb97a"/><stop offset="1" stop-color="#c39b5c"/></linearGradient></defs>
${[40, 110, 180].map((x) => `<circle cx="${x}" cy="16" r="26" fill="#3f6b3a" stroke="#27442a"/><circle cx="${x + 12}" cy="8" r="14" fill="#5a9650" opacity=".7"/>`).join("")}
${Array.from({ length: 30 }, (_, i) => `<line x1="${4 + i * 8}" y1="8" x2="${4 + i * 8}" y2="34" stroke="#222" stroke-width="1.6"/><polygon points="${1.5 + i * 8},8 ${4 + i * 8},2 ${6.5 + i * 8},8" fill="#222"/>`).join("")}
<line x1="0" y1="16" x2="240" y2="16" stroke="#222" stroke-width="1.6"/><line x1="0" y1="30" x2="240" y2="30" stroke="#222" stroke-width="1.6"/>
<rect x="0" y="34" width="240" height="76" fill="url(#mp)" stroke="#8d7c58"/>
<rect x="0" y="34" width="240" height="8" fill="#e8d3a0" stroke="#8d7c58"/>
${[56, 70, 84, 98].map((y) => `<line x1="0" y1="${y}" x2="240" y2="${y}" stroke="#a98652" opacity=".6"/>`).join("")}
${Array.from({ length: 24 }, (_, i) => `<line x1="${(i * 37) % 240}" y1="${42 + (i % 4) * 14}" x2="${(i * 37) % 240}" y2="${56 + (i % 4) * 14}" stroke="#a98652" opacity=".6"/>`).join("")}
<rect x="0" y="34" width="14" height="76" fill="#e8d3a0" stroke="#8d7c58"/>`,
);

// Portail principal (Bliss Street) : piliers de pierre, grille, plaque au nom de l'université
svg(
  "porteAUB",
  300,
  230,
  `
<defs><linearGradient id="pp" x1="0" x2="1"><stop offset="0" stop-color="#e2c088"/><stop offset=".5" stop-color="#d4aa68"/><stop offset="1" stop-color="#b98f52"/></linearGradient></defs>
<rect x="56" y="60" width="188" height="170" fill="#274628" opacity=".9"/>
<path d="M50,230 V92 Q150,20 250,92 V230 Z" fill="#4a7a43" opacity=".55"/>
${Array.from({ length: 22 }, (_, i) => `<line x1="${60 + i * 8.7}" y1="${96 - 28 * Math.sin(((i + 0.5) / 22) * Math.PI)}" x2="${60 + i * 8.7}" y2="226" stroke="#1d1d1d" stroke-width="2.2"/>`).join("")}
<path d="M50,92 Q150,20 250,92" fill="none" stroke="#1d1d1d" stroke-width="3"/>
<line x1="50" y1="150" x2="250" y2="150" stroke="#1d1d1d" stroke-width="2.5"/><line x1="150" y1="40" x2="150" y2="226" stroke="#1d1d1d" stroke-width="3.5"/>
<path d="M50,92 Q150,10 250,92 L250,76 Q150,-6 50,76 Z" fill="url(#pp)" stroke="#8d7c58" stroke-width="2"/>
<rect x="96" y="14" width="108" height="34" rx="3" fill="#efe0b8" stroke="#8d7c58" stroke-width="2"/>
<text x="150" y="29" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="8.6" fill="#7b1f2c">AMERICAN UNIVERSITY</text>
<text x="150" y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="8.6" fill="#7b1f2c">OF BEIRUT</text>
${[[6, 44], [250, 44]].map(([x, w]) => `<rect x="${x}" y="64" width="${w}" height="166" fill="url(#pp)" stroke="#8d7c58" stroke-width="2"/>
<rect x="${x - 4}" y="56" width="${w + 8}" height="12" fill="#efdcb0" stroke="#8d7c58"/>
<polygon points="${x - 2},56 ${x + w / 2},30 ${x + w + 2},56" fill="#d4aa68" stroke="#8d7c58" stroke-width="2"/>
<rect x="${x + w / 2 - 6}" y="14" width="12" height="18" rx="2" fill="#fff6d0" stroke="#2b2f33" stroke-width="2"/>
${[90, 110, 130, 150, 170, 190, 210].map((y) => `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#a98652" opacity=".6"/>`).join("")}
<rect x="${x + 6}" y="92" width="${w - 12}" height="30" fill="#efe0b8" stroke="#8d7c58"/>
<text x="${x + w / 2}" y="111" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#7b1f2c">AUB</text>`).join("")}`,
);

// Bâtiment secondaire du campus (fond) : pierre jaune, toit en tuiles, fenêtres à arc
svg(
  "batimentAUB",
  460,
  250,
  `
<defs><linearGradient id="bp" x1="0" x2="1"><stop offset="0" stop-color="#e2bd7e"/><stop offset=".5" stop-color="#d9b06c"/><stop offset="1" stop-color="#c79c5c"/></linearGradient>
<pattern id="tl" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0,7.5 H14 M7,0 V8" stroke="#8a3a25" stroke-width="1" opacity=".5"/></pattern></defs>
<polygon points="0,74 46,26 414,26 460,74" fill="#b5533c" stroke="#7d2f1f" stroke-width="2"/>
<polygon points="0,74 46,26 414,26 460,74" fill="url(#tl)"/>
<rect x="10" y="74" width="440" height="176" fill="url(#bp)" stroke="#8d7c58" stroke-width="2"/>
<rect x="6" y="70" width="448" height="9" fill="#f0ddb2" stroke="#c4a56a"/>
<polygon points="168,74 230,28 292,74" fill="#d9b06c" stroke="#f0ddb2" stroke-width="5" stroke-linejoin="round"/>
<circle cx="230" cy="58" r="7" fill="#6f4a3c" stroke="#f4ead2" stroke-width="2"/>
${Array.from({ length: 9 }, (_, i) => fenArc(26 + i * 47, 92, 22, 44) + fenArc(26 + i * 47, 156, 22, 44)).join("")}
<rect x="170" y="86" width="120" height="164" fill="#d9b06c" stroke="#c4a56a"/>
${[182, 198, 214, 230, 246, 262].map((x) => `<rect x="${x}" y="150" width="7" height="100" fill="#f4ead2" stroke="#c4a56a"/>`).join("")}
<rect x="182" y="144" width="94" height="8" fill="#f0ddb2" stroke="#c4a56a"/>
${fenArc(204, 98, 22, 40)}${fenArc(236, 98, 22, 40)}
<rect x="196" y="172" width="66" height="78" fill="#3b2a22"/>
<rect x="10" y="240" width="440" height="10" fill="#c9b48a" stroke="#8d7c58"/>`,
);

// College Hall : façade en pierre dorée, ailes à pignon, tour de l'horloge, loggia à arcs rouges, grande bannière
const hallArcade = Array.from({ length: 10 }, (_, k) => {
  const x = 337 + k * 45.5,
    blanc = k < 2 || k > 7;
  return `<path d="M${x},330 V252 Q${x + 19},218 ${x + 38},252 V330 Z" fill="${blanc ? "#efe6d0" : "#962032"}" stroke="#5a1520" stroke-width="1"/>
<path d="M${x + 5},330 V256 Q${x + 19},228 ${x + 33},256 V330 Z" fill="#000" opacity=".12"/>
${blanc ? "" : `<circle cx="${x + 19}" cy="268" r="6.5" fill="#f4e9d2" stroke="#d9c9a0"/><polygon points="${x + 19},262 ${x + 15},271 ${x + 23},271" fill="#2e5d2a"/>`}`;
}).join("");
svg(
  "collegeHall",
  1100,
  340,
  `
<defs>
  <linearGradient id="pierre" x1="0" x2="1"><stop offset="0" stop-color="#e4bf80"/><stop offset=".5" stop-color="#dab26e"/><stop offset="1" stop-color="#c79c5c"/></linearGradient>
  <pattern id="assises" width="40" height="14" patternUnits="userSpaceOnUse"><path d="M0,13.5 H40" stroke="#b98f52" stroke-width="1" opacity=".5"/></pattern>
  <pattern id="dent" width="9" height="6" patternUnits="userSpaceOnUse"><rect width="5" height="4" fill="#cfb27a"/></pattern>
  <pattern id="gar" width="6" height="10" patternUnits="userSpaceOnUse"><rect width="1.6" height="10" fill="#8d7c58"/></pattern>
  <linearGradient id="ban" x1="0" x2="1"><stop offset="0" stop-color="#a8213a"/><stop offset=".5" stop-color="#951a31"/><stop offset="1" stop-color="#7e1428"/></linearGradient>
</defs>
<rect x="90" y="324" width="920" height="8" fill="#cdb98e" stroke="#8d7c58"/>

<!-- Aile gauche -->
<rect x="100" y="75" width="225" height="255" fill="url(#pierre)"/><rect x="100" y="75" width="225" height="255" fill="url(#assises)"/>
<polygon points="98,77 212,48 327,77" fill="url(#pierre)" stroke="#f0ddb2" stroke-width="6" stroke-linejoin="round"/>
<circle cx="212" cy="68" r="7" fill="#6f4a3c" stroke="#f4ead2" stroke-width="2.5"/>
<rect x="96" y="75" width="233" height="9" fill="#f0ddb2" stroke="#c4a56a"/>
${[0, 1, 2, 3].map((k) => fenArc(125 + k * 52, 96, 22, 46) + fenArc(125 + k * 52, 166, 22, 46) + fenArc(125 + k * 52, 244, 22, 74)).join("")}
<rect x="96" y="150" width="233" height="5" fill="#f0ddb2" opacity=".8"/><rect x="96" y="222" width="233" height="5" fill="#f0ddb2" opacity=".8"/>
${chaine(100, 84, 330)}${chaine(308, 84, 330)}

<!-- Corps central -->
<rect x="325" y="125" width="477" height="205" fill="url(#pierre)"/><rect x="325" y="125" width="477" height="205" fill="url(#assises)"/>
<rect x="325" y="116" width="477" height="12" fill="#f0ddb2" stroke="#c4a56a"/><rect x="325" y="128" width="477" height="6" fill="url(#dent)"/>
${Array.from({ length: 11 }, (_, k) => fenArc(340 + k * 42, 148, 22, 44)).join("")}
<rect x="325" y="196" width="477" height="6" fill="#f0ddb2" stroke="#c4a56a"/>
<rect x="325" y="204" width="477" height="11" fill="url(#gar)"/><rect x="325" y="202" width="477" height="3" fill="#f0ddb2"/><rect x="325" y="214" width="477" height="5" fill="#f0ddb2" stroke="#c4a56a"/>
<rect x="333" y="221" width="461" height="109" fill="#3b2a22"/>
${hallArcade}
${Array.from({ length: 11 }, (_, k) => `<rect x="${331 + k * 45.5}" y="221" width="7" height="109" fill="#efe3c4" stroke="#c4a56a"/>`).join("")}

<!-- Grande bannière rouge -->
<rect x="488" y="124" width="68" height="94" fill="url(#ban)" stroke="#5a1520"/>
<polygon points="488,218 522,208 556,218" fill="#dab26e"/>
<circle cx="522" cy="152" r="14" fill="#f4e9d2" stroke="#d9c9a0" stroke-width="2"/>
<polygon points="522,142 515,156 529,156" fill="#2e5d2a"/><rect x="520" y="156" width="4" height="6" fill="#5d4037"/>
<text x="522" y="182" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="7.6" fill="#f4e9d2">AMERICAN</text>
<text x="522" y="192" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="7.6" fill="#f4e9d2">UNIVERSITY</text>
<text x="522" y="202" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="7.6" fill="#f4e9d2">OF BEIRUT</text>

<!-- Tour de l'horloge -->
<rect x="640" y="64" width="84" height="70" fill="url(#pierre)" stroke="#c4a56a"/><rect x="640" y="64" width="84" height="70" fill="url(#assises)"/>
<rect x="633" y="56" width="98" height="12" fill="#f0ddb2" stroke="#c4a56a"/><rect x="633" y="68" width="98" height="6" fill="url(#dent)"/>
<rect x="640" y="50" width="84" height="7" fill="#e6cf9c" stroke="#c4a56a"/>
<circle cx="682" cy="98" r="19" fill="#f0ddb2" stroke="#8d7c58" stroke-width="2"/>
<circle cx="682" cy="98" r="15" fill="#fbf6e6" stroke="#6b5a3a"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="${682 + 12.5 * Math.sin((i * Math.PI) / 6)}" y1="${98 - 12.5 * Math.cos((i * Math.PI) / 6)}" x2="${682 + 14 * Math.sin((i * Math.PI) / 6)}" y2="${98 - 14 * Math.cos((i * Math.PI) / 6)}" stroke="#333"/>`).join("")}
<line x1="682" y1="98" x2="682" y2="87" stroke="#222" stroke-width="1.8"/><line x1="682" y1="98" x2="690" y2="102" stroke="#222" stroke-width="1.8"/>
${chaine(640, 76, 134)}${chaine(707, 76, 134)}

<!-- Aile droite -->
<rect x="802" y="105" width="198" height="225" fill="url(#pierre)"/><rect x="802" y="105" width="198" height="225" fill="url(#assises)"/>
<polygon points="800,107 901,82 1002,107" fill="url(#pierre)" stroke="#f0ddb2" stroke-width="6" stroke-linejoin="round"/>
<circle cx="901" cy="98" r="6.5" fill="#6f4a3c" stroke="#f4ead2" stroke-width="2.5"/>
<rect x="798" y="105" width="206" height="9" fill="#f0ddb2" stroke="#c4a56a"/>
${[0, 1, 2].map((k) => fenArc(835 + k * 55, 128, 22, 46) + fenArc(835 + k * 55, 196, 22, 46) + fenArc(835 + k * 55, 262, 22, 56)).join("")}
<rect x="798" y="178" width="206" height="5" fill="#f0ddb2" opacity=".8"/><rect x="798" y="246" width="206" height="5" fill="#f0ddb2" opacity=".8"/>
${chaine(802, 114, 330)}${chaine(983, 114, 330)}
<polygon points="802,125 810,125 810,330 802,330" fill="#000" opacity=".12"/>`,
);
