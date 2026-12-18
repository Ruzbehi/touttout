// Sprites d'Achrafieh (2/2) : Château Musar, tours modernes, maison Frida, glacier Hanna Mitri.

// Château Musar : immeuble brun à balcons en saillie, enseigne de salle de sport à gauche, grande enseigne en lettres cursives, boutique ouverte sur un mur de bouteilles
// La dame (dessinée en direct) se tient dans l'ouverture : MUSAR_PORTE donne son centre et son sol dans le sprite
const MUSAR_PORTE = { x: 248, y: 440 };
svg(
  "chateauMusar",
  330,
  440,
  `
<defs><linearGradient id="mu2" x1="0" x2="1"><stop offset="0" stop-color="#b8926a"/><stop offset="1" stop-color="#9a7650"/></linearGradient></defs>
<rect x="0" y="0" width="330" height="440" fill="#cfc2ae"/>
<rect x="30" y="0" width="300" height="440" fill="url(#mu2)"/><rect x="30" y="0" width="8" height="440" fill="#fff" opacity=".14"/>
${[0, 1, 2, 3, 4].map((f) => `<rect x="${200 + (f % 2) * 28}" y="${24 + f * 58}" width="${130 - (f % 2) * 28}" height="30" fill="#a98458" stroke="#6e5232"/><rect x="${204 + (f % 2) * 28}" y="${30 + f * 58}" width="24" height="20" fill="#e8d6b4" stroke="#5a4020"/>`).join("")}
${Array.from({ length: 7 }, (_, f) => [52, 100, 148].map((x) => `<rect x="${x}" y="${18 + f * 44}" width="${f % 2 ? 22 : 26}" height="26" fill="#f4ece0" stroke="#6e5232"/><rect x="${x + 3}" y="${21 + f * 44}" width="${f % 2 ? 16 : 20}" height="20" fill="#35424d"/>`).join("")).join("")}
<rect x="36" y="262" width="82" height="48" fill="#3a6aa8" stroke="#1d3a66" stroke-width="2"/><text x="77" y="282" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#fff">René</text><text x="77" y="298" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#fff">Homsy</text>
<rect x="0" y="318" width="136" height="42" fill="#1a1a1e"/><path d="M10,330 l16,-8 l8,8 l-12,14 z" fill="#fff"/><text x="76" y="337" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="14" fill="#fff" letter-spacing="1">GRAVITY</text><text x="76" y="350" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#d8d8d8" letter-spacing=".8">SPECIALIZED FITNESS</text>
<rect x="0" y="360" width="136" height="80" fill="#5a4a4a"/><rect x="0" y="360" width="136" height="80" fill="#2c2022" opacity=".5"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${6 + (i % 4) * 32}" y="${366 + Math.floor(i / 4) * 24}" width="26" height="18" fill="#a02a3a" opacity=".6"/>`).join("")}
<rect x="136" y="326" width="176" height="42" fill="#dfe2e3" stroke="#8d9296" stroke-width="2"/><text x="224" y="356" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="25" fill="#2b2b30">Chateau Musar</text>
<rect x="140" y="368" width="64" height="72" fill="#8e9498"/>${Array.from({ length: 12 }, (_, i) => `<line x1="140" y1="${372 + i * 6}" x2="204" y2="${372 + i * 6}" stroke="#6a7074"/>`).join("")}<rect x="140" y="368" width="64" height="72" fill="#fff" opacity=".12"/>
<rect x="208" y="368" width="80" height="72" fill="#3a1e18"/><rect x="212" y="372" width="72" height="68" fill="#f0c476"/><rect x="212" y="372" width="72" height="68" fill="#fff" opacity=".1"/>
${Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${216 + c * 11.4}" y="${378 + r * 17}" width="5" height="13" rx="2" fill="${["#6a1a2a", "#3a2a1a", "#8a2a2a"][(r + c) % 3]}"/><rect x="${217.6 + c * 11.4}" y="${375 + r * 17}" width="2" height="4" fill="#3a2a1a"/>`).join("")).join("")}
${[0, 1, 2].map((r) => `<rect x="212" y="${392 + r * 17}" width="72" height="2" fill="#7a5a30"/>`).join("")}
<rect x="288" y="338" width="40" height="102" fill="#fbfbfa" stroke="#9a9a96"/><circle cx="308" cy="362" r="11" fill="#fff" stroke="#b8353a" stroke-width="2"/><path d="M302,362 h12 M308,356 v12" stroke="#b8353a" stroke-width="2"/><text x="308" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" fill="#444">Château</text><text x="308" y="397" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" fill="#444">Musar</text>
<rect x="0" y="434" width="330" height="6" fill="#8e8776"/>`,
);

// Tour à gradins : étages en retrait successifs, terrasses plantées, garde-corps de verre
svg(
  "tourGradins",
  170,
  440,
  `
${Array.from({ length: 11 }, (_, f) => {
  const dx = (f % 3) * 12,
    y = 20 + f * 36;
  return `<rect x="${20 + dx}" y="${y}" width="${130 - (f % 3) * 6}" height="30" fill="#d8d3c4" stroke="#8d897c"/><rect x="${26 + dx}" y="${y + 6}" width="${88 - (f % 3) * 4}" height="20" fill="#3f6c84"/><rect x="${26 + dx}" y="${y + 6}" width="${88 - (f % 3) * 4}" height="7" fill="#9ec4d4" opacity=".6"/><rect x="${14 + dx}" y="${y + 28}" width="${142 - (f % 3) * 4}" height="6" fill="#f0ece0" stroke="#8d897c"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="${22 + dx + i * 26}" cy="${y + 24}" r="6" fill="${["#3d8a46", "#5aa458", "#2b6e34"][(i + f) % 3]}"/>`).join("")}`;
}).join("")}
<rect x="30" y="416" width="120" height="24" fill="#bfb9aa"/>`,
);

// Tour de verre courbe : bandeaux bleutés incurvés, piliers de pierre sur le côté, base plantée de palmiers
svg(
  "tourCourbe",
  150,
  460,
  `
<defs><linearGradient id="tc" x1="0" x2="1"><stop offset="0" stop-color="#d9cfb8"/><stop offset=".3" stop-color="#cdc2aa"/><stop offset="1" stop-color="#a69a82"/></linearGradient><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4c8d8"/><stop offset="1" stop-color="#3b6b86"/></linearGradient></defs>
<path d="M30,0 H150 V460 H20 Q14,230 30,0 Z" fill="url(#tc)" stroke="#8d8270"/>
${Array.from({ length: 13 }, (_, i) => `<path d="M${34 - (i % 4) * 2},${22 + i * 32} Q${84},${14 + i * 32} 146,${22 + i * 32} V${44 + i * 32} Q84,${36 + i * 32} ${32 - (i % 4) * 2},${44 + i * 32} Z" fill="url(#tg)" stroke="#2a4558"/><path d="M${46},${40 + i * 32} Q96,${30 + i * 32} 136,${34 + i * 32}" stroke="#fff" stroke-opacity=".3" fill="none" stroke-width="2"/>`).join("")}
${Array.from({ length: 13 }, (_, i) => `<rect x="${24 - (i % 4)}" y="${44 + i * 32}" width="126" height="3" fill="#efe9d8" opacity=".8"/>`).join("")}
<rect x="30" y="430" width="120" height="30" fill="#bcb29c"/>`,
);

// Maison Frida : villa de pierre à tourelles crénelées, loggias à colonnes blanches, volets rouges, haut mur de jardin rouge et blanc, portail en arc et escalier
svg(
  "fridaMaison",
  400,
  350,
  `
<defs><linearGradient id="fm" x1="0" x2="1"><stop offset="0" stop-color="#f3e6cc"/><stop offset="1" stop-color="#d9c8a4"/></linearGradient></defs>
<rect x="60" y="64" width="290" height="190" fill="url(#fm)" stroke="#a8946a"/>
<rect x="150" y="14" width="86" height="60" fill="url(#fm)" stroke="#a8946a"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${150 + i * 13}" y="6" width="8" height="10" fill="#f3e6cc" stroke="#a8946a" stroke-width=".8"/>`).join("")}<rect x="176" y="30" width="34" height="40" fill="#cfb78a" stroke="#8c7340"/><path d="M182,70 V48 q11,-14 22,0 V70" fill="#3a2a22"/>
${[[42, 0], [292, 0]].map(([x]) => `<rect x="${x}" y="44" width="76" height="216" rx="16" fill="url(#fm)" stroke="#a8946a"/><rect x="${x - 4}" y="36" width="84" height="12" fill="#f0e2c4" stroke="#a8946a"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x - 2 + i * 14}" y="26" width="9" height="12" fill="#f0e2c4" stroke="#a8946a" stroke-width=".8"/>`).join("")}`).join("")}
${[[40, 82], [290, 82], [40, 152], [290, 152]].map(([x, y]) => `<rect x="${x}" y="${y + 40}" width="80" height="5" fill="#f4f0e6" stroke="#a8946a"/><rect x="${x + 4}" y="${y + 22}" width="72" height="2" fill="#2a2a2a"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${x + 6 + i * 6.6}" y1="${y + 22}" x2="${x + 6 + i * 6.6}" y2="${y + 40}" stroke="#2a2a2a"/>`).join("")}${[x + 6, x + 38, x + 70].map((cx) => `<rect x="${cx}" y="${y - 12}" width="4" height="52" fill="#fbf8ee" stroke="#a8946a" stroke-width=".7"/>`).join("")}<rect x="${x + 4}" y="${y - 16}" width="72" height="5" fill="#fbf8ee" stroke="#a8946a" stroke-width=".7"/><rect x="${x + 14}" y="${y + 2}" width="50" height="22" fill="#4a2a24" opacity=".85"/>`).join("")}
${Array.from({ length: 3 }, (_, f) => [100, 150, 250, 300].map((x) => `<rect x="${x}" y="${80 + f * 56}" width="24" height="38" fill="#f6efe0" stroke="#a8946a"/><rect x="${x + 3}" y="${83 + f * 56}" width="18" height="32" fill="#8a2a2a"/><rect x="${x + 11}" y="${83 + f * 56}" width="2" height="32" fill="#f6efe0"/><rect x="${x - 6}" y="${83 + f * 56}" width="6" height="32" fill="#a83a32"/><rect x="${x + 24}" y="${83 + f * 56}" width="6" height="32" fill="#a83a32"/>`).join("")).join("")}
<path d="M0,252 Q80,234 200,246 Q320,232 400,252 V270 H0 Z" fill="#3c7a3c"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${6 + i * 13.2}" cy="${252 + (i % 3) * 4 - Math.sin(i) * 3}" r="9" fill="${["#3d8a46", "#2b6e34", "#58a458"][i % 3]}"/>`).join("")}
<rect x="0" y="262" width="400" height="88" fill="#b8353a" stroke="#7a1d22"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${14 + i * 66}" y="272" width="46" height="64" fill="#a82a30" stroke="#7a1d22" stroke-width="1.4"/>`).join("")}
${[2, 66, 134, 262, 330, 396].map((x) => `<rect x="${x - 6}" y="250" width="14" height="98" fill="#f6f0e2" stroke="#a8a290"/><circle cx="${x + 1}" cy="244" r="8" fill="#fbf8ee" stroke="#a8a290"/><circle cx="${x + 1}" cy="244" r="3.6" fill="#ffe9a8"/>`).join("")}
<path d="M164,350 V300 q0,-34 36,-34 q36,0 36,34 V350 Z" fill="#faf6ea" stroke="#a8a290" stroke-width="2"/><path d="M174,350 V302 q0,-24 26,-24 q26,0 26,24 V350 Z" fill="#241c1c"/><path d="M176,350 V304 q0,-20 24,-20 q24,0 24,20 Z" fill="#f4ead2" opacity=".22"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${178 + i * 4}" y="${336 + i * 2.4}" width="${44 - i * 8}" height="3" fill="#cfc7b4"/>`).join("")}
<rect x="262" y="276" width="56" height="26" fill="#d92b2b" stroke="#fff"/><text x="290" y="294" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="15" fill="#fff" letter-spacing="1">TOTO</text>
<circle cx="130" cy="296" r="10" fill="#f4f4f4" stroke="#3a6ad0" stroke-width="2"/><path d="M125,296 h10 M131,291 l4,5 l-4,5" stroke="#3a6ad0" stroke-width="2" fill="none"/>
<rect x="0" y="344" width="400" height="6" fill="#8e8776"/>`,
);

// Glacier Hanna Mitri : vieille maison de grès éventrée par la guerre (crépi arraché, œils-de-bœuf, balcon de fer, volets verts), boutique de glaces au rez-de-chaussée
// MITRI_COMPTOIR donne l'abscisse du comptoir dans le sprite (là où les enfants font la queue)
const MITRI_COMPTOIR = 197;
svg(
  "mitriMaison",
  260,
  330,
  `
<defs><linearGradient id="mm" x1="0" x2="1"><stop offset="0" stop-color="#cdbb98"/><stop offset=".5" stop-color="#bba684"/><stop offset="1" stop-color="#a39070"/></linearGradient></defs>
<path d="M8,26 H246 L252,44 V330 H4 V44 Z" fill="url(#mm)" stroke="#6e5f46" stroke-width="2"/><rect x="0" y="16" width="256" height="14" fill="#d4c4a2" stroke="#6e5f46"/><path d="M14,16 l8,-10 l8,10 M60,16 l8,-9 l8,9" fill="#bfb090"/>
${[[34, 84, 38, 30], [150, 112, 42, 34], [90, 170, 30, 26], [28, 210, 44, 28], [170, 214, 36, 26], [118, 60, 28, 22]].map(([x, y, w, h], i) => `<path d="M${x},${y} l${w * 0.3},-${3 + (i % 3)} l${w * 0.4},${4} l${w * 0.3},-${2} v${h} l-${w * 0.3},${3} l-${w * 0.4},-${4} l-${w * 0.3},${2} z" fill="${i % 2 ? "#a5805c" : "#d9ccb0"}" opacity=".85"/>`).join("")}
${[[34, 44, 36, 56], [150, 44, 36, 56]].map(([x, y, w, h]) => `<path d="M${x},${y + h} V${y + 16} q0,-16 ${w / 2},-16 q${w / 2},0 ${w / 2},16 V${y + h} Z" fill="#2c3a32" stroke="#5a5040" stroke-width="2.4"/><rect x="${x - 12}" y="${y + 4}" width="12" height="${h - 4}" fill="#5f8a64" stroke="#2c4a34"/><rect x="${x + w}" y="${y + 4}" width="12" height="${h - 4}" fill="#5f8a64" stroke="#2c4a34"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${x - 12}" y1="${y + 10 + i * 6}" x2="${x}" y2="${y + 10 + i * 6}" stroke="#000" stroke-opacity=".3"/><line x1="${x + w}" y1="${y + 10 + i * 6}" x2="${x + w + 12}" y2="${y + 10 + i * 6}" stroke="#000" stroke-opacity=".3"/>`).join("")}`).join("")}
${[[100, 96], [120, 128], [210, 150], [22, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#2c3a32" stroke="#e4d8bc" stroke-width="3.4"/>`).join("")}
<rect x="76" y="104" width="76" height="6" fill="#a89a7e" stroke="#5a5040"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${80 + i * 6.2}" y1="86" x2="${80 + i * 6.2}" y2="104" stroke="#26262a"/>`).join("")}<rect x="76" y="86" width="76" height="2.4" fill="#26262a"/><path d="M104,104 V60 h-12 V104" fill="#3a2f26" opacity="0"/>
<rect x="164" y="170" width="38" height="46" fill="#d9ccb0" stroke="#5a5040"/><rect x="168" y="174" width="30" height="38" fill="#2c3a32"/><rect x="160" y="182" width="9" height="30" fill="#5f8a64" stroke="#2c4a34"/><rect x="198" y="182" width="9" height="30" fill="#5f8a64" stroke="#2c4a34"/>
<rect x="30" y="236" width="30" height="46" fill="#c8b890" stroke="#5a5040" stroke-width="2"/><path d="M30,282 V252 q0,-14 15,-14 q15,0 15,14 V282 Z" fill="#2a2420" opacity=".0"/>
<rect x="4" y="268" width="248" height="62" fill="#efe9dc" stroke="#6e5f46"/>
<path d="M14,268 h134 l6,22 h-146 z" fill="#c9c6bf"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${14 + i * 19.2},268 h9.6 l1.2,22 h-9.6 z" fill="#f4a6c0"/>`).join("")}
<rect x="14" y="290" width="128" height="40" fill="#d9eef0" stroke="#7a8a8e"/><rect x="14" y="290" width="128" height="40" fill="#fff" opacity=".18"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${20 + (i % 4) * 29}" y="${298 + Math.floor(i / 4) * 16}" width="22" height="10" rx="3" fill="${["#f4a6c0", "#6b3f2a", "#a8d89a", "#f6e08a", "#e87a5a", "#fff3d6", "#b58ad8", "#7ad0c4"][i]}"/>`).join("")}
<rect x="148" y="268" width="98" height="62" fill="#1f2a30"/><rect x="152" y="272" width="90" height="58" fill="#ffe9c0" opacity=".78"/><rect x="152" y="296" width="90" height="6" fill="#9aa4a8"/><rect x="158" y="302" width="76" height="28" fill="#f6f6f2" stroke="#9aa4a8"/><circle cx="196" cy="318" r="9" fill="#f4a6c0"/><circle cx="214" cy="318" r="9" fill="#6b3f2a"/><circle cx="178" cy="318" r="9" fill="#a8d89a"/>
<rect x="22" y="248" width="92" height="16" fill="#ffffff" stroke="#3a6ab0" stroke-width="1.6"/><text x="68" y="260" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="12" fill="#2a58a8">Hanna Mitri</text>
<path d="M232,238 l8,0 l-4,14 z" fill="#d9a35a"/><circle cx="236" cy="234" r="5" fill="#f4a6c0"/>
<path d="M252,70 L262,70 V330 H252 Z" fill="#8a7a5a" opacity=".5"/><path d="M0,120 Q60,124 120,112 T260,122" stroke="#222" stroke-width="1" fill="none" opacity=".7"/>`,
);
