// Sprites de la zone Saifi / rue de Damas (2/2) : falafels, cafés et Falamanki, 4x4 de luxe, maison jaune, tour Sodeco, rue Monot.

// Étages de fenêtres à volets (et balcons de fer) entre x0 et x1 : n étages à partir de y ; o = { cadre, volet, dalle, balcons }
const etagesBalcon = (x0, x1, y, n, o) => {
  let s = "";
  const baies = Math.max(2, Math.round((x1 - x0) / 56)),
    bw = (x1 - x0) / baies;
  for (let f = 0; f < n; f++) {
    const yy = y + f * 62;
    for (let b = 0; b < baies; b++) {
      const x = x0 + b * bw + bw * 0.22;
      s += `<rect x="${x - 2}" y="${yy}" width="${bw * 0.56 + 4}" height="44" fill="${o.cadre}" stroke="#00000030"/><rect x="${x}" y="${yy + 3}" width="${bw * 0.56}" height="40" fill="#34414c"/><line x1="${x + bw * 0.28}" y1="${yy + 3}" x2="${x + bw * 0.28}" y2="${yy + 43}" stroke="${o.cadre}" stroke-width="1.6"/>`;
      s += [-1, 1].map((d) => `<rect x="${d < 0 ? x - bw * 0.26 : x + bw * 0.56}" y="${yy + 1}" width="${bw * 0.26}" height="44" fill="${o.volet}" stroke="#00000045"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${d < 0 ? x - bw * 0.26 : x + bw * 0.56}" y1="${yy + 6 + i * 5}" x2="${d < 0 ? x : x + bw * 0.82}" y2="${yy + 6 + i * 5}" stroke="#000" stroke-opacity=".25"/>`).join("")}`).join("");
      if (o.balcons) s += `<rect x="${x - bw * 0.1}" y="${yy + 40}" width="${bw * 0.76}" height="5" fill="${o.dalle}" stroke="#00000050"/><rect x="${x - bw * 0.1}" y="${yy + 28}" width="${bw * 0.76}" height="2" fill="#2a2a2a"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${x - bw * 0.06 + i * bw * 0.12}" y1="${yy + 28}" x2="${x - bw * 0.06 + i * bw * 0.12}" y2="${yy + 40}" stroke="#2a2a2a"/>`).join("")}`;
    }
    s += `<rect x="${x0 - 4}" y="${yy + 54}" width="${x1 - x0 + 8}" height="4" fill="${o.dalle}" opacity=".8"/>`;
  }
  return s;
};

// Auvent à rayures obliques (c1/c2) : x, y = coin haut gauche, largeur w, retombée h
const storeRaye = (x, y, w, h, c1, c2) => {
  const n = Math.max(4, Math.round(w / 12)),
    bw = w / n;
  return Array.from({ length: n }, (_, i) => `<path d="M${x + i * bw},${y} h${bw} l${bw * 0.2},${h} h${-bw} z" fill="${i % 2 ? c2 : c1}"/>`).join("") + `<rect x="${x - 2}" y="${y - 3}" width="${w + 4}" height="4" fill="#00000040"/>`;
};

// Falafel Mustafa Sahyoun : à gauche le rideau de fer baissé sous l'enseigne à couronne, à droite la boutique ouverte sous l'enseigne bleue
svg(
  "falafelSahyoun",
  380,
  260,
  `
<defs><linearGradient id="bt" x1="0" x2="1"><stop offset="0" stop-color="#d8cbb2"/><stop offset="1" stop-color="#bcae94"/></linearGradient></defs>
<rect x="0" y="0" width="380" height="260" fill="url(#bt)"/>
<rect x="0" y="0" width="380" height="22" fill="#c8bda7"/><rect x="0" y="20" width="380" height="5" fill="#a89c85"/>
${[0, 1].map((k) => { const x = 14 + k * 186; return `<rect x="${x}" y="40" width="150" height="46" fill="#25282b"/><rect x="${x}" y="38" width="150" height="4" fill="#9a8f78"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${x}" y1="${46 + i * 5}" x2="${x + 150}" y2="${46 + i * 5}" stroke="#3b4044"/>`).join("")}<circle cx="${x + 76}" cy="62" r="9" fill="#111" stroke="#555"/>`; }).join("")}
<rect x="0" y="100" width="380" height="160" fill="#cfc3aa"/><rect x="0" y="96" width="380" height="8" fill="#b4a88f"/>
<rect x="8" y="112" width="162" height="38" fill="#7d6e55" stroke="#4d412e" stroke-width="2"/><rect x="12" y="116" width="154" height="30" fill="#8c7b5e"/>
<path d="M83,112 l5,-12 l6,7 l6,-9 l6,9 l6,-7 l5,12 z" fill="#f0a63a" stroke="#a8691a"/><rect x="82" y="110" width="32" height="5" fill="#f0a63a"/>
<text x="46" y="136" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#f4ead4">Falafel</text><text x="46" y="146" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f4ead4">M.Sahyoun</text>
<text x="132" y="140" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#f4ead4">مصطفى صهيون</text>
<rect x="8" y="152" width="162" height="108" fill="#24272a"/>${Array.from({ length: 20 }, (_, i) => `<line x1="8" y1="${156 + i * 5}" x2="170" y2="${156 + i * 5}" stroke="#383d41"/>`).join("")}
<rect x="40" y="186" width="24" height="26" fill="#f1ece0" stroke="#999"/>${Array.from({ length: 5 }, (_, i) => `<line x1="43" y1="${191 + i * 4.5}" x2="61" y2="${191 + i * 4.5}" stroke="#777" stroke-width=".8"/>`).join("")}
<rect x="190" y="106" width="182" height="34" fill="#f0e9d8" stroke="#8c8068"/><path d="M276,106 l4,-9 l5,5 l5,-7 l5,7 l5,-5 l4,9 z" fill="#c9c2b0" stroke="#8c8068"/>
<text x="236" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="15" fill="#2850c8" letter-spacing="1">M SAHYOUN</text><text x="338" y="130" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#2850c8">مصطفى صهيون</text>
<rect x="190" y="142" width="182" height="20" fill="#f4f0e6" stroke="#8c8068"/><text x="262" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="9" fill="#1d2b66" letter-spacing=".8">ORIGINAL SHOP N°3</text><text x="338" y="156" text-anchor="middle" font-family="Georgia, serif" font-size="9" fill="#1d2b66">المحل الأساسي</text>
<rect x="190" y="164" width="40" height="96" fill="#2c2f32"/><rect x="194" y="168" width="32" height="38" fill="#10151a"/><rect x="194" y="212" width="32" height="40" fill="#e3ddd0"/>
<rect x="234" y="164" width="130" height="96" fill="#eee6d4" stroke="#9a8f78" stroke-width="2"/>
<rect x="240" y="170" width="56" height="86" fill="#16191c"/><rect x="304" y="170" width="54" height="86" fill="#f6f1e4"/><rect x="304" y="170" width="54" height="86" fill="#fff" opacity=".08"/>
<line x1="296" y1="168" x2="296" y2="258" stroke="#c4c0b6" stroke-width="3"/><line x1="304" y1="170" x2="304" y2="258" stroke="#c4c0b6" stroke-width="2"/>
<rect x="318" y="200" width="30" height="24" fill="#d8d2c4"/><rect x="238" y="176" width="3" height="80" fill="#4a77d6"/>
<rect x="0" y="254" width="380" height="6" fill="#8e8776"/>`,
);

// Falafel Freiha (depuis 1945) : immense enseigne bleue à lettres rouges et blanches, soleil rouge, vitrine ouverte sur le comptoir
svg(
  "falafelFreiha",
  340,
  270,
  `
<defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#d9cdb4"/><stop offset="1" stop-color="#b8aa90"/></linearGradient><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3fd0"/><stop offset="1" stop-color="#1c2a9c"/></linearGradient></defs>
<rect x="0" y="0" width="340" height="270" fill="url(#br)"/>
${Array.from({ length: 10 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 38 - (r % 2) * 19}" y="${r * 9}" width="36" height="8" fill="${(r + c) % 3 ? "#d3c6ab" : "#c2b497"}" opacity=".8"/>`).join("")).join("")}
<rect x="22" y="16" width="52" height="52" fill="#2a2d30" stroke="#555"/><rect x="26" y="20" width="44" height="44" fill="#cfd8e0" opacity=".5"/>
<path d="M0,86 H328 V170 L0,160 Z" fill="url(#bl)" stroke="#12195a" stroke-width="2"/><path d="M328,86 H340 V176 L328,170 Z" fill="#12195a"/>
<text x="28" y="124" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="30" fill="#e5322d" stroke="#fff" stroke-width="1" letter-spacing="2">FALAFEL</text>
<text x="30" y="154" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="34" fill="#fff" letter-spacing="1">FREIHA</text>
<text x="132" y="108" font-family="Arial, sans-serif" font-weight="bold" font-size="9" fill="#e5322d" opacity="0">.</text>
<circle cx="226" cy="118" r="26" fill="#e5322d" stroke="#fff" stroke-width="2"/>${Array.from({ length: 22 }, (_, i) => `<line x1="${226 + 27 * Math.cos((i * 2 * Math.PI) / 22)}" y1="${118 + 27 * Math.sin((i * 2 * Math.PI) / 22)}" x2="${226 + 36 * Math.cos((i * 2 * Math.PI) / 22)}" y2="${118 + 36 * Math.sin((i * 2 * Math.PI) / 22)}" stroke="#e5322d" stroke-width="2"/>`).join("")}
<text x="226" y="123" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#fff">فريحة</text>
<text x="226" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#fff">since 1945</text>
<text x="28" y="168" font-family="Arial, sans-serif" font-weight="bold" font-size="12" fill="#e5322d" letter-spacing="3" transform="translate(0,-2)">SHAWARMA</text>
<text x="296" y="122" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="#e5322d" stroke="#fff" stroke-width=".6">فلافل</text><text x="296" y="150" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#fff">فريحة</text>
<rect x="6" y="176" width="326" height="94" fill="#e7e1d3"/>
<rect x="10" y="182" width="90" height="88" fill="#1e2226"/><rect x="14" y="186" width="82" height="80" fill="#d9a85a" opacity=".5"/><rect x="14" y="186" width="82" height="80" fill="#fff" opacity=".12"/>
<rect x="22" y="220" width="64" height="28" fill="#c8c1b0"/><rect x="30" y="206" width="30" height="14" fill="#f4efe2"/><circle cx="48" cy="200" r="13" fill="#f6f0e0" stroke="#a8693c" stroke-width="2"/><circle cx="48" cy="200" r="8" fill="#e8b54a"/>
<rect x="106" y="182" width="124" height="88" fill="#e4dccb" stroke="#999"/><rect x="112" y="186" width="54" height="80" fill="#2d2a22"/><rect x="170" y="186" width="54" height="80" fill="#d6d0c0"/><rect x="166" y="184" width="3" height="84" fill="#c9c9c9"/>
<rect x="126" y="200" width="22" height="24" fill="#a8693c"/><rect x="132" y="226" width="14" height="38" fill="#c8c1b0"/>
<rect x="236" y="182" width="96" height="88" fill="#2a2d30"/><rect x="240" y="186" width="88" height="80" fill="#e8dcc0" opacity=".85"/><rect x="262" y="196" width="44" height="40" fill="#fff" stroke="#999"/><text x="284" y="214" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#c0392b">FREE</text><text x="284" y="222" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#c0392b">DELIVERY</text>
<rect x="0" y="262" width="340" height="8" fill="#9d9684"/>`,
);

// Café Ambar : maison blanche aux vitraux roses et volets violets, mur de pierre feuilletée sous l'enseigne, porte violette ornée
svg(
  "cafeAmbar",
  380,
  210,
  `
<defs><linearGradient id="am" x1="0" x2="1"><stop offset="0" stop-color="#d9c8a8"/><stop offset=".5" stop-color="#b0a07e"/><stop offset="1" stop-color="#cdbd9a"/></linearGradient></defs>
<rect x="0" y="50" width="136" height="160" fill="#f7f3ea"/><rect x="0" y="44" width="140" height="10" fill="#e6dccb"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 12}" y="30" width="6" height="16" fill="#5a4636"/>`).join("")}<rect x="0" y="44" width="140" height="4" fill="#4a3a2c"/>
<rect x="0" y="164" width="140" height="46" fill="#ece6d8"/>${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${170 + i * 9}" x2="140" y2="${170 + i * 9}" stroke="#d6cfbd"/>`).join("")}
${[10, 80].map((x) => `<path d="M${x},142 V92 q0,-30 24,-30 q24,0 24,30 V142 Z" fill="#c4a1cf" stroke="#b79ac0"/><path d="M${x + 4},140 V92 q0,-26 20,-26 q20,0 20,26 V140 Z" fill="#f6dfe8" stroke="#7d5a8c" stroke-width="1.4"/><path d="M${x + 4},96 q20,-4 40,0 V140 H${x + 4} Z" fill="#e0c4d8" opacity=".6"/><line x1="${x + 24}" y1="70" x2="${x + 24}" y2="140" stroke="#7d5a8c"/><line x1="${x + 4}" y1="104" x2="${x + 44}" y2="104" stroke="#7d5a8c"/><rect x="${x - 12}" y="${70}" width="12" height="72" fill="#7f4f9c" stroke="#4f2f66"/><rect x="${x + 48}" y="70" width="12" height="72" fill="#7f4f9c" stroke="#4f2f66"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${x - 12}" y1="${74 + i * 6}" x2="${x}" y2="${74 + i * 6}" stroke="#4f2f66" stroke-opacity=".5"/><line x1="${x + 48}" y1="${74 + i * 6}" x2="${x + 60}" y2="${74 + i * 6}" stroke="#4f2f66" stroke-opacity=".5"/>`).join("")}<rect x="${x - 4}" y="142" width="56" height="8" fill="#6d4a2e"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${x + 2 + i * 9}" cy="140" r="4" fill="${["#c78ab6", "#e8a3c8", "#a86aa0"][i % 3]}"/>`).join("")}`).join("")}
<rect x="136" y="38" width="130" height="172" fill="url(#am)"/>${Array.from({ length: 10 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${138 + c * 26 - (r % 2) * 13}" y="${40 + r * 17}" width="25" height="16" fill="${["#b8a684", "#a49270", "#c4b390", "#9d8c6c"][(r * 3 + c) % 4]}" opacity=".85"/>`).join("")).join("")}
<rect x="150" y="76" width="108" height="58" fill="#c9a24a" stroke="#6b5420" stroke-width="2"/><rect x="155" y="81" width="98" height="48" fill="#f8f4ee" stroke="#a8802a"/>
<text x="204" y="112" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="34" fill="#9a3ea0">عنبر</text><circle cx="238" cy="92" r="3" fill="#7fb04a"/>
<rect x="258" y="10" width="14" height="200" fill="#f3efe6"/><rect x="266" y="14" width="76" height="196" fill="#f3efe6"/>
<rect x="274" y="44" width="22" height="46" fill="#7f8c88"/>${Array.from({ length: 10 }, (_, i) => `<line x1="274" y1="${48 + i * 4.4}" x2="296" y2="${48 + i * 4.4}" stroke="#4b5754"/>`).join("")}
<rect x="274" y="96" width="22" height="100" fill="#4bb5b0"/>${Array.from({ length: 7 }, (_, r) => Array.from({ length: 2 }, (_, c) => `<path d="M${275 + c * 10},${100 + r * 14} l5,5 l-5,5 l-5,-5 z" fill="#e8f6f4" opacity=".75"/>`).join("")).join("")}
<path d="M266,200 V150 q0,-22 20,-22 q20,0 20,22 V200 Z" fill="#1a1a1e"/><rect x="262" y="132" width="10" height="68" fill="#7f4f9c" stroke="#4f2f66"/><rect x="300" y="132" width="10" height="68" fill="#7f4f9c" stroke="#4f2f66"/>
<path d="M258,126 q28,-14 56,0" fill="none" stroke="#c9a24a" stroke-width="3"/>
<rect x="318" y="4" width="62" height="86" fill="#2b2b36"/><rect x="322" y="10" width="54" height="72" fill="#3d3d4d"/><rect x="326" y="16" width="46" height="8" fill="#9a3ea0"/>
${[[150, 22], [190, 14], [226, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 6}" rx="9" ry="3" fill="#30343a" transform="rotate(-20 ${x} ${y + 6})"/><rect x="${x - 1}" y="${y + 6}" width="2" height="10" fill="#30343a"/>`).join("")}
<rect x="0" y="204" width="380" height="6" fill="#bcb29c"/>`,
);

// Café arabesque (qahwa) : façade rayée noir et gris, baie vitrée en arc à calligraphie dorée, balustrade, stores rouges, terrasse vitrée aux chaises de rotin
svg(
  "cafeQahwa",
  470,
  270,
  `
<defs><linearGradient id="vq" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd8dc" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#cfd8dc" stop-opacity=".15"/></linearGradient></defs>
<rect x="0" y="24" width="150" height="228" fill="#f1f0ee" stroke="#b9b6b0"/><rect x="-2" y="14" width="154" height="12" fill="#e9e7e2" stroke="#b9b6b0"/>
${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 9.6}" y="2" width="5" height="14" fill="#e9e7e2" stroke="#b9b6b0" stroke-width=".6"/>`).join("")}<rect x="0" y="0" width="150" height="3" fill="#e9e7e2"/>
<rect x="6" y="40" width="40" height="86" fill="#42b6b4"/>${Array.from({ length: 6 }, (_, r) => `<path d="M26,${48 + r * 13} l9,6 l-9,6 l-9,-6 z" fill="#e8f6f4" opacity=".8"/>`).join("")}
${[0, 1].map((k) => { const x = 56 + k * 46; return `<rect x="${x}" y="50" width="30" height="62" fill="#f8f7f4" stroke="#b9b6b0"/><rect x="${x + 3}" y="54" width="24" height="56" fill="#2e3944"/><path d="M${x - 4},48 h38 l2,14 h-42 z" fill="#a82828"/><path d="M${x - 4},48 h8 l1,14 h-9 z M${x + 12},48 h8 l1,14 h-9 z" fill="#fff" opacity=".35"/><rect x="${x - 4}" y="112" width="38" height="3" fill="#f8f7f4" stroke="#b9b6b0"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${x - 2 + i * 7}" y1="115" x2="${x - 2 + i * 7}" y2="124" stroke="#f8f7f4" stroke-width="2"/>`).join("")}`; }).join("")}
<rect x="0" y="150" width="150" height="102" fill="#8e8c86"/><rect x="0" y="146" width="150" height="6" fill="#f1f0ee" stroke="#b9b6b0"/>
<rect x="10" y="164" width="50" height="88" fill="#241c18"/><path d="M62,164 h24 l-12,30 h-24 z" fill="#a82828" opacity="0"/><rect x="94" y="160" width="48" height="92" fill="#27201c"/><rect x="98" y="164" width="40" height="84" fill="#e8c88a" opacity=".5"/>
<rect x="150" y="38" width="170" height="214" fill="#35383c"/>${Array.from({ length: 12 }, (_, i) => `<rect x="150" y="${44 + i * 18}" width="170" height="9" fill="#e7e5df"/>`).join("")}
<rect x="150" y="30" width="170" height="10" fill="#d9d6ce" stroke="#9a978f"/><rect x="156" y="26" width="158" height="6" fill="#efede7" stroke="#9a978f" stroke-width=".8"/>${Array.from({ length: 22 }, (_, i) => `<rect x="${158 + i * 7}" y="14" width="3.6" height="12" fill="#efede7" stroke="#9a978f" stroke-width=".5"/>`).join("")}
<path d="M168,252 V120 A67,67 0 0 1 302,120 V252 Z" fill="#c9c4b4" stroke="#6f6c60" stroke-width="2"/><path d="M174,252 V122 A61,61 0 0 1 296,122 V252 Z" fill="#1a1f24"/><path d="M174,252 V122 A61,61 0 0 1 296,122 V252 Z" fill="url(#vq)"/>
<text x="235" y="190" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="62" fill="#e0b13c">قهوة</text>
<path d="M200,124 q35,-26 70,0" fill="none" stroke="#e8c36a" stroke-width="2.4"/>
<rect x="186" y="200" width="100" height="52" fill="#d8a85a" opacity=".12"/>${[196, 222, 248].map((x) => `<ellipse cx="${x}" cy="244" rx="8" ry="3" fill="#e0b13c" opacity=".5"/>`).join("")}
<path d="M310,40 h14 v10 h-14 z" fill="#a82828"/><path d="M312,60 h18 l2,24 h-22 z" fill="#a82828" opacity="0"/>
<rect x="320" y="86" width="150" height="166" fill="rgba(205,222,232,0.28)" stroke="#9fb3bf" stroke-width="2"/><rect x="316" y="82" width="154" height="6" fill="#d9dde0" stroke="#9aa"/>
${[336, 390, 440].map((x) => `<line x1="${x}" y1="86" x2="${x}" y2="252" stroke="#9fb3bf" stroke-width="2"/>`).join("")}
${[0, 1, 2].map((k) => { const x = 336 + k * 46; return `<ellipse cx="${x + 20}" cy="224" rx="16" ry="4" fill="#d7d2c6" stroke="#777"/><rect x="${x + 19}" y="226" width="2.4" height="20" fill="#444"/>${[x, x + 40].map((cx, j) => `<path d="M${cx - 8},248 V222 q0,-16 8,-16 q8,0 8,16 V248" fill="none" stroke="#9c6a3c" stroke-width="3"/><path d="M${cx - 8},228 h16" stroke="#9c6a3c" stroke-width="2.4"/>`).join("")}`; }).join("")}
<rect x="320" y="238" width="150" height="14" fill="#8ea093" opacity=".0"/>
<path d="M0,244 H470 V252 H0 Z" fill="#9a968a"/><rect x="0" y="248" width="470" height="22" fill="#b4b0a2"/>
<rect x="300" y="214" width="170" height="38" fill="#2f6a3c" opacity=".92"/>${Array.from({ length: 28 }, (_, i) => `<circle cx="${304 + i * 6}" cy="${216 + (i % 3) * 3}" r="6" fill="${i % 2 ? "#3c8a4a" : "#2a5e34"}"/>`).join("")}
<rect x="300" y="236" width="170" height="3" fill="#5f7b8a"/><rect x="300" y="246" width="170" height="3" fill="#5f7b8a"/>${Array.from({ length: 22 }, (_, i) => `<line x1="${306 + i * 7.6}" y1="236" x2="${306 + i * 7.6}" y2="250" stroke="#5f7b8a"/>`).join("")}`,
);

// Mur de pierres sèches qui cache le Falamanki
svg(
  "murFalamanki",
  420,
  70,
  `
<defs><linearGradient id="mp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dec9"/><stop offset="1" stop-color="#bfb59c"/></linearGradient></defs>
<rect x="0" y="6" width="420" height="64" fill="url(#mp)"/>
${Array.from({ length: 5 }, (_, r) => Array.from({ length: 11 }, (_, c) => `<rect x="${c * 40 - (r % 2) * 20 + 2}" y="${8 + r * 12.6}" width="37" height="11" rx="3" fill="${["#efe7d3", "#d8ceb5", "#e3d9c1", "#cbc0a5"][(r * 5 + c * 3) % 4]}" stroke="#9c927a" stroke-width=".8"/>`).join("")).join("")}
<rect x="0" y="0" width="420" height="8" fill="#d5ccb6" stroke="#9c927a"/>`,
);

// Grande frondaison dense (platane, olivier, pin) : plusieurs variantes de verts
function arbreDense(nom, w, h, couleurs, tronc = "#5a4636") {
  const r = mulberry32(w + h);
  let s = `<path d="M${w / 2},${h} Q${w / 2 - 8},${h * 0.62} ${w / 2 - 4},${h * 0.44} M${w / 2 - 4},${h * 0.52} Q${w * 0.3},${h * 0.4} ${w * 0.22},${h * 0.3} M${w / 2 - 2},${h * 0.5} Q${w * 0.68},${h * 0.38} ${w * 0.8},${h * 0.28}" stroke="${tronc}" stroke-width="${w * 0.045}" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="${w / 2}" cy="${h * 0.34}" rx="${w * 0.46}" ry="${h * 0.3}" fill="${couleurs[0]}"/>`;
  for (let i = 0; i < 150; i++) {
    const a = r() * 6.283,
      d = Math.sqrt(r());
    s += `<circle cx="${(w / 2 + Math.cos(a) * d * w * 0.46).toFixed(1)}" cy="${(h * 0.34 + Math.sin(a) * d * h * 0.3).toFixed(1)}" r="${(w * 0.035 + r() * w * 0.04).toFixed(1)}" fill="${couleurs[Math.floor(r() * couleurs.length)]}" opacity=".9"/>`;
  }
  svg(nom, w, h, s);
}
arbreDense("arbreDense1", 230, 300, ["#2c6a33", "#3d8444", "#245a2c", "#4f9a4e", "#1f4f27"]);
arbreDense("arbreDense2", 200, 270, ["#4c7a35", "#6a9448", "#3a6a2c", "#86a85a", "#2f5a28"], "#6a5642");
arbreDense("arbreDense3", 250, 330, ["#1f5a30", "#2b6e3a", "#18482a", "#3a8048"], "#4a3a2c");

// Bougainvillier en fleurs, retombant du mur
svg(
  "bougainvillier",
  170,
  230,
  `
<path d="M85,230 Q88,170 80,110 M84,150 Q62,130 52,96 M86,140 Q108,120 118,88" stroke="#5a4636" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="85" cy="82" rx="68" ry="58" fill="#3d7a3c"/>${Array.from({ length: 120 }, (_, i) => { const a = i * 2.399, d = Math.sqrt((i + 1) / 120); return `<circle cx="${85 + Math.cos(a) * d * 70}" cy="${82 + Math.sin(a) * d * 58}" r="${3.5 + (i % 4)}" fill="${["#d6246e", "#e8438c", "#b8185a", "#f26aa6", "#4d9a48"][i % 5]}" opacity=".92"/>`; }).join("")}`,
);

// Pergola feuillue au-dessus du mur : poutres et lianes
svg(
  "pergola",
  330,
  120,
  `
<rect x="0" y="62" width="330" height="5" fill="#6b5645"/>${[10, 110, 220, 318].map((x) => `<rect x="${x}" y="62" width="4" height="58" fill="#6b5645"/>`).join("")}
${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 28}" y="56" width="3" height="14" fill="#7a6552"/>`).join("")}
<rect x="0" y="22" width="330" height="40" fill="#3c8044" opacity=".92"/>${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 47) % 330}" cy="${26 + ((i * 29) % 40)}" r="${7 + (i % 4)}" fill="${["#2b6a33", "#4a9250", "#1f5228", "#5fa85a"][i % 4]}" opacity=".9"/>`).join("")}
${Array.from({ length: 18 }, (_, i) => `<path d="M${(i * 19 + 8) % 330},58 q3,${14 + (i % 4) * 8} 0,${22 + (i % 5) * 7}" stroke="#2f6f38" stroke-width="2" fill="none"/>`).join("")}`,
);

// Petite enseigne en bois du Falamanki, discrète sur le mur
svg(
  "enseigneFalamanki",
  80,
  50,
  `
<rect x="38" y="0" width="3" height="14" fill="#4a3a2c"/><rect x="2" y="12" width="76" height="30" rx="4" fill="#3b2a1c" stroke="#c9a24a" stroke-width="2"/>
<text x="40" y="31" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#e8c36a" letter-spacing=".6">FALAMANKI</text>`,
);

// Guérite du voiturier : cabine vitrée à cadre gris, comptoir et tableau de clés
svg(
  "cabineValet",
  110,
  118,
  `
<rect x="4" y="10" width="102" height="108" fill="#cfd9df" opacity=".5" stroke="#6c7a82" stroke-width="3"/><rect x="0" y="4" width="110" height="9" fill="#e8eaec" stroke="#6c7a82"/>
<rect x="58" y="30" width="40" height="46" fill="#3b3128"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${64 + (i % 4) * 9}" cy="${38 + Math.floor(i / 4) * 12}" r="2.2" fill="${["#c9a24a", "#c0392b", "#d9d9d9"][i % 3]}"/>`).join("")}
<rect x="10" y="78" width="94" height="8" fill="#e8eaec" stroke="#6c7a82"/><rect x="10" y="86" width="94" height="32" fill="#8d979d"/><line x1="55" y1="10" x2="55" y2="78" stroke="#6c7a82" stroke-width="2"/>`,
);

// Cône de signalisation orange et blanc
svg(
  "cone",
  22,
  28,
  `<rect x="1" y="24" width="20" height="4" fill="#2b2b2b"/><path d="M11,2 L18,24 H4 Z" fill="#f26b1d" stroke="#a8430c"/><path d="M8,12 h6 l1,5 h-8 z" fill="#fff"/>`,
);

// 4x4 de luxe : carrosserie (c1 clair → c2 sombre), vitres teintées, jantes chromées ; forme "g" = grand carré anguleux, "r" = ligne fuyante de Range Rover
function suvLuxe(nom, forme, c1, c2, vitre = "#10151a") {
  const w = 154,
    h = 78;
  const caisse =
    forme === "g"
      ? `M6,58 V34 Q6,28 14,27 L26,26 L30,2 L148,2 L152,26 L166,30 Q172,34 172,58 Z`
      : `M6,58 V36 Q6,30 16,28 L38,26 L56,3 L128,3 L158,28 L168,32 Q174,36 174,58 Z`,
    vitres =
      forme === "g"
        ? `<path d="M34,26 L36,6 L94,6 L94,26 Z M98,6 L144,6 L146,26 L98,26 Z" fill="${vitre}"/>`
        : `<path d="M42,26 L58,7 L96,7 L96,26 Z M100,7 L126,7 L152,27 L100,27 Z" fill="${vitre}"/>`;
  svg(
    nom,
    w,
    h,
    `
<defs><linearGradient id="lx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
<ellipse cx="77" cy="75" rx="72" ry="4" fill="#000" opacity=".22"/>
<g transform="scale(.86 1)"><path d="${caisse}" fill="url(#lx)" stroke="#000" stroke-width="2"/>${vitres}
<line x1="96" y1="6" x2="96" y2="26" stroke="#000" stroke-width="2"/><line x1="8" y1="38" x2="170" y2="38" stroke="#fff" stroke-width="1" opacity=".3"/>
<rect x="6" y="52" width="166" height="8" fill="#000" opacity=".28"/>
${forme === "g" ? `<rect x="154" y="32" width="12" height="7" rx="2" fill="#fff8c8" stroke="#555"/><rect x="156" y="42" width="14" height="3" fill="#cfcfcf"/><rect x="8" y="32" width="6" height="8" fill="#b71c1c"/><rect x="50" y="-1" width="84" height="3" fill="#2a2a2a"/>` : `<path d="M158,33 l10,2 l0,5 l-12,-1 z" fill="#fff8c8" stroke="#555"/><rect x="160" y="43" width="14" height="3" fill="#cfcfcf"/><rect x="7" y="34" width="5" height="8" fill="#b71c1c"/>`}
</g><circle cx="38" cy="60" r="15" fill="#101010" stroke="#000" stroke-width="2"/><circle cx="38" cy="60" r="9" fill="#d9dde0"/><circle cx="38" cy="60" r="3.4" fill="#7a8087"/>
<circle cx="118" cy="60" r="15" fill="#101010" stroke="#000" stroke-width="2"/><circle cx="118" cy="60" r="9" fill="#d9dde0"/><circle cx="118" cy="60" r="3.4" fill="#7a8087"/>`,
  );
}
suvLuxe("gwagonNoir", "g", "#3b3f46", "#0c0d0f");
suvLuxe("gwagonBlanc", "g", "#ffffff", "#c4c9cc", "#2b3238");
suvLuxe("rangeBlanc", "r", "#ffffff", "#bfc5c9", "#2b3238");
suvLuxe("rangeNoir", "r", "#43474e", "#0e0f12");
suvLuxe("bentayga", "r", "#3f5c9a", "#121c38");

// Renault 5 rouge, garée au coin de la rue Monot
svg(
  "renault5",
  110,
  52,
  `
<ellipse cx="55" cy="50" rx="50" ry="3" fill="#000" opacity=".2"/>
<path d="M4,38 V26 Q4,22 10,21 L22,20 L32,8 L74,8 L90,20 L102,24 Q106,28 106,38 Z" fill="#d93a2a" stroke="#7c1d12" stroke-width="1.6"/>
<path d="M34,19 L40,10 L58,10 L58,19 Z M62,10 L74,10 L86,19 L62,19 Z" fill="#a8d2e8" stroke="#5a7a8c"/><line x1="60" y1="10" x2="60" y2="19" stroke="#7c1d12" stroke-width="1.6"/>
<rect x="94" y="24" width="10" height="6" rx="1.5" fill="#fff6c0" stroke="#555"/><rect x="5" y="24" width="4" height="6" fill="#8b1a10"/><rect x="4" y="34" width="102" height="4" fill="#222"/>
<circle cx="28" cy="40" r="9" fill="#151515"/><circle cx="28" cy="40" r="4.4" fill="#cfcfcf"/><circle cx="82" cy="40" r="9" fill="#151515"/><circle cx="82" cy="40" r="4.4" fill="#cfcfcf"/>`,
);

// Beit Beirut, la « maison jaune » : façade de grès jaune criblée d'impacts, loggia à colonnes sur deux niveaux, deux tours à corniche ouvragée
svg(
  "maisonJaune",
  500,
  390,
  `
<defs><linearGradient id="mj" x1="0" x2="1"><stop offset="0" stop-color="#f2cc3e"/><stop offset=".5" stop-color="#e2b02c"/><stop offset="1" stop-color="#c4921f"/></linearGradient><linearGradient id="mo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d3a1c"/><stop offset="1" stop-color="#1c140a"/></linearGradient></defs>
<rect x="0" y="86" width="126" height="304" fill="url(#mj)"/><rect x="374" y="86" width="126" height="304" fill="url(#mj)"/>
<rect x="-4" y="76" width="134" height="14" fill="#e6c36c" stroke="#8c6a1c"/><rect x="370" y="76" width="134" height="14" fill="#e6c36c" stroke="#8c6a1c"/>
<rect x="116" y="26" width="92" height="364" fill="url(#mj)" stroke="#8c6a1c"/><rect x="292" y="26" width="92" height="364" fill="url(#mj)" stroke="#8c6a1c"/>
${[116, 292].map((x) => `<rect x="${x - 6}" y="14" width="104" height="16" fill="#e6c36c" stroke="#8c6a1c"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x - 2 + i * 17}" y="4" width="10" height="12" fill="#e6c36c" stroke="#8c6a1c" stroke-width=".8"/>`).join("")}<path d="M${x + 22},64 V50 q0,-12 24,-12 q24,0 24,12 V64 Z" fill="#e6c36c" stroke="#8c6a1c"/><rect x="${x + 30}" y="46" width="32" height="40" fill="#3b2c16"/>`).join("")}
<rect x="190" y="106" width="120" height="260" fill="url(#mo)"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${196 + i * 22}" y="118" width="14" height="${i % 2 ? 40 : 56}" fill="#6c5430" opacity=".7"/><rect x="${196 + i * 22}" y="${212 + (i % 2) * 8}" width="14" height="44" fill="#6c5430" opacity=".55"/>`).join("")}
${[0, 1].map((lv) => { const y = 106 + lv * 118; return `<path d="M104,${y + 112} Q250,${y + 150} 396,${y + 112} V${y + 128} Q250,${y + 166} 104,${y + 128} Z" fill="#d4a846" stroke="#8c6a1c" stroke-width="1.6"/>${Array.from({ length: 9 }, (_, i) => { const t = i / 8, x = 116 + t * 268; return `<rect x="${x - 3.6}" y="${y + 4}" width="7.2" height="${108 + 34 * (1 - Math.pow(2 * t - 1, 2)) * 0.9}" fill="#e0bf6a" stroke="#8c6a1c"/><rect x="${x - 5.5}" y="${y + 4}" width="11" height="5" fill="#ecd08a" stroke="#8c6a1c" stroke-width=".8"/>`; }).join("")}<path d="M104,${y + 4} Q250,${y - 4} 396,${y + 4}" fill="none" stroke="#8c6a1c" stroke-width="4"/>`; }).join("")}
${[10, 70].map((x) => [0, 1, 2, 3].map((f) => `<rect x="${x}" y="${104 + f * 62}" width="36" height="46" fill="#e8d6a0" stroke="#8c6a1c"/><rect x="${x + 5}" y="${109 + f * 62}" width="26" height="36" fill="${(f + x) % 3 ? "#2f3b44" : "#1b2228"}"/><rect x="${x + 5}" y="${109 + f * 62}" width="9" height="36" fill="#f4f1e8" opacity="${f % 2 ? 0.9 : 0.2}"/>`).join("")).join("")}
${[394, 450].map((x, k) => [0, 1, 2, 3].map((f) => `<rect x="${x}" y="${104 + f * 62}" width="34" height="46" fill="#e8d6a0" stroke="#8c6a1c"/><rect x="${x + 5}" y="${109 + f * 62}" width="24" height="36" fill="${(f + k) % 2 ? "#2f3b44" : "#1b2228"}"/><rect x="${x + 21}" y="${109 + f * 62}" width="8" height="36" fill="#f4f1e8" opacity="${f % 2 ? 0.15 : 0.85}"/>`).join("")).join("")}
${[0, 1, 2, 3].map((f) => [128, 150, 304, 326].map((x) => `<rect x="${x}" y="${96 + f * 66}" width="16" height="34" fill="#8e6a28" stroke="#5a3f12"/><rect x="${x + 3}" y="${100 + f * 66}" width="10" height="26" fill="#1d1a14"/>`).join("")).join("")}
<rect x="0" y="334" width="500" height="56" fill="#cfa042"/><rect x="0" y="330" width="500" height="8" fill="#e6c36c" stroke="#8c6a1c"/>
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = 8 + i * 61; return `<path d="M${x},390 V352 q0,-18 22,-18 q22,0 22,18 V390 Z" fill="#e6c36c" stroke="#8c6a1c"/><path d="M${x + 6},390 V354 q0,-12 16,-12 q16,0 16,12 V390 Z" fill="${[1, 3, 6].includes(i) ? "#7a8a8c" : "#1c1812"}"/>`; }).join("")}
<rect x="236" y="352" width="28" height="38" fill="#cfd4d6" stroke="#5a6266"/>
${Array.from({ length: 260 }, (_, i) => { const x = (i * 113 + 17) % 500, y = 20 + ((i * 71) % 340), tour = (x > 116 && x < 208) || (x > 292 && x < 384); if (y < (tour ? 30 : 92)) return ""; return `<circle cx="${x}" cy="${y}" r="${1.2 + (i % 3) * 0.7}" fill="${i % 4 ? "#7a5418" : "#3d2a0c"}" opacity=".7"/>`; }).join("")}
${[[14, 96, 24, 38], [40, 220, 30, 26], [86, 150, 22, 40], [402, 96, 28, 30], [430, 230, 36, 34], [476, 160, 16, 46], [124, 180, 18, 36], [352, 262, 22, 30], [150, 296, 36, 28]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#ece8dc" opacity=".8"/>`).join("")}
<path d="M0,330 V300 M500,330 V310" stroke="#8c6a1c"/>
<path d="M170,26 l8,-18 l-6,12 l10,-12 l-8,18 z" fill="#4a3a28" opacity=".85"/>`,
);

// Tour Sodeco Square : fût de bureaux beige à bandeaux vitrés bleutés, enseigne au sommet, base à terrasses plantées
svg(
  "sodeco",
  210,
  440,
  `
<defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stop-color="#f2ede0"/><stop offset=".6" stop-color="#ddd5c2"/><stop offset="1" stop-color="#b9b09c"/></linearGradient><linearGradient id="sv2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6f94"/><stop offset="1" stop-color="#1d3b55"/></linearGradient></defs>
<rect x="44" y="18" width="124" height="360" fill="url(#sd)" stroke="#9a917c"/>
<rect x="44" y="18" width="14" height="360" fill="#fff" opacity=".2"/><rect x="158" y="18" width="10" height="360" fill="#000" opacity=".12"/>
${Array.from({ length: 22 }, (_, i) => `<rect x="50" y="${34 + i * 15.4}" width="112" height="9" fill="url(#sv2)"/><line x1="50" y1="${38 + i * 15.4}" x2="162" y2="${38 + i * 15.4}" stroke="#a8c8de" stroke-opacity=".35"/>`).join("")}
${Array.from({ length: 5 }, (_, i) => `<line x1="${78 + i * 22}" y1="34" x2="${78 + i * 22}" y2="372" stroke="#d6cfbd" stroke-width="2"/>`).join("")}
<rect x="40" y="10" width="132" height="12" fill="#ece5d2" stroke="#9a917c"/>
<text x="106" y="19.4" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9.4" fill="#3c4a56" letter-spacing=".8">SODECO SQUARE</text>
<rect x="30" y="378" width="156" height="62" fill="#e6dfcf" stroke="#9a917c"/><rect x="14" y="400" width="188" height="40" fill="#d8d0bc" stroke="#9a917c"/>
<rect x="30" y="396" width="156" height="6" fill="#bdb49e"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${36 + i * 19}" y="${380}" width="12" height="14" fill="url(#sv2)"/>`).join("")}
${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${22 + i * 13.6}" cy="${398 + (i % 2) * 3}" rx="9" ry="7" fill="${["#3d8a46", "#2b6e34", "#58a458"][i % 3]}"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<path d="M${20 + i * 24},440 V420 q0,-10 10,-10 q10,0 10,10 V440 Z" fill="#2a3036"/>`).join("")}
${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${34 + i * 16}" cy="${376}" rx="9" ry="6" fill="${["#3d8a46", "#2b6e34"][i % 2]}"/>`).join("")}`,
);

// L'Entrecôte, rue Monot : immeuble jaune à volets de bois et balcons de fer, long store rouge au rez-de-chaussée
svg(
  "monotEntrecote",
  340,
  350,
  `
<defs><linearGradient id="ej" x1="0" x2="1"><stop offset="0" stop-color="#f0c65a"/><stop offset="1" stop-color="#d6a73a"/></linearGradient></defs>
<rect x="0" y="10" width="340" height="340" fill="url(#ej)"/><rect x="-3" y="2" width="346" height="12" fill="#f3d98a" stroke="#9a7a22" stroke-opacity=".7"/>
<rect x="0" y="12" width="9" height="338" fill="#fff" opacity=".16"/><rect x="326" y="12" width="14" height="338" fill="#000" opacity=".08"/>
${etagesBalcon(14, 326, 26, 4, { cadre: "#f8e9ba", volet: "#8c4a2a", dalle: "#d6b45a", balcons: true })}
<rect x="0" y="278" width="340" height="72" fill="#e2b84a"/><rect x="-3" y="274" width="346" height="6" fill="#f3d98a" stroke="#9a7a22" stroke-opacity=".6"/>
<rect x="14" y="286" width="70" height="64" fill="#2e1d14"/><rect x="18" y="290" width="62" height="56" fill="#e8c88a" opacity=".6"/>
<rect x="228" y="286" width="90" height="64" fill="#2e1d14"/><rect x="232" y="290" width="82" height="56" fill="#e8c88a" opacity=".6"/><rect x="100" y="286" width="112" height="64" fill="#3b2418"/><rect x="104" y="290" width="104" height="56" fill="#f0d49a" opacity=".55"/>
<path d="M-6,282 H346 L352,326 H-12 Z" fill="#c92a24"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-6 + i * 35.2},282 h17.6 l-2,44 h-17.6 z" fill="#8f1c18" opacity=".4"/>`).join("")}
<rect x="-12" y="326" width="364" height="5" fill="#8f1c18"/>
<rect x="104" y="258" width="136" height="20" fill="#7d1d17" stroke="#f3d98a" stroke-width="1.4"/><text x="172" y="273" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-style="italic" font-size="15" fill="#f6e3a8">L'Entrecôte</text>`,
);

// Immeuble rose de la rue Monot : balcons sur consoles, volets vert d'eau, petit dôme d'angle, deux stores rayés rouge et blanc
svg(
  "monotRose",
  340,
  350,
  `
<defs><linearGradient id="er" x1="0" x2="1"><stop offset="0" stop-color="#ea9a84"/><stop offset="1" stop-color="#d4806a"/></linearGradient></defs>
<ellipse cx="46" cy="26" rx="22" ry="18" fill="#d9e8e2" stroke="#8aa098"/><rect x="42" y="2" width="8" height="12" fill="#8aa098"/>
<path d="M0,40 L22,20 H340 V350 H0 Z" fill="url(#er)"/><rect x="-3" y="36" width="346" height="8" fill="#f3e0d2" stroke="#9a6a58" stroke-opacity=".6"/>
${etagesBalcon(16, 324, 50, 4, { cadre: "#f6e4d6", volet: "#a8c8b8", dalle: "#e8cdbb", balcons: true })}
<rect x="0" y="288" width="340" height="62" fill="#e9b4a2"/><rect x="-3" y="284" width="346" height="6" fill="#f3e0d2" stroke="#9a6a58" stroke-opacity=".6"/>
<rect x="16" y="296" width="140" height="54" fill="#3a2418"/><rect x="20" y="300" width="132" height="46" fill="#f0d49a" opacity=".5"/><rect x="186" y="296" width="140" height="54" fill="#3a2418"/><rect x="190" y="300" width="132" height="46" fill="#f0d49a" opacity=".5"/>
<rect x="156" y="296" width="30" height="54" fill="#e0a838" stroke="#8a5a14"/><rect x="164" y="304" width="14" height="38" fill="#f2cf70"/>
${storeRaye(10, 280, 150, 26, "#d42a24", "#ffffff")}${storeRaye(180, 280, 150, 26, "#d42a24", "#ffffff")}
<rect x="40" y="262" width="82" height="16" fill="#a31f1a" stroke="#f3e0d2"/><text x="81" y="274" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#fff">Brasserie</text>
${[28, 120, 214, 300].map((x, i) => `<rect x="${x}" y="330" width="14" height="20" fill="#8a5a3a"/><ellipse cx="${x + 7}" cy="326" rx="12" ry="12" fill="${["#3d8a46", "#2b6e34"][i % 2]}"/>`).join("")}`,
);

// Vieil immeuble de grès à fenêtres en arc et volets de bois, coin de la rue Monot
svg(
  "monotPierre",
  250,
  300,
  `
<defs><linearGradient id="gp" x1="0" x2="1"><stop offset="0" stop-color="#cdb88e"/><stop offset="1" stop-color="#a99571"/></linearGradient></defs>
<rect x="0" y="0" width="250" height="300" fill="url(#gp)"/>
${Array.from({ length: 22 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${c * 44 - (r % 2) * 22 + 1}" y="${r * 13.6}" width="42" height="12.4" rx="1.5" fill="${["#d6c39c", "#c4b087", "#b8a37a", "#cdb98f"][(r * 7 + c * 3) % 4]}" opacity=".8"/>`).join("")).join("")}
${[0, 1, 2].map((f) => [0, 1].map((k) => { const x = 28 + k * 108, y = 24 + f * 84; return `<path d="M${x},${y + 56} V${y + 24} q0,-22 24,-22 q24,0 24,22 V${y + 56} Z" fill="#6a553a" stroke="#4a3a24" stroke-width="2"/><rect x="${x - 22}" y="${y + 6}" width="20" height="50" fill="#a07a42" stroke="#5a4020"/><rect x="${x + 50}" y="${y + 6}" width="20" height="50" fill="#a07a42" stroke="#5a4020"/>${Array.from({ length: 9 }, (_, i) => `<line x1="${x - 22}" y1="${y + 12 + i * 5}" x2="${x - 2}" y2="${y + 12 + i * 5}" stroke="#000" stroke-opacity=".28"/><line x1="${x + 50}" y1="${y + 12 + i * 5}" x2="${x + 70}" y2="${y + 12 + i * 5}" stroke="#000" stroke-opacity=".28"/>`).join("")}<rect x="${x + 4}" y="${y + 8}" width="40" height="46" fill="#2d3842"/>`; }).join("")).join("")}
<rect x="0" y="264" width="250" height="36" fill="#9c8760"/><rect x="0" y="262" width="250" height="5" fill="#d6c39c"/>`,
);
