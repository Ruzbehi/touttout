// Sprites de Zaytouna Bay (2/2) : église Mar Elias, demeures de Wadi Abou Jamil, synagogue, Grand Sérail et maison Elie Saab.

// Toit de tuiles orange : polygone + rangées de tuiles ; pts = sommets du polygone, y0/y1 = étendue verticale des rangées
const toitTuiles = (pts, x0, x1, y0, y1, c = "#c8582f", s = "#8e3a1c") =>
  `<polygon points="${pts}" fill="${c}" stroke="${s}"/>` +
  Array.from({ length: Math.floor((y1 - y0) / 6) }, (_, i) => `<line x1="${x0}" y1="${y0 + 6 + i * 6}" x2="${x1}" y2="${y0 + 6 + i * 6}" stroke="${s}" stroke-opacity=".5"/>`).join("");

// Église maronite Mar Elias : briques rouges, clocher à flèche de tuiles, aile aux œils-de-bœuf
svg(
  "marElias",
  430,
  352,
  `
<defs>
<linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#cf9c76"/><stop offset="1" stop-color="#9a6a4a"/></linearGradient>
<pattern id="bk" width="18" height="9" patternUnits="userSpaceOnUse"><path d="M0,8.5 H18 M9,0 V8.5" stroke="#6e4630" stroke-width=".8" opacity=".4"/></pattern>
</defs>
<rect x="288" y="216" width="142" height="136" fill="url(#br)"/><rect x="288" y="216" width="142" height="136" fill="url(#bk)"/>
${toitTuiles("282,218 434,218 428,200 290,200", 286, 430, 200, 218)}
${[0, 1, 2, 3].map((k) => `<circle cx="${316 + k * 34}" cy="262" r="10" fill="#5a3a2c" stroke="#ecdfc4" stroke-width="3"/>`).join("")}
<rect x="288" y="330" width="142" height="22" fill="#ecdfc4" opacity=".35"/>
<rect x="28" y="152" width="264" height="200" fill="url(#br)"/><rect x="28" y="152" width="264" height="200" fill="url(#bk)"/>
${toitTuiles("20,154 160,124 300,154", 24, 296, 126, 154)}
<rect x="26" y="150" width="268" height="6" fill="#ecdfc4"/><rect x="26" y="330" width="268" height="5" fill="#ecdfc4"/>
<line x1="160" y1="124" x2="160" y2="108" stroke="#5a3a2c" stroke-width="2"/><line x1="154" y1="114" x2="166" y2="114" stroke="#5a3a2c" stroke-width="2"/>
<path d="M50,330 V204 Q50,184 62,172 Q74,184 74,204 V330 Z" fill="#4b2f25" stroke="#ecdfc4" stroke-width="3"/>
${[198, 258].map((y) => `<path d="M236,${y + 34} V${y + 12} Q236,${y} 246,${y - 8} Q256,${y} 256,${y + 12} V${y + 34} Z" fill="#5a3a2c" stroke="#ecdfc4" stroke-width="3"/>`).join("")}
<path d="M276,330 V280 Q276,266 284,258" fill="none"/>
<rect x="112" y="96" width="76" height="256" fill="#b4825f"/><rect x="112" y="96" width="76" height="256" fill="url(#bk)"/>
<rect x="188" y="96" width="14" height="256" fill="#000" opacity=".12"/>
<rect x="108" y="92" width="84" height="8" fill="#ecdfc4" stroke="#b79d68"/>
<path d="M138,154 V122 Q138,110 150,110 Q162,110 162,122 V154 Z" fill="#2c1b15"/><circle cx="150" cy="132" r="6" fill="#c9a227"/>
<path d="M110,92 L150,14 L190,92 Z" fill="#d9692f" stroke="#8e3a1c"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M${150 - 4 - i * 5.2},${30 + i * 8} H${150 + 4 + i * 5.2}" stroke="#8e3a1c" stroke-opacity=".55"/>`).join("")}
<line x1="150" y1="20" x2="150" y2="-0" stroke="#4a4a4a" stroke-width="2"/><line x1="143" y1="7" x2="157" y2="7" stroke="#4a4a4a" stroke-width="2"/>
<path d="M126,352 V318 Q126,302 150,302 Q174,302 174,318 V352 Z" fill="#3a2418" stroke="#ecdfc4" stroke-width="4"/>
<line x1="150" y1="304" x2="150" y2="352" stroke="#ecdfc4"/>`,
);

// Demeure libanaise à trois arcades (loggia) et toit de tuiles à quatre pans ; o = { mur, ombre, toit }
function maisonLiban(nom, w, h, o) {
  const cx = w / 2,
    arc = (x, y, aw, ah, c, f) =>
      `<path d="M${x},${y + ah} V${y + aw / 2} a${aw / 2},${aw / 2} 0 0 1 ${aw},0 V${y + ah} Z" fill="${c}" stroke="${f}"/>`;
  let s = `<defs><linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="${o.mur}"/><stop offset="1" stop-color="${o.ombre}"/></linearGradient></defs>
<rect x="6" y="52" width="${w - 12}" height="${h - 52}" fill="url(#m)" stroke="#8a7650"/>`;
  s += toitTuiles(`2,54 ${w * 0.2},8 ${w * 0.8},8 ${w - 2},54`, 6, w - 6, 8, 54, o.toit, "#8e3a1c");
  s += `<rect x="0" y="52" width="${w}" height="7" fill="${o.toit}" stroke="#8e3a1c"/><rect x="${w * 0.62}" y="-6" width="11" height="20" fill="#b9a58a" stroke="#8a7650"/>`;
  s += `<rect x="${cx - 52}" y="66" width="104" height="44" fill="#6b4a35"/>`;
  for (let k = 0; k < 3; k++) s += arc(cx - 49 + k * 34, 70, 30, 40, "#3d2a1f", "#f1e6c8");
  s += `<rect x="${cx - 56}" y="100" width="112" height="12" fill="#f1e6c8" stroke="#b79d68"/>${Array.from({ length: 14 }, (_, k) => `<line x1="${cx - 52 + k * 8}" y1="100" x2="${cx - 52 + k * 8}" y2="112" stroke="#b79d68"/>`).join("")}`;
  for (const x of [w * 0.12, w * 0.74]) {
    s += arc(x, 70, 24, 40, "#4a5a63", "#f1e6c8") + `<line x1="${x + 12}" y1="70" x2="${x + 12}" y2="110" stroke="#f1e6c8" stroke-width="2"/>`;
    s += arc(x, 138, 24, 40, "#3d2a1f", "#f1e6c8") + `<line x1="${x}" y1="164" x2="${x + 24}" y2="164" stroke="#aaa" stroke-width="1.5" stroke-dasharray="3 2"/>`;
  }
  s += `<rect x="4" y="124" width="${w - 8}" height="5" fill="#f1e6c8" stroke="#b79d68"/>${arc(cx - 20, 142, 40, h - 142, "#4a2f20", "#f1e6c8")}<line x1="${cx}" y1="150" x2="${cx}" y2="${h}" stroke="#f1e6c8"/>`;
  for (let y = 56; y < h - 20; y += 22) s += `<rect x="6" y="${y}" width="${y % 44 ? 14 : 10}" height="11" fill="#f1e6c8" opacity=".75"/><rect x="${w - 6 - (y % 44 ? 14 : 10)}" y="${y}" width="${y % 44 ? 14 : 10}" height="11" fill="#f1e6c8" opacity=".75"/>`;
  s += `<rect x="0" y="${h - 8}" width="${w}" height="8" fill="#c9bfa3"/>`;
  svg(nom, w, h, s);
}
maisonLiban("maison1", 220, 200, { mur: "#ead09a", ombre: "#d3b27a", toit: "#cf5d33" });
maisonLiban("maison2", 200, 190, { mur: "#f2e6c8", ombre: "#d9c9a0", toit: "#c8582f" });
maisonLiban("maison3", 230, 206, { mur: "#e6b9a2", ombre: "#cf977e", toit: "#d0643a" });
maisonLiban("maison4", 210, 196, { mur: "#e8d28f", ombre: "#cdb270", toit: "#bf4f2a" });

// Synagogue Maghen Abraham, vue de face : mur crème, pignon central et parapets à frise de denticules sable doré, pilastres d'angle en pierre,
// fenêtre triple et deux fenêtres arquées, œils-de-bœuf, portique à trois arcades sur colonnes (centre de la façade : x = 170)
const dorSyn = "#e2c184",
  ombSyn = "#b8975a";
// Pilastre de pierre à bossages : x, largeur, haut, bas
const pilastreSyn = (x, w, y0, y1) =>
  `<rect x="${x - 2}" y="${y0 - 8}" width="${w + 4}" height="9" fill="${dorSyn}" stroke="${ombSyn}"/>` +
  Array.from({ length: Math.floor((y1 - y0) / 14) }, (_, i) => `<rect x="${x + (i % 2 ? 1 : 0)}" y="${y0 + i * 14}" width="${w - (i % 2 ? 1 : 0)}" height="13.5" fill="${dorSyn}" stroke="${ombSyn}" stroke-width=".8"/>`).join("");
// Frise de denticules (losanges) sous une corniche : suite de points le long d'un segment
const frise = (x0, y0, x1, y1) => {
  const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 7);
  return Array.from({ length: n }, (_, i) => `<rect x="-2.3" y="-2.3" width="4.6" height="4.6" transform="translate(${x0 + ((i + 0.5) * (x1 - x0)) / n} ${y0 + ((i + 0.5) * (y1 - y0)) / n + 6}) rotate(45)" fill="${dorSyn}" stroke="${ombSyn}" stroke-width=".6"/>`).join("");
};
// Fenêtre arquée à encadrement sable : x, y du haut, largeur, hauteur
const fenetreSyn = (x, y, w, h) =>
  `<path d="M${x},${y + h} V${y + w / 2} a${w / 2},${w / 2} 0 0 1 ${w},0 V${y + h} Z" fill="${dorSyn}" stroke="${ombSyn}"/>
<path d="M${x + 3.5},${y + h - 3} V${y + w / 2} a${w / 2 - 3.5},${w / 2 - 3.5} 0 0 1 ${w - 7},0 V${y + h - 3} Z" fill="#53657c"/>
<rect x="${x + 3.5}" y="${y + h * 0.32}" width="${w - 7}" height="2.4" fill="${dorSyn}"/>`;
svg(
  "synagogue",
  340,
  232,
  `
<defs><linearGradient id="mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9f5ec"/><stop offset="1" stop-color="#ebe3d0"/></linearGradient></defs>
<rect x="8" y="56" width="324" height="170" fill="url(#mu)" stroke="#cfc6b0"/>
<path d="M92,60 L170,14 L248,60 V226 H92 Z" fill="url(#mu)"/>
<polyline points="86,60 170,10 254,60" fill="none" stroke="${dorSyn}" stroke-width="7"/>
<polyline points="86,56.5 170,6.5 254,56.5" fill="none" stroke="${ombSyn}" stroke-width=".8"/>
${frise(90, 57, 168, 11)}${frise(172, 11, 250, 57)}
<rect x="161" y="0" width="18" height="12" fill="${dorSyn}" stroke="${ombSyn}"/><rect x="165" y="-0.5" width="10" height="3" fill="${ombSyn}"/>
<rect x="0" y="52" width="92" height="7" fill="${dorSyn}" stroke="${ombSyn}"/><rect x="248" y="52" width="92" height="7" fill="${dorSyn}" stroke="${ombSyn}"/>
${frise(8, 53, 90, 53)}${frise(250, 53, 332, 53)}
${pilastreSyn(0, 16, 62, 226)}${pilastreSyn(324, 16, 62, 226)}${pilastreSyn(84, 16, 62, 226)}${pilastreSyn(240, 16, 62, 226)}
${[50, 290].map((x) => `<circle cx="${x}" cy="108" r="13" fill="${dorSyn}" stroke="${ombSyn}"/><circle cx="${x}" cy="108" r="9.5" fill="#53657c"/>`).join("")}
${fenetreSyn(112, 80, 22, 62)}${fenetreSyn(206, 80, 22, 62)}
<path d="M144,146 V90 a26,26 0 0 1 52,0 V146 Z" fill="${dorSyn}" stroke="${ombSyn}"/>
<path d="M149,143 V90 a21,21 0 0 1 42,0 V143 Z" fill="#53657c"/>
<rect x="149" y="104" width="42" height="3" fill="${dorSyn}"/><rect x="161.5" y="70" width="2.6" height="73" fill="${dorSyn}"/><rect x="176" y="70" width="2.6" height="73" fill="${dorSyn}"/>
${[155, 170, 185].map((x) => `<path d="M${x - 4.5},104 V93 a4.5,4.5 0 0 1 9,0 V104 Z" fill="#2f3f55"/>`).join("")}
<rect x="156" y="150" width="28" height="12" fill="#fbfaf5" stroke="#9a9078"/>${[0, 1, 2].map((i) => `<line x1="160" y1="${154 + i * 3}" x2="180" y2="${154 + i * 3}" stroke="#7d7358" stroke-width=".8"/>`).join("")}
<path d="M100,226 V196 a15,15 0 0 1 30,0 V226 Z" fill="#3a2e28" stroke="${dorSyn}" stroke-width="5"/>
<path d="M210,226 V196 a15,15 0 0 1 30,0 V226 Z" fill="#3a2e28" stroke="${dorSyn}" stroke-width="5"/>
<path d="M131,226 V182 a39,39 0 0 1 78,0 V226 Z" fill="#2c231f" stroke="${dorSyn}" stroke-width="6"/>
<path d="M155,226 V192 a15,15 0 0 1 30,0 V226 Z" fill="#6b5442" stroke="${dorSyn}" stroke-width="3"/>
<path d="M162,226 V198 a8,8 0 0 1 16,0 V226 Z" fill="#1d1612"/>
${[131, 209].map((x) => `<rect x="${x - 3.5}" y="190" width="7" height="36" fill="#f6f1e6" stroke="#bdb39a"/><rect x="${x - 5.5}" y="187" width="11" height="4" fill="#f6f1e6" stroke="#bdb39a"/>`).join("")}
${[34, 286].map((x) => `<rect x="${x - 13}" y="164" width="26" height="58" fill="${dorSyn}" stroke="${ombSyn}"/><rect x="${x - 9}" y="168" width="18" height="54" fill="#4a2f22"/><line x1="${x}" y1="168" x2="${x}" y2="222" stroke="#2c1a12"/>`).join("")}
<rect x="0" y="222" width="340" height="4" fill="#d6cdb7"/>
<rect x="86" y="224" width="168" height="4" fill="#ddd5c0"/><rect x="80" y="228" width="180" height="4" fill="#cfc7b3"/>`,
);

// Grand Sérail et immeubles ocre à tuiles rouges : rangée lointaine sur la colline
svg(
  "grandSerail",
  600,
  190,
  `
<defs><linearGradient id="o" x1="0" x2="1"><stop offset="0" stop-color="#e8c98c"/><stop offset="1" stop-color="#cfae70"/></linearGradient></defs>
<rect x="0" y="52" width="600" height="138" fill="url(#o)" stroke="#9c8250"/>
${toitTuiles("-4,56 24,16 576,16 604,56", 0, 600, 16, 56, "#c85a32")}
${[90, 330, 500].map((x) => `<rect x="${x}" y="0" width="12" height="22" fill="#b9a58a" stroke="#8a7650"/>`).join("")}
<rect x="250" y="30" width="110" height="160" fill="#efd9a3" stroke="#9c8250"/>${toitTuiles("244,34 255,10 355,10 366,34", 250, 360, 10, 34)}
${[0, 1, 2].map((r) => Array.from({ length: 24 }, (_, i) => `<path d="M${10 + i * 25},${78 + r * 38} v-16 a6,6 0 0 1 12,0 v16 Z" fill="#6b4a35" stroke="#f1e6c8" stroke-width="2"/>`).join("")).join("")}
${Array.from({ length: 24 }, (_, i) => `<path d="M${8 + i * 25},190 v-26 a8,8 0 0 1 16,0 v26 Z" fill="#4a3022"/>`).join("")}
<rect x="0" y="146" width="600" height="5" fill="#f1e6c8" opacity=".7"/>`,
);

// Maison Elie Saab : façade de travertin beige au sommet incurvé, lettres gravées, fenêtres profondément encastrées à lames de verre,
// grandes vitrines au rez-de-chaussée et petits arbres (porte au centre, x = 135)
svg(
  "maisonSaab",
  270,
  250,
  `
<defs>
<linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#e6d9bf"/><stop offset="1" stop-color="#c9b896"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6c3d1"/><stop offset="1" stop-color="#4d6b7c"/></linearGradient>
<clipPath id="f"><path d="M14,250 V32 Q135,6 256,32 V250 Z"/></clipPath>
</defs>
<g clip-path="url(#f)">
<rect width="270" height="250" fill="url(#t)"/>
${Array.from({ length: 36 }, (_, i) => `<line x1="0" y1="${8 + i * 7}" x2="270" y2="${8 + i * 7}" stroke="#a8977a" stroke-opacity=".22"/>`).join("")}
${[48, 102, 156].map((y) => Array.from({ length: 4 }, (_, k) => {
  const x = 38.4 + k * 54.4;
  return `<rect x="${x - 3}" y="${y - 4}" width="36" height="46" fill="#8f7e5e"/><rect x="${x}" y="${y}" width="30" height="40" fill="url(#g)"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${x}" y1="${y + 6 + i * 5}" x2="${x + 30}" y2="${y + 6 + i * 5}" stroke="#2e4452" stroke-opacity=".4"/>`).join("")}<rect x="${x}" y="${y}" width="30" height="7" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="4" height="40" fill="#000" opacity=".16"/>`;
}).join("")).join("")}
<text x="135" y="37" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="5" fill="#9c8a66">ELIE SAAB</text>
<rect x="0" y="196" width="270" height="5" fill="#b7a687"/>
${[30, 180].map((x) => `<rect x="${x}" y="206" width="60" height="44" fill="#7f9ba6"/><rect x="${x}" y="206" width="60" height="44" fill="#f2e6c9" opacity=".3"/>`).join("")}
<path d="M205,248 L209,224 L215,224 L219,248 Z" fill="#111"/><circle cx="212" cy="219" r="3.6" fill="#d6c3a8"/>
<rect x="117" y="204" width="36" height="46" fill="#7a5c33"/><rect x="120" y="207" width="30" height="43" fill="#2e4350"/><line x1="135" y1="207" x2="135" y2="250" stroke="#7a5c33" stroke-width="2"/><rect x="131" y="226" width="1.8" height="9" fill="#e0c068"/><rect x="138" y="226" width="1.8" height="9" fill="#e0c068"/>
<text x="100" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="4.5" letter-spacing="1" fill="#6f5f42">ELIE SAAB</text>
</g>
<path d="M14,250 V32 Q135,6 256,32 V250" fill="none" stroke="#8f7e5e" stroke-width="1.2"/>
${[22, 100].map((x) => `<line x1="${x}" y1="250" x2="${x}" y2="198" stroke="#6d4c41" stroke-width="2.4"/><circle cx="${x}" cy="190" r="14" fill="#4a8f35"/><circle cx="${x - 7}" cy="196" r="10" fill="#5aa13a"/><circle cx="${x + 8}" cy="184" r="10" fill="#79b94a"/>`).join("")}`,
);

// Banc de promenade en bois
svg(
  "banc",
  76,
  38,
  `
<rect x="4" y="12" width="68" height="5" fill="#8a5a3a" stroke="#4e3220"/><rect x="4" y="20" width="68" height="5" fill="#8a5a3a" stroke="#4e3220"/>
<rect x="2" y="2" width="4" height="34" fill="#2c2f31"/><rect x="70" y="2" width="4" height="34" fill="#2c2f31"/>
<rect x="2" y="26" width="72" height="4" fill="#2c2f31"/>`,
);
