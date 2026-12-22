// Sprites de Mar Mikhaël (1/2), de nuit : maisons traditionnelles de Beyrouth avec bar ou café au rez-de-chaussée, escaliers peints, station-service.

// Fenêtre en plein cintre : (x, y) = coin haut gauche ; allumee = lumière chaude, sinon vitre sombre
const archeMM = (x, y, w, h, allumee, cadre = "#d8c7a8") => {
  const d = `M${x},${y + h} V${y + w / 2} a${w / 2},${w / 2} 0 0 1 ${w},0 V${y + h} Z`;
  return `<path d="${d}" fill="${allumee ? "#ffc766" : "#1a2140"}" stroke="${cadre}" stroke-width="2.6"/><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${allumee ? "#8a5a30" : cadre}" stroke-width="1.2"/><line x1="${x}" y1="${y + w / 2 + 2}" x2="${x + w}" y2="${y + w / 2 + 2}" stroke="${allumee ? "#8a5a30" : cadre}" stroke-width="1.2"/>`;
};

// Volet à persiennes
const voletMM = (x, y, w, h, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#10101c"/>` +
  Array.from({ length: Math.floor(h / 5) }, (_, i) => `<line x1="${x + 1}" y1="${y + 4 + i * 5}" x2="${x + w - 1}" y2="${y + 4 + i * 5}" stroke="#000" stroke-opacity=".4"/>`).join("");

// Garde-corps en fer forgé
const ferMM = (x, y, w) =>
  `<rect x="${x}" y="${y}" width="${w}" height="2.4" fill="#0e0e16"/>` +
  Array.from({ length: Math.floor(w / 6) + 1 }, (_, i) => `<line x1="${x + i * 6}" y1="${y}" x2="${x + i * 6}" y2="${y + 16}" stroke="#0e0e16" stroke-width="1.3"/>`).join("") +
  `<rect x="${x - 3}" y="${y + 16}" width="${w + 6}" height="5" fill="#cbbb9c" stroke="#3a3040"/>`;

// Enseigne au néon : halo (contour épais translucide) puis lettres claires
const neonMM = (t, x, y, taille, c) => {
  const a = `x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="${taille}"`;
  return `<text ${a} fill="${c}" stroke="${c}" stroke-width="5" stroke-opacity=".28">${t}</text><text ${a} fill="#fff" stroke="${c}" stroke-width="1">${t}</text>`;
};

// Maison traditionnelle mitoyenne
// o = { etages, mur, mur2, volets, toit ("tuiles" | "pierre" | "plat"), triple (triple arcade centrale), enseigne, neon, auvent, salle (lumière du bar), vigne, vertical (enseigne verticale) }
function maisonMM(nom, w, o) {
  const top = 46,
    fh = 72,
    rdc = 94,
    h = top + o.etages * fh + rdc,
    y0 = top + o.etages * fh;
  let s = `<defs>
<linearGradient id="mw" x1="0" x2="1"><stop offset="0" stop-color="${o.mur}"/><stop offset="1" stop-color="${o.mur2}"/></linearGradient>
<linearGradient id="mn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1030" stop-opacity=".5"/><stop offset=".55" stop-color="#0c1030" stop-opacity=".18"/><stop offset="1" stop-color="#ff9a40" stop-opacity=".22"/></linearGradient>
<linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="${o.salle}"/></linearGradient></defs>
<rect x="0" y="${top - 6}" width="${w}" height="${h - top + 6}" fill="url(#mw)"/><rect x="0" y="${top - 6}" width="${w}" height="${h - top + 6}" fill="url(#mn)"/>`;

  if (o.toit === "tuiles") {
    s += `<path d="M0,${top - 4} L${w * 0.16},8 H${w * 0.84} L${w},${top - 4} Z" fill="#8e3b30" stroke="#4a1c18" stroke-width="1.6"/>`;
    for (let y = 15; y < top - 6; y += 7) {
      const m = (w * 0.16 * (top - 4 - y)) / (top - 12);
      s += `<line x1="${m}" y1="${y}" x2="${w - m}" y2="${y}" stroke="#5c231d"/>`;
    }
    s += `<rect x="${w * 0.66}" y="0" width="12" height="18" fill="#6a5040" stroke="#2a1c14"/>`;
  } else if (o.toit === "pierre") {
    s += `<rect x="0" y="${top - 30}" width="${w}" height="5" fill="#cbbb9c" stroke="#4a4040"/>`;
    for (let x = 6; x < w - 4; x += 12) s += `<path d="M${x},${top - 25} q-3,9 0,19 h5 q3,-10 0,-19 Z" fill="#b8a98c"/>`;
  } else {
    s += `<rect x="0" y="${top - 16}" width="${w}" height="10" fill="${o.mur2}" stroke="#20182a"/><rect x="${w * 0.12}" y="12" width="30" height="24" fill="#5c6068" stroke="#2a2c30"/><path d="M${w * 0.12 + 4},36 v-6 M${w * 0.12 + 26},36 v-6" stroke="#2a2c30" stroke-width="2"/>
<circle cx="${w * 0.72}" cy="26" r="11" fill="#8a9098" stroke="#2a2c30"/><line x1="${w * 0.72}" y1="26" x2="${w * 0.72 + 9}" y2="18" stroke="#2a2c30" stroke-width="2"/>`;
  }
  s += `<rect x="0" y="${top - 6}" width="${w}" height="6" fill="#cbbb9c" stroke="#3a3040"/>`;

  for (let f = 0; f < o.etages; f++) {
    const y = top + f * fh;
    if (o.triple) {
      const bw = Math.min(108, w - 84),
        x = (w - bw) / 2,
        aw = bw / 3 - 4;
      [0, 1, 2].forEach((i) => (s += archeMM(x + i * (bw / 3) + 2, y + 12 - (i === 1 ? 4 : 0), aw, 50 + (i === 1 ? 4 : 0), (f + i + w) % 4 !== 0)));
      s += ferMM(x - 8, y + 44, bw + 16);
      [12, w - 36].forEach((sx, i) => {
        const allumee = (f * 3 + i + w) % 3 === 0;
        s += archeMM(sx + 3, y + 16, 18, 42, allumee) + voletMM(sx - 5, y + 26, 8, 32, o.volets) + voletMM(sx + 21, y + 26, 8, 32, o.volets);
      });
    } else {
      const n = Math.max(2, Math.floor(w / 62)),
        pas = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * pas + pas / 2 - 12,
          allumee = (f * 5 + i * 2 + w) % 3 !== 0;
        s += archeMM(x, y + 14, 24, 46, allumee) + voletMM(x - 11, y + 26, 10, 34, o.volets) + voletMM(x + 25, y + 26, 10, 34, o.volets);
      }
      s += ferMM(10, y + 46, w - 20);
    }
    s += `<rect x="0" y="${y + fh - 4}" width="${w}" height="3" fill="#000" opacity=".22"/>`;
  }
  // climatiseur et traces d'usure sur le crépi
  s += `<rect x="${w - 30}" y="${top + 2}" width="16" height="10" fill="#b8bcc0" stroke="#44484c"/><path d="M${w * 0.1},${top} q3,30 -1,52 M${w * 0.62},${y0 - 30} q-2,14 1,30" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none"/>`;

  // rez-de-chaussée : devanture de bar en bois, salle éclairée, bouteilles, comptoir et clients en contre-jour, porte en arc
  const lb = w * 0.62;
  s += `<rect x="0" y="${y0}" width="${w}" height="${rdc}" fill="#2a1d22"/><rect x="0" y="${y0}" width="${w}" height="4" fill="#cbbb9c"/>
<rect x="8" y="${y0 + 36}" width="${lb}" height="${rdc - 36}" fill="#120c12"/><rect x="12" y="${y0 + 40}" width="${lb - 8}" height="${rdc - 46}" fill="url(#ms)"/>`;
  [50, 62].forEach((dy) => {
    s += `<rect x="16" y="${y0 + dy + 9}" width="${lb - 16}" height="2" fill="#5a3418"/>`;
    for (let x = 18; x < lb; x += 7) s += `<rect x="${x}" y="${y0 + dy - ((x * 7) % 4)}" width="4" height="${9 + ((x * 7) % 4)}" rx="1" fill="${["#2e7d4a", "#8a2a3a", "#c98a20", "#dfe8ea"][(x + dy) % 4]}"/>`;
  });
  for (let i = 0; i < Math.floor(lb / 34); i++) {
    const x = 26 + i * 34 + ((i * 11) % 9);
    s += `<circle cx="${x}" cy="${y0 + 68 + (i % 2) * 3}" r="6" fill="#2a1418"/><path d="M${x - 10},${y0 + rdc - 6} q0,-18 10,-18 q10,0 10,18 Z" fill="#2a1418"/>`;
  }
  s += `<rect x="12" y="${y0 + rdc - 16}" width="${lb - 8}" height="4" fill="#8a5a30"/><line x1="${8 + lb / 2}" y1="${y0 + 40}" x2="${8 + lb / 2}" y2="${y0 + rdc - 16}" stroke="#2a1d22" stroke-width="3"/>`;
  const px = lb + 8 + (w - lb - 8 - 34) / 2;
  s += `<path d="M${px},${h} V${y0 + 52} a17,17 0 0 1 34,0 V${h} Z" fill="#ffd88a" stroke="#cbbb9c" stroke-width="3"/><rect x="${px + 5}" y="${y0 + 56}" width="11" height="${rdc - 58}" fill="#4a2c22"/>
<rect x="${w / 2 - 62}" y="${y0 + 7}" width="124" height="21" rx="3" fill="#14101c" stroke="${o.neon}" stroke-width="1.4"/>${neonMM(o.enseigne, w / 2, y0 + 23, 12.5, o.neon)}
<path d="M4,${y0 + 30} h${lb + 8} l5,13 h${-lb - 18} Z" fill="${o.auvent}" stroke="#000" stroke-opacity=".4"/>`;
  for (let x = 3; x < lb + 10; x += 12) s += `<path d="M${x},${y0 + 43} q6,8 12,0 Z" fill="${o.auvent}"/>`;

  if (o.vertical)
    s += `<line x1="${w - 16}" y1="${y0 - 80}" x2="${w - 2}" y2="${y0 - 80}" stroke="#222"/><rect x="${w - 24}" y="${y0 - 82}" width="20" height="70" rx="3" fill="#14101c" stroke="#ffd24a" stroke-width="1.4"/>${[...o.vertical].map((c, i) => neonMM(c, w - 14, y0 - 62 + i * 20, 15, "#ffd24a")).join("")}`;
  if (o.vigne)
    for (let i = 0; i < 46; i++) {
      const u = i / 46,
        x = 8 + Math.sin(i * 2.7) * 9 + Math.max(0, 1 - u * 3) * (i % 7) * 11,
        y = top + u * (y0 - top + 34);
      s += `<circle cx="${Math.max(5, x)}" cy="${y}" r="${5 + (i % 4)}" fill="${["#1f4a2e", "#2b5e38", "#b03a78", "#1f4a2e", "#d0508e"][i % 5]}"/>`;
    }
  s += `<line x1="1" y1="${top}" x2="1" y2="${h}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  svg(nom, w, h, s);
}

maisonMM("mmJaune", 230, { etages: 2, mur: "#c99a45", mur2: "#a87c34", volets: "#2f5a48", toit: "tuiles", triple: true, enseigne: "ANISE", neon: "#ffb13c", auvent: "#7a2430", salle: "#e0782a", vertical: "SUD" });
maisonMM("mmRose", 200, { etages: 2, mur: "#b9787c", mur2: "#985e68", volets: "#3a2c3e", toit: "pierre", triple: false, enseigne: "RADIO BEIRUT", neon: "#ff4fa0", auvent: "#1c1c26", salle: "#d23a6a" });
maisonMM("mmPierre", 226, { etages: 2, mur: "#b5a285", mur2: "#94826a", volets: "#6a2a2a", toit: "tuiles", triple: true, enseigne: "KALEI CAFÉ", neon: "#5ee0c0", auvent: "#2f5d50", salle: "#c99a50", vigne: true });
maisonMM("mmPub", 176, { etages: 1, mur: "#8f93a8", mur2: "#6f7490", volets: "#274a63", toit: "plat", triple: false, enseigne: "THE ALLEY PUB", neon: "#4fd8ff", auvent: "#274a63", salle: "#3a7ab0" });
maisonMM("mmBrique", 214, { etages: 3, mur: "#a8573f", mur2: "#8a4232", volets: "#d8cdb4", toit: "plat", triple: false, enseigne: "ARAK & MEZZÉ", neon: "#ff6a4a", auvent: "#c9a24a", salle: "#d0602a", vigne: true });
maisonMM("mmVerte", 196, { etages: 1, mur: "#6f9a8c", mur2: "#557c72", volets: "#e0d3b0", toit: "tuiles", triple: false, enseigne: "بار الحيّ", neon: "#b07aff", auvent: "#5a3a7a", salle: "#8a4ab8" });
maisonMM("mmSable", 220, { etages: 2, mur: "#c2a672", mur2: "#a48856", volets: "#3d5a38", toit: "pierre", triple: true, enseigne: "CAFÉ YOUNES", neon: "#ffe27a", auvent: "#8a4a2a", salle: "#d98c30" });

// Escaliers peints (daraj) montant vers Achrafieh entre deux murs, maison éclairée au sommet
// DARAJ_MM : géométrie des marches dans le sprite (axe, bas, haut, largeurs) pour y faire grimper des passants
const DARAJ_MM = { w: 250, h: 390, cx: 125, bas: 390, haut: 128, l0: 196, l1: 78 };
(() => {
  const { w, h, cx, bas, haut, l0, l1 } = DARAJ_MM,
    n = 24,
    pas = (bas - haut) / n,
    larg = (i) => l0 - ((l0 - l1) * i) / n,
    couleurs = ["#2f8f8a", "#d9b43a", "#3a62a8", "#b8483c", "#4a8a4a", "#8a8a92", "#c9702e", "#6a4a8a"];
  let s = `<rect x="0" y="120" width="${w}" height="${h - 120}" fill="#241e2e"/>
<rect x="66" y="22" width="118" height="${haut - 22}" fill="#8a6a50"/><path d="M62,24 L84,4 H166 L188,24 Z" fill="#7a3228"/>${[76, 105, 134, 157].map((x, i) => archeMM(x, 46 + (i === 1 || i === 2 ? -4 : 0), 18, 44, i !== 3)).join("")}${ferMM(70, 82, 110)}
<path d="M0,56 H66 V${h} H0 Z" fill="#6e5a62"/><path d="M184,76 H${w} V${h} H184 Z" fill="#7a6a58"/>
${[[14, 80, 1], [36, 80, 0], [14, 150, 0], [14, 226, 1], [216, 100, 0], [216, 176, 1], [228, 250, 0]].map(([x, y, a]) => archeMM(x, y, 18, 36, a)).join("")}`;
  for (let i = 0; i < n; i++) {
    const y = bas - (i + 1) * pas,
      a = larg(i),
      b = larg(i + 1);
    s += `<path d="M${cx - a / 2},${y + pas} L${cx - b / 2},${y} H${cx + b / 2} L${cx + a / 2},${y + pas} Z" fill="${couleurs[i % couleurs.length]}"/><rect x="${cx - b / 2}" y="${y}" width="${b}" height="3" fill="#d8d0c0"/>`;
  }
  s += `<path d="M${cx - l0 / 2},${bas} L${cx - l1 / 2},${haut}" stroke="#15141c" stroke-width="4"/><path d="M${cx + l0 / 2},${bas} L${cx + l1 / 2},${haut}" stroke="#15141c" stroke-width="4"/>`;
  [[20, 300, 26], [6, 344, 30], [46, 236, 18], [234, 318, 28], [214, 354, 24], [196, 214, 20], [70, 140, 14], [182, 134, 16]].forEach(([x, y, r], i) => {
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? "#1d4230" : "#26553a"}"/><circle cx="${x + r * 0.5}" cy="${y - r * 0.6}" r="${r * 0.6}" fill="#2e6644"/>`;
  });
  [[52, 290], [200, 252], [78, 178]].forEach(([x, y]) => {
    s += `<rect x="${x - 1.5}" y="${y}" width="3" height="${50}" fill="#15141c"/><circle cx="${x}" cy="${y}" r="13" fill="#ffd870" opacity=".25"/><circle cx="${x}" cy="${y}" r="5" fill="#fff0b0"/>`;
  });
  s += `<rect x="4" y="296" width="44" height="20" fill="#14101c" stroke="#ffd24a"/>${neonMM("DARAJ", 26, 311, 11, "#ffd24a")}`;
  svg("mmDaraj", w, h, s);
})();

// Station-service : maison de pierre derrière, grand auvent jaune à liseré bleu, pompes et totem IPT
(() => {
  const w = 640,
    h = 310,
    losange = (x, y, r) =>
      `<path d="M${x},${y - r} L${x + r},${y} L${x},${y + r} L${x - r},${y} Z" fill="#fff" stroke="#1f3f9a" stroke-width="${r * 0.18}"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#f2b414"/>${[-0.2, 0, 0.2].map((d) => `<line x1="${x - r * 0.45}" y1="${y + r * d}" x2="${x + r * 0.45}" y2="${y + r * d}" stroke="#fff" stroke-width="1.2"/>`).join("")}`;
  let s = `<defs><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7d0" stop-opacity=".6"/><stop offset="1" stop-color="#fff7d0" stop-opacity=".05"/></linearGradient></defs>
<rect x="70" y="80" width="200" height="${h - 80}" fill="#7a6a58"/><path d="M64,82 L90,58 H250 L276,82 Z" fill="#7a3228"/>`;
  for (let y = 88; y < h - 6; y += 16) for (let x = 72 + ((y / 16) % 2) * 14; x < 252; x += 28) s += `<rect x="${x}" y="${y}" width="24" height="12" fill="#8d7c66" opacity=".7"/>`;
  s += `${archeMM(96, 90, 26, 44, true)}${archeMM(158, 90, 26, 44, false)}${archeMM(216, 90, 26, 44, true)}
<rect x="90" y="170" width="160" height="30" fill="#f4f2ea"/><text x="170" y="184" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="12" fill="#1f3f9a">MAR MIKHAEL</text><text x="170" y="196" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="11" fill="#1f3f9a">STATION</text>
<rect x="88" y="214" width="72" height="${h - 214}" fill="#ffe4a0"/><rect x="178" y="214" width="72" height="${h - 214}" fill="#ffe4a0"/>${[92, 108, 124, 140, 182, 198, 214, 230].map((x, i) => `<rect x="${x}" y="${232 + (i % 3) * 4}" width="12" height="22" fill="${["#c4262e", "#2c6fa8", "#2e7d32"][i % 3]}"/>`).join("")}
<rect x="300" y="174" width="${w - 320}" height="${h - 174}" fill="url(#st)"/>
<rect x="286" y="166" width="${w - 290}" height="10" fill="#fffbe6"/>
<rect x="276" y="120" width="${w - 276}" height="46" fill="#f6c915" stroke="#9a7c08"/><rect x="276" y="158" width="${w - 276}" height="8" fill="#1f3f9a"/><rect x="276" y="120" width="${w - 276}" height="4" fill="#fff3a0"/>
${losange(330, 140, 17)}<rect x="552" y="127" width="64" height="27" fill="#1f3f9a"/><text x="584" y="148" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="22" fill="#fff">IPT</text>
<text x="452" y="148" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="17" fill="#1f3f9a">SAHTEIN • 24/24</text>`;
  [316, 590].forEach((x) => (s += `<rect x="${x}" y="166" width="20" height="${h - 166}" fill="#e8e8e2" stroke="#8a8a86"/><rect x="${x + 4}" y="200" width="12" height="50" fill="#2a8a4a"/>`));
  [392, 500].forEach((x) => {
    s += `<rect x="${x}" y="228" width="36" height="${h - 228}" rx="4" fill="#f4f4f0" stroke="#55585c"/><rect x="${x + 5}" y="236" width="26" height="18" fill="#123a22"/><text x="${x + 18}" y="249" text-anchor="middle" font-family="monospace" font-size="9" fill="#7dff9a">95.00</text><rect x="${x}" y="262" width="36" height="9" fill="#1f3f9a"/><path d="M${x + 36},252 q16,6 8,34 q-4,10 -8,2" stroke="#15151a" stroke-width="2.4" fill="none"/>`;
  });
  s += `<rect x="28" y="40" width="9" height="${h - 40}" fill="#2a3a7a"/><rect x="2" y="4" width="62" height="56" rx="6" fill="#1f3f9a" stroke="#fff" stroke-width="1.6"/>${losange(33, 25, 16)}<text x="33" y="55" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="15" fill="#fff">IPT</text>
<rect x="6" y="68" width="20" height="96" fill="#1f8a44" stroke="#fff"/><text transform="translate(21,116) rotate(-90)" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#fff">premium</text>
<rect x="40" y="90" width="28" height="60" fill="#14101c" stroke="#fff"/>${["95", "98", "DSL"].map((t, i) => `<text x="54" y="${106 + i * 18}" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="10" fill="#ffb13c">${t}</text>`).join("")}`;
  svg("mmStation", w, h, s);
})();
