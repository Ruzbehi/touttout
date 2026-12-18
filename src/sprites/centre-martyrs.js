// Sprites du centre-ville (2/2) : An-Nahar, place des Martyrs (statue, UFA, Virgin Megastore), mosquée Mohammad el Amine, cathédrale Saint-Georges, drapeau libanais.

// Drapeau libanais (bandes rouge, blanche, rouge ; cèdre vert) : dessiné par le code avec une ondulation
svg(
  "drapeauLiban",
  60,
  40,
  `
<rect width="60" height="40" fill="#fff"/><rect width="60" height="10" fill="#d4262d"/><rect y="30" width="60" height="10" fill="#d4262d"/>
<g fill="#2e8b3e"><polygon points="30,9 38,19 33,19 40,26 34,26 41,32 19,32 26,26 20,26 27,19 22,19"/></g><rect x="29" y="31" width="2.4" height="3" fill="#6b4a2a"/>`,
);

// Siège du journal An-Nahar : tour de verre à gauche, façade blanche à bandeaux, grande bannière bleue, bloc voisin à toit-jardin
svg(
  "anNahar",
  390,
  360,
  `
<defs><linearGradient id="vg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ec0d6"/><stop offset="1" stop-color="#4a6c86"/></linearGradient>
<linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#f6f6f2"/><stop offset="1" stop-color="#d9dad6"/></linearGradient>
<linearGradient id="ba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6db3"/><stop offset="1" stop-color="#17407a"/></linearGradient></defs>
<rect x="6" y="40" width="72" height="320" rx="14" fill="url(#vg)" stroke="#3c5a70"/>
${Array.from({ length: 31 }, (_, i) => `<line x1="8" y1="${48 + i * 10}" x2="76" y2="${48 + i * 10}" stroke="#fff" stroke-opacity=".35"/>`).join("")}
${Array.from({ length: 5 }, (_, i) => `<line x1="${18 + i * 14}" y1="42" x2="${18 + i * 14}" y2="360" stroke="#2c4458" stroke-opacity=".4"/>`).join("")}
<rect x="70" y="30" width="186" height="330" fill="url(#bl)" stroke="#b6b7b2"/>
<rect x="66" y="22" width="194" height="12" fill="#fff" stroke="#b6b7b2"/>
${Array.from({ length: 12 }, (_, r) => (r > 5 && r < 11 ? "" : Array.from({ length: 10 }, (_, c) => `<rect x="${80 + c * 17.5}" y="${46 + r * 24}" width="12" height="14" fill="#3a4e66"/><rect x="${80 + c * 17.5}" y="${46 + r * 24}" width="12" height="3" fill="#8aa6c0" opacity=".6"/>`).join(""))).join("")}
${Array.from({ length: 5 }, (_, r) => `<rect x="76" y="${44 + 6 * 24 + r * 24 - 2}" width="42" height="16" fill="#3a4e66"/><rect x="182" y="${44 + 6 * 24 + r * 24 - 2}" width="72" height="16" fill="#3a4e66"/>`).join("")}
<rect x="118" y="170" width="64" height="150" fill="url(#ba)" stroke="#0f2e5a" stroke-width="2"/>
<path d="M124,320 L128,264 Q138,248 150,252 Q162,248 172,264 L176,320 Z" fill="#0d1f3c"/><path d="M141,251 L150,282 L159,251 Z" fill="#e8eef6"/><path d="M141,251 L136,268 L148,264 Z M159,251 L164,268 L152,264 Z" fill="#16335c"/>
<rect x="144" y="238" width="12" height="14" fill="#9fc0e0"/><ellipse cx="150" cy="214" rx="17" ry="22" fill="#c4dcf2"/>
<path d="M132,208 Q128,182 150,180 Q172,182 168,208 Q162,192 150,194 Q138,192 132,208 Z" fill="#0b1a33"/>
<path d="M136,212 Q150,248 164,212 Q164,230 150,236 Q136,230 136,212 Z" fill="#5d83ad" opacity=".55"/>
<path d="M139,205 l8,-2 M153,203 l8,2" stroke="#0b1a33" stroke-width="2"/><ellipse cx="143" cy="209" rx="2.4" ry="1.4" fill="#0b1a33"/><ellipse cx="157" cy="209" rx="2.4" ry="1.4" fill="#0b1a33"/><path d="M150,212 l-2,10 h4 z" fill="#7da3c8"/>
<rect x="256" y="104" width="124" height="256" fill="url(#bl)" stroke="#b6b7b2"/>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => Array.from({ length: 6 }, (_, c) => `<rect x="${264 + c * 19}" y="${126 + r * 22}" width="13" height="12" fill="#3a4e66"/>`).join("")).join("")}
<rect x="256" y="98" width="124" height="10" fill="#fff" stroke="#b6b7b2"/>
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="${266 + i * 15}" cy="${92 - (i % 3) * 2}" rx="11" ry="9" fill="${i % 2 ? "#4f8a3c" : "#3f7a35"}"/>`).join("")}
<rect x="268" y="200" width="82" height="26" fill="#b3202b"/><text x="309" y="219" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="15" fill="#fff">ثورة</text>
<text x="76" y="20" font-family="Arial, sans-serif" font-weight="bold" font-size="22" letter-spacing="3" fill="#2b2f33">النهار</text>
<text x="156" y="20" font-family="Arial, sans-serif" font-weight="bold" font-size="14" letter-spacing="3" fill="#2b2f33">AN-NAHAR</text>
<rect x="0" y="332" width="390" height="28" fill="#222a30"/><rect x="40" y="336" width="190" height="22" fill="#4f6a7c" opacity=".7"/>`,
);

// Monument des Martyrs : groupe de bronze (la femme à la torche, le jeune homme, le blessé couché) sur un rocher et un socle couverts de graffitis
svg(
  "statueMartyrs",
  340,
  420,
  `
<defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#4a5256"/><stop offset=".5" stop-color="#262b2e"/><stop offset="1" stop-color="#171a1c"/></linearGradient></defs>
<polygon points="6,418 40,396 300,396 334,418" fill="#7a7c80"/><polygon points="22,402 52,384 288,384 318,402" fill="#92949a"/>
<polygon points="44,316 82,308 82,386 44,394" fill="#3aa56b"/><polygon points="44,316 82,308 82,350 44,358" fill="#2f6fd0"/>
<polygon points="44,344 82,338 82,360 44,368" fill="#f0c53a"/><path d="M50,320 q10,10 0,24 q14,-6 18,-22 M52,356 q10,-8 22,0" stroke="#d94a8c" stroke-width="3" fill="none"/>
<rect x="82" y="308" width="176" height="78" fill="#ebe7df" stroke="#9a968c"/>
<polygon points="258,308 296,316 296,394 258,386" fill="#2e8a4c"/><polygon points="258,350 296,356 296,380 258,372" fill="#f08a2a"/><path d="M264,326 q12,8 24,0 M266,344 q14,-6 22,6" stroke="#f7e9a8" stroke-width="3" fill="none"/>
<path d="M150,326 q22,-14 42,-2 q-4,14 -18,22 q-14,6 -24,-8 z" fill="#171717"/><path d="M146,344 q30,-6 58,4 l-4,12 q-26,-8 -52,-4 z" fill="#2a2a2a"/>
<text x="168" y="372" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="26" fill="#111">ثورتنا</text><text x="132" y="338" font-family="Arial, sans-serif" font-weight="bold" font-size="18" fill="#111">ثورة</text>
<text x="96" y="383" font-family="Arial, sans-serif" font-weight="bold" font-size="9" fill="#b33">OMAR</text>
<polygon points="112,310 118,258 128,226 156,210 196,214 218,246 214,284 232,312" fill="#e2ded4" stroke="#8a867c"/>
<path d="M128,262 l16,-6 M170,242 l20,8 M150,292 l30,-4" stroke="#444" stroke-width="2" fill="none"/><path d="M180,270 q8,-8 14,2" stroke="#d94a8c" stroke-width="2.5" fill="none"/>
<path d="M134,108 Q96,122 78,178 Q90,200 108,180 Q116,204 128,192 Q124,152 140,128 Z" fill="#1d2123"/>
<path d="M122,218 Q124,176 128,134 Q130,114 140,108 L158,108 Q166,124 168,150 Q172,190 176,218 Z" fill="url(#br)"/>
<path d="M126,150 Q124,184 122,214 M150,130 Q154,170 152,214" stroke="#6a7478" stroke-width="1.6" opacity=".55" fill="none"/>
<path d="M158,118 Q168,150 162,178" stroke="#32393c" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M135,114 Q116,98 112,74 Q108,60 106,48" stroke="url(#br)" stroke-width="11" fill="none" stroke-linecap="round"/>
<rect x="102" y="22" width="7" height="30" rx="2" fill="#2a2f32"/><path d="M99,24 Q105,0 112,24 Q106,17 99,24 Z" fill="#e0a830"/>
<rect x="143" y="98" width="9" height="12" fill="#2c3235"/><ellipse cx="148" cy="88" rx="10.5" ry="13" fill="url(#br)"/><circle cx="141" cy="80" r="6.5" fill="#1c2022"/>
<path d="M190,218 Q188,190 190,162 M206,218 Q208,190 204,162" stroke="url(#br)" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M184,164 Q182,132 186,116 Q196,108 210,116 Q214,132 208,164 Z" fill="url(#br)"/>
<path d="M210,120 Q228,130 232,148 M186,120 Q176,136 178,152" stroke="url(#br)" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="198" cy="100" r="10" fill="url(#br)"/><path d="M188,98 Q198,84 209,98 Q202,92 188,98 Z" fill="#1c2022"/>
<path d="M232,266 Q216,250 204,238" stroke="url(#br)" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M178,290 Q206,270 238,260 L252,278 Q228,294 196,304 Z" fill="url(#br)"/>
<path d="M186,298 Q160,272 138,288 Q124,298 112,308 M198,304 Q170,310 134,314" stroke="url(#br)" stroke-width="12" fill="none" stroke-linecap="round"/>
<ellipse cx="258" cy="264" rx="11" ry="12" fill="url(#br)" transform="rotate(-20 258 264)"/><path d="M248,258 Q258,248 270,258 L268,264 Q258,258 250,266 Z" fill="#1c2022"/>
<path d="M190,292 Q214,276 240,266" stroke="#6a7478" stroke-width="1.6" opacity=".5" fill="none"/>`,
);

// Mur bas couvert de graffitis (place des Martyrs)
svg(
  "murGraffiti",
  220,
  64,
  `
<rect width="220" height="64" fill="#cfcac0" stroke="#8d887e"/>
${[["#3aa56b", 4], ["#2f6fd0", 48], ["#f08a2a", 92], ["#d94a8c", 136], ["#f0c53a", 178]].map(([c, x]) => `<path d="M${x},60 Q${x + 12},12 ${x + 30},30 Q${x + 40},50 ${x + 38},60 Z" fill="${c}" opacity=".85"/>`).join("")}
<text x="110" y="34" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="17" fill="#17171a" letter-spacing="1">REVOLUTION</text>
<text x="40" y="54" font-family="Arial, sans-serif" font-weight="bold" font-size="14" fill="#111">ثورة</text>
<text x="150" y="54" font-family="Arial, sans-serif" font-weight="bold" font-size="12" fill="#b33">HAPPY!</text>`,
);

// Immeuble UFA Assurances : pierre jaune, coupole de cuivre verdi sur l'angle, balcons de fer forgé, bandeau noir et arcades à stores
svg(
  "ufa",
  350,
  270,
  `
<defs><linearGradient id="uf" x1="0" x2="1"><stop offset="0" stop-color="#e8bd58"/><stop offset="1" stop-color="#c48f2e"/></linearGradient>
<radialGradient id="dg" cx=".35" cy=".3"><stop offset="0" stop-color="#8fd0b8"/><stop offset="1" stop-color="#3f8a72"/></radialGradient></defs>
<rect x="18" y="96" width="320" height="174" fill="url(#uf)" stroke="#8a6420"/>
<rect x="14" y="90" width="328" height="9" fill="#f1d27e" stroke="#8a6420"/>
<path d="M118,96 V44 H232 V96 Z" fill="url(#uf)" stroke="#8a6420"/>
<path d="M130,44 Q130,6 175,6 Q220,6 220,44 Z" fill="url(#dg)" stroke="#2f6a58"/><rect x="170" y="-4" width="10" height="16" fill="#2f6a58"/>
${[134, 160, 186, 204].map((x) => arche(x, 52, 14, 30, "#2a2018", "#8a6420")).join("")}
<rect x="112" y="88" width="126" height="8" fill="#f1d27e" stroke="#8a6420"/>
${[0, 1, 2].map((f) => { const y = 102 + f * 32; return Array.from({ length: 8 }, (_, i) => fenetreArquee(30 + i * 39, y, 20, 24)).join("") + fer(22, 334, y + 22); }).join("")}
<rect x="14" y="190" width="328" height="20" fill="#16161a"/><text x="178" y="206" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="14" letter-spacing="2" fill="#fff">UFA ASSURANCES</text>
<text x="178" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="9" fill="#f6e2a8">UFA</text>
${Array.from({ length: 7 }, (_, i) => { const x = 22 + i * 46; return arche(x, 214, 40, 56, "#3a2a1c", "#8a6420") + `<path d="M${x},230 h40 l-4,10 h-32 z" fill="${["#b3222a", "#7a1a1f", "#d4672a", "#5a1d22"][i % 4]}"/>`; }).join("")}
<ellipse cx="318" cy="94" rx="10" ry="4" fill="#3d7a3a"/>`,
);

// Virgin Megastore : façade crème à grandes baies rouges, enseigne ronde en toiture, arcades à colonnes blanches
svg(
  "virgin",
  190,
  290,
  `
<defs><linearGradient id="cr" x1="0" x2="1"><stop offset="0" stop-color="#f6f0de"/><stop offset="1" stop-color="#dcd3bb"/></linearGradient></defs>
<rect x="0" y="70" width="190" height="220" fill="url(#cr)" stroke="#a89f88"/>
<rect x="-4" y="62" width="198" height="10" fill="#fff" stroke="#a89f88"/>
${[0, 1, 2].map((i) => `<rect x="${24 + i * 52}" y="90" width="34" height="112" fill="#b3202b" stroke="#6e1119" stroke-width="2"/>${Array.from({ length: 6 }, (_, k) => `<rect x="${28 + i * 52}" y="${96 + k * 17}" width="26" height="12" fill="#7a1a22" opacity=".85"/>`).join("")}`).join("")}
<rect x="0" y="206" width="190" height="14" fill="#fff" stroke="#a89f88"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${10 + i * 40}" y="220" width="10" height="70" fill="#fff" stroke="#a89f88"/>`).join("")}
${[0, 1, 2, 3].map((i) => `<rect x="${24 + i * 40}" y="232" width="26" height="56" fill="#2a2e34"/><rect x="${28 + i * 40}" y="236" width="18" height="12" fill="#ffd86a" opacity=".8"/>`).join("")}
<rect x="14" y="209" width="70" height="9" fill="#d4262d"/><text x="49" y="217" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="8" fill="#fff">VIRGIN</text>
<g transform="translate(32,4)"><rect x="-6" y="52" width="3" height="12" fill="#555"/><circle cx="34" cy="30" r="26" fill="#d4262d" stroke="#fff" stroke-width="3"/><text x="34" y="35" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="14" fill="#fff">Virgin</text><text x="34" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="5" letter-spacing=".6" fill="#fff">MEGASTORE</text></g>
<ellipse cx="14" cy="66" rx="14" ry="8" fill="#4a8a3a"/><ellipse cx="174" cy="66" rx="14" ry="8" fill="#3f7a35"/>`,
);

// Mosquée Mohammad el Amine : grès doré, grand dôme et coupoles bleus, quatre minarets (les deux arrière sont plus clairs)
const minaretAmine = (cx, base, haut, couleur, balcons) => {
  const w = base,
    top = 22;
  return `<polygon points="${cx - w / 2},${base > 30 ? 440 : 400} ${cx - top / 2},${haut + 70} ${cx + top / 2},${haut + 70} ${cx + w / 2},${base > 30 ? 440 : 400}" fill="${couleur}" stroke="#8c6420"/>
<polygon points="${cx - top / 2 + 1},${haut + 70} ${cx},${haut} ${cx + top / 2 - 1},${haut + 70}" fill="#d9a85a" stroke="#8c6420"/><rect x="${cx - 1}" y="${haut - 22}" width="2" height="24" fill="#8c6420"/><circle cx="${cx}" cy="${haut - 24}" r="3" fill="none" stroke="#8c6420"/>
<rect x="${cx - w / 2 + 6}" y="${haut + 70}" width="${w - 12}" height="0" fill="none"/>
${balcons.map((y) => `<rect x="${cx - 17}" y="${y}" width="34" height="9" fill="#e8c27a" stroke="#8c6420"/><rect x="${cx - 14}" y="${y + 9}" width="28" height="5" fill="#c99a48" stroke="#8c6420"/><rect x="${cx - 15}" y="${y - 9}" width="30" height="9" fill="#d9aa55" stroke="#8c6420"/>`).join("")}
<line x1="${cx - w / 4}" y1="${haut + 70}" x2="${cx - w / 4 - 2}" y2="400" stroke="#fff" stroke-opacity=".18"/>`;
};
svg(
  "mosqueeAmine",
  580,
  450,
  `
<defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#e6b65f"/><stop offset=".5" stop-color="#d9a24e"/><stop offset="1" stop-color="#b9862f"/></linearGradient>
<radialGradient id="bd" cx=".35" cy=".25"><stop offset="0" stop-color="#7cc7ee"/><stop offset="1" stop-color="#2f7fb8"/></radialGradient></defs>
${minaretAmine(190, 30, 40, "#e6bd72", [175, 120])}${minaretAmine(400, 30, 40, "#e6bd72", [175, 120])}
<rect x="198" y="140" width="190" height="116" fill="url(#gd)" stroke="#8c6420"/>
<rect x="190" y="136" width="206" height="12" fill="#e8c27a" stroke="#8c6420"/>
${Array.from({ length: 8 }, (_, i) => arche(205 + i * 22, 176, 12, 30, "#6a4a22", "#8c6420")).join("")}
<path d="M200,138 Q200,50 293,50 Q386,50 386,138 Z" fill="url(#bd)" stroke="#1f5f8e" stroke-width="2"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M293,50 Q${216 + i * 20},88 ${210 + i * 21.5},138" stroke="#1f5f8e" stroke-opacity=".35" fill="none"/>`).join("")}
<rect x="291" y="26" width="4" height="26" fill="#8c6420"/><circle cx="293" cy="24" r="4" fill="#d9a830"/>
<rect x="90" y="230" width="420" height="214" fill="url(#gd)" stroke="#8c6420"/>
<rect x="84" y="226" width="432" height="14" fill="#e8c27a" stroke="#8c6420"/>
${Array.from({ length: 22 }, (_, i) => `<rect x="${96 + i * 19}" y="243" width="9" height="3" fill="#8c6420" opacity=".5"/>`).join("")}
<path d="M98,230 Q98,176 142,172 Q186,176 186,230 Z" fill="url(#bd)" stroke="#1f5f8e"/><path d="M404,230 Q404,176 448,172 Q492,176 492,230 Z" fill="url(#bd)" stroke="#1f5f8e"/>
<path d="M222,230 Q222,200 256,198 Q290,200 290,230 Z" fill="url(#bd)" stroke="#1f5f8e"/><path d="M310,230 Q310,200 344,198 Q378,200 378,230 Z" fill="url(#bd)" stroke="#1f5f8e"/>
${Array.from({ length: 5 }, (_, i) => arche(258 + i * 50, 290, 44, 154, "#4a3218", "#8c6420") + arche(262 + i * 50, 298, 36, 146, "#8a6a40")).join("")}
${Array.from({ length: 5 }, (_, i) => `<rect x="${253 + i * 50}" y="296" width="9" height="148" fill="#e0b25e" stroke="#8c6420"/>`).join("")}
<rect x="258" y="268" width="250" height="14" fill="#e8c27a" stroke="#8c6420"/>
${arche(150, 280, 50, 110, "#3b2a1a", "#8c6420")}<path d="M156,352 V318 q19,-30 38,0 V352 Z" fill="#6b8aa0" stroke="#8c6420"/>${arche(104, 340, 36, 104, "#4a3218", "#8c6420")}
<path d="M30,444 H92 L84,360 Q60,330 36,360 Z" fill="#d9a24e" opacity="0"/>
${minaretAmine(58, 50, 34, "#dcae5a", [168, 110])}${minaretAmine(530, 50, 34, "#dcae5a", [168, 110])}
<rect x="0" y="440" width="580" height="10" fill="#b9862f"/>`,
);

// Cathédrale maronite Saint-Georges : façade de pierre brune, haut clocher à gauche, fronton à horloge, grandes baies en arc, balustrade
svg(
  "cathedraleStGeorges",
  440,
  440,
  `
<defs><linearGradient id="cs" x1="0" x2="1"><stop offset="0" stop-color="#e8c68e"/><stop offset=".6" stop-color="#d6ae72"/><stop offset="1" stop-color="#b98c52"/></linearGradient>
<linearGradient id="cb" x1="0" x2="1"><stop offset="0" stop-color="#b09876"/><stop offset="1" stop-color="#8d7552"/></linearGradient></defs>
<rect x="14" y="150" width="112" height="290" fill="url(#cs)" stroke="#8a6a3c"/>
<rect x="10" y="184" width="120" height="8" fill="#efd8aa" stroke="#8a6a3c"/><rect x="10" y="296" width="120" height="6" fill="#efd8aa" stroke="#8a6a3c"/><rect x="10" y="388" width="120" height="6" fill="#efd8aa" stroke="#8a6a3c"/>
<rect x="104" y="150" width="22" height="290" fill="#000" opacity=".1"/>
<rect x="36" y="64" width="68" height="88" fill="url(#cs)" stroke="#8a6a3c"/>
${arche(46, 76, 20, 50, "#2a2a30", "#8a6a3c")}${arche(78, 76, 14, 50, "#2a2a30", "#8a6a3c")}
<rect x="30" y="140" width="80" height="6" fill="#efd8aa" stroke="#8a6a3c"/><rect x="22" y="146" width="96" height="10" fill="#a9d6d0" opacity=".75" stroke="#8a6a3c"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${26 + i * 8}" y="146" width="2" height="10" fill="#8a6a3c"/>`).join("")}
<rect x="30" y="52" width="80" height="14" fill="#efd8aa" stroke="#8a6a3c"/><path d="M46,52 Q70,36 94,52 Z" fill="#e8e0cc" stroke="#8a6a3c"/>
<rect x="67" y="2" width="6" height="44" fill="#e6eaee" stroke="#8a8f94" stroke-width=".8"/><rect x="56" y="12" width="28" height="6" fill="#e6eaee" stroke="#8a8f94" stroke-width=".8"/>
<circle cx="50" cy="170" r="10" fill="#f4efe2" stroke="#8a6a3c" stroke-width="3"/><line x1="40" y1="170" x2="60" y2="170" stroke="#8a6a3c"/><line x1="50" y1="160" x2="50" y2="180" stroke="#8a6a3c"/>
<circle cx="104" cy="170" r="6" fill="#f4efe2" stroke="#8a6a3c" stroke-width="2"/>
${[204, 276, 346].map((y) => arche(36, y, 30, 56, "#3b4658", "#f4efe2") + `<line x1="51" y1="${y + 10}" x2="51" y2="${y + 56}" stroke="#f4efe2"/>` + arche(96, y + 4, 12, 52, "#3b4658", "#f4efe2") + `<rect x="34" y="${y + 52}" width="34" height="5" fill="#f4efe2" stroke="#8a6a3c"/>`).join("")}
${[0, 1, 2].map((i) => `<rect x="${44 + i * 14}" y="400" width="8" height="22" fill="#3b4658" stroke="#f4efe2"/>`).join("")}<rect x="78" y="408" width="22" height="32" fill="#7a5a3a" stroke="#f4efe2"/>
<rect x="128" y="258" width="312" height="182" fill="url(#cb)" stroke="#5a4a32"/>
${Array.from({ length: 20 }, (_, i) => `<line x1="128" y1="${268 + i * 9}" x2="440" y2="${268 + i * 9}" stroke="#4a3a24" stroke-opacity=".13"/>`).join("")}
${[[138, 68], [370, 68]].map(([x, w]) => `<rect x="${x}" y="172" width="${w}" height="92" fill="url(#cb)" stroke="#5a4a32"/><polygon points="${x - 10},164 ${x + w + 10},164 ${x + w + 4},176 ${x - 4},176" fill="#e0a840" stroke="#8a6420"/>${arche(x + 14, 190, w - 28, 62, "#2a2420", "#d9c9a0")}<rect x="${x + w / 2 - 1}" y="206" width="2" height="30" fill="#8a6a3c"/><rect x="${x + w / 2 - 7}" y="150" width="3" height="16" fill="#2a2a30"/><rect x="${x + w / 2 - 11}" y="156" width="11" height="3" fill="#2a2a30"/>`).join("")}
<rect x="242" y="150" width="86" height="64" fill="url(#cb)" stroke="#5a4a32"/><rect x="236" y="144" width="98" height="8" fill="#cdb88e" stroke="#5a4a32"/>
<rect x="283" y="118" width="4" height="28" fill="#2a2a30"/><rect x="272" y="126" width="26" height="4" fill="#2a2a30"/>
<polygon points="196,246 285,196 374,246" fill="url(#cb)" stroke="#5a4a32"/><polygon points="190,250 285,190 380,250 380,244 285,198 190,244" fill="#cdb88e" stroke="#5a4a32"/>
<circle cx="285" cy="222" r="13" fill="#f6f2e6" stroke="#5a4a32" stroke-width="2"/><line x1="285" y1="222" x2="285" y2="212" stroke="#222" stroke-width="1.6"/><line x1="285" y1="222" x2="292" y2="225" stroke="#222" stroke-width="1.6"/>
<rect x="136" y="246" width="296" height="12" fill="#cdb88e" stroke="#5a4a32"/>
${arche(246, 270, 78, 86, "#2d4968", "#cdb88e")}${[262, 285, 308].map((x) => `<line x1="${x}" y1="290" x2="${x}" y2="356" stroke="#9fb4c8" stroke-opacity=".6"/>`).join("")}<path d="M250,300 Q285,274 320,300" fill="none" stroke="#9fb4c8" stroke-opacity=".6"/>
${[164, 372].map((x) => arche(x, 282, 44, 74, "#2d4968", "#cdb88e") + `<path d="M${x + 4},300 Q${x + 22},284 ${x + 40},300" fill="none" stroke="#9fb4c8" stroke-opacity=".6"/>`).join("")}
${[140, 418].map((x) => `<rect x="${x - 8}" y="286" width="16" height="64" fill="#2a3a4a" stroke="#cdb88e" stroke-width="3"/>`).join("")}
<rect x="136" y="352" width="298" height="14" fill="#cdb88e" stroke="#5a4a32"/>${Array.from({ length: 36 }, (_, i) => `<rect x="${140 + i * 8.1}" y="346" width="3.4" height="8" fill="#e6d8b4" stroke="#5a4a32" stroke-width=".5"/>`).join("")}
<rect x="128" y="392" width="312" height="8" fill="#cdb88e" stroke="#5a4a32"/>
${[150, 400].map((x) => `<rect x="${x}" y="400" width="30" height="40" fill="#2a3a30" stroke="#d9c9a0" stroke-width="3"/>`).join("")}
${arche(250, 396, 70, 44, "#17171a", "#cdb88e")}${Array.from({ length: 9 }, (_, i) => `<line x1="${256 + i * 7}" y1="410" x2="${256 + i * 7}" y2="440" stroke="#555"/>`).join("")}
<rect x="0" y="436" width="440" height="4" fill="#8a7448"/>`,
);
