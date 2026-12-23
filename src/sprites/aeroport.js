// Sprites de l'aéroport de Beyrouth : avion MEA, terminaux, tour de contrôle, coupole, voitures, abribus.

png("avionMEA", "assets/avionMEA.webp", 400, 168);

// Tour de contrôle : cabine vitrée, fût en béton, antenne
svg(
  "tour",
  90,
  280,
  `
<defs>
  <linearGradient id="fut" x1="0" x2="1"><stop offset="0" stop-color="#b8b2a4"/><stop offset=".5" stop-color="#e8e2d2"/><stop offset="1" stop-color="#9a9486"/></linearGradient>
  <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#90caf9"/><stop offset="1" stop-color="#1c3b57"/></linearGradient>
</defs>
<rect x="43" y="0" width="3" height="44" fill="#78909c"/><rect x="38" y="22" width="13" height="3" fill="#78909c"/>
<rect x="6" y="42" width="78" height="10" rx="3" fill="#cfd8dc" stroke="#78909c"/>
<path d="M8,52 L82,52 L70,112 L20,112 Z" fill="url(#cab)" stroke="#263238" stroke-width="1.5"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="${12 + i * 16.5}" y1="52" x2="${22 + i * 11.5}" y2="112" stroke="#263238" stroke-width="1.2"/>`).join("")}
<line x1="14" y1="82" x2="76" y2="82" stroke="#263238" stroke-width="1.2"/>
<rect x="16" y="112" width="58" height="8" fill="#90a4ae" stroke="#607d8b"/>
<rect x="30" y="120" width="30" height="160" fill="url(#fut)" stroke="#8d8778"/>
<rect x="30" y="170" width="30" height="3" fill="#8d8778"/><rect x="30" y="220" width="30" height="3" fill="#8d8778"/>`,
);

// Terminal : façade beige, enseigne, verrière, niveau départs avec rambarde, hall d'arrivée en dessous
svg(
  "terminalBeyrouth",
  900,
  200,
  `
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dbb9"/><stop offset="1" stop-color="#cdb88f"/></linearGradient>
  <linearGradient id="vr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d7390"/><stop offset="1" stop-color="#16293a"/></linearGradient>
  <pattern id="mu" width="28" height="46" patternUnits="userSpaceOnUse"><rect x="26" width="2.5" height="46" fill="#10202d"/></pattern>
  <pattern id="ba" width="18" height="12" patternUnits="userSpaceOnUse"><rect x="0" width="2" height="12" fill="#90a4ae"/></pattern>
  <pattern id="fen" width="90" height="64" patternUnits="userSpaceOnUse">
    <rect x="0" width="14" height="64" fill="#d8c7a0"/><rect x="30" y="16" width="44" height="28" fill="#546e7a"/><rect x="36" y="20" width="32" height="4" fill="#ffe082"/>
  </pattern>
</defs>
<rect x="40" y="0" width="860" height="74" fill="url(#bg)"/>
<rect x="860" y="0" width="40" height="74" fill="#b9a47c"/>
${Array.from({ length: 14 }, (_, k) => `<line x1="${100 + k * 60}" y1="0" x2="${100 + k * 60}" y2="74" stroke="#a89572" opacity=".25"/>`).join("")}
<text x="610" y="30" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="18" fill="#3e2f1f">مطار رفيق الحريري الدولي</text>
<text x="610" y="50" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#3e2f1f">Rafic Hariri International Airport</text>
<polygon points="780,14 772,32 788,32" fill="#2e7d32"/><polygon points="780,24 770,40 790,40" fill="#2e7d32"/><rect x="779" y="40" width="2" height="5" fill="#5d4037"/>
<text x="798" y="40" font-family="Arial" font-weight="bold" font-size="22" fill="#c62828">MEA</text>
<rect x="40" y="74" width="820" height="46" fill="url(#vr)"/><rect x="40" y="74" width="820" height="46" fill="url(#mu)"/>
<rect x="40" y="96" width="820" height="2.5" fill="#10202d"/>
<polygon points="120,74 200,74 150,120 70,120" fill="#fff" opacity=".1"/><polygon points="480,74 580,74 530,120 430,120" fill="#fff" opacity=".1"/>
<rect x="0" y="108" width="900" height="12" fill="url(#ba)"/><rect x="0" y="107" width="900" height="2" fill="#78909c"/>
<rect x="0" y="120" width="900" height="12" fill="#d8c7a0"/><rect x="0" y="132" width="900" height="4" fill="#a89572"/>
<rect x="0" y="136" width="900" height="60" fill="#2c3e50"/><rect x="0" y="136" width="900" height="60" fill="url(#fen)"/>
<rect x="0" y="196" width="900" height="4" fill="#9e9e9e"/>`,
);

// Coupole géodésique du centre de formation des pilotes MEA
svg(
  "coupole",
  340,
  220,
  `
<defs>
  <linearGradient id="dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2fd"/><stop offset=".5" stop-color="#64b5f6"/><stop offset="1" stop-color="#455a64"/></linearGradient>
  <pattern id="tri" width="40" height="35" patternUnits="userSpaceOnUse"><path d="M0,35 L20,0 L40,35 M0,35 L40,35" fill="none" stroke="#263238" stroke-width="1.2" opacity=".55"/></pattern>
  <linearGradient id="soc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceff1"/><stop offset="1" stop-color="#90a4ae"/></linearGradient>
</defs>
<path d="M20,170 A150,160 0 0 1 320,170 Z" fill="url(#dm)" stroke="#263238" stroke-width="2"/>
<path d="M20,170 A150,160 0 0 1 320,170 Z" fill="url(#tri)"/>
<ellipse cx="110" cy="70" rx="50" ry="22" fill="#fff" opacity=".28" transform="rotate(-30 110 70)"/>
<ellipse cx="170" cy="172" rx="150" ry="10" fill="#558b2f"/>
<rect x="20" y="170" width="300" height="50" rx="6" fill="url(#soc)" stroke="#78909c"/>
<text x="170" y="189" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#37474f">مركز تدريب الطيارين</text>
<text x="170" y="206" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#37474f">MEA Pilot Training Center</text>`,
);

// Berline noire (taxi de luxe de l'aéroport), nez à droite
svg(
  "berline",
  160,
  50,
  `
<defs><linearGradient id="car" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f47"/><stop offset=".4" stop-color="#15171b"/><stop offset="1" stop-color="#050506"/></linearGradient></defs>
<path d="M6,38 L6,29 Q8,23 28,21 L52,20 Q66,7 90,7 L116,8 Q130,11 140,20 L152,23 Q158,27 158,38 Z" fill="url(#car)" stroke="#000" stroke-width="2"/>
<path d="M58,20 Q68,11 88,11 L112,12 Q122,14 130,20 Z" fill="#455a64" stroke="#000"/><line x1="92" y1="11" x2="92" y2="20" stroke="#000" stroke-width="2"/>
<rect x="146" y="26" width="9" height="4" fill="#fff59d"/><rect x="152" y="32" width="6" height="4" fill="#9e9e9e"/><rect x="6" y="28" width="4" height="4" fill="#c62828"/>
<line x1="30" y1="27" x2="145" y2="27" stroke="#fff" stroke-width="1" opacity=".25"/>
<circle cx="38" cy="38" r="9" fill="#111" stroke="#000" stroke-width="2"/><circle cx="38" cy="38" r="4" fill="#9e9e9e"/>
<circle cx="124" cy="38" r="9" fill="#111" stroke="#000" stroke-width="2"/><circle cx="124" cy="38" r="4" fill="#9e9e9e"/>`,
);

// SUV noir, nez à droite
svg(
  "suv",
  170,
  56,
  `
<defs><linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f47"/><stop offset=".4" stop-color="#15171b"/><stop offset="1" stop-color="#050506"/></linearGradient></defs>
<path d="M6,43 L6,25 Q8,19 24,18 L40,17 L56,7 L132,7 L150,19 L162,23 Q166,27 166,43 Z" fill="url(#sv)" stroke="#000" stroke-width="2"/>
<path d="M60,17 L68,10 L128,10 L142,18 Z" fill="#455a64" stroke="#000"/><line x1="96" y1="10" x2="96" y2="17" stroke="#000" stroke-width="2"/>
<rect x="152" y="26" width="10" height="4" fill="#fff59d"/><rect x="6" y="27" width="4" height="5" fill="#c62828"/>
<line x1="24" y1="29" x2="150" y2="29" stroke="#fff" stroke-width="1" opacity=".25"/>
<circle cx="38" cy="44" r="10" fill="#111" stroke="#000" stroke-width="2"/><circle cx="38" cy="44" r="4.5" fill="#9e9e9e"/>
<circle cx="134" cy="44" r="10" fill="#111" stroke="#000" stroke-width="2"/><circle cx="134" cy="44" r="4.5" fill="#9e9e9e"/>`,
);

// Terminal vitré : grand auvent perforé, façade en verre, reflets
svg(
  "terminal",
  900,
  150,
  `
<defs>
  <linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d9fb3"/><stop offset="1" stop-color="#2f4f61"/></linearGradient>
  <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceff1"/><stop offset="1" stop-color="#8e9ea8"/></linearGradient>
  <pattern id="m" width="36" height="112" patternUnits="userSpaceOnUse"><rect x="34" width="3" height="112" fill="#263c49"/></pattern>
</defs>
<rect x="40" y="28" width="70" height="112" fill="#9fb0ba"/>
<rect x="110" y="28" width="790" height="112" fill="url(#v)"/>
<rect x="110" y="28" width="790" height="112" fill="url(#m)"/>
<rect x="110" y="70" width="790" height="3" fill="#263c49"/>
<polygon points="150,28 260,28 200,140 110,140" fill="#fff" opacity=".13"/>
<polygon points="520,28 640,28 580,140 460,140" fill="#fff" opacity=".1"/>
<polygon points="760,28 840,28 790,140 710,140" fill="#fff" opacity=".1"/>
<rect x="300" y="28" width="8" height="112" fill="#cfd8dc"/><rect x="600" y="28" width="8" height="112" fill="#cfd8dc"/>
<rect x="0" y="14" width="900" height="14" fill="url(#t)"/>
<rect x="0" y="20" width="900" height="2" fill="#78909c" opacity=".5"/>
<rect x="30" y="4" width="870" height="10" fill="#cfd8dc"/><rect x="30" y="4" width="870" height="2" fill="#fff"/>
<rect x="0" y="140" width="900" height="10" fill="#607d8b"/>`,
);

// Mât d'éclairage (4 projecteurs)
svg(
  "mat",
  40,
  330,
  `
<rect x="18" y="24" width="4" height="306" fill="#78909c"/><rect x="18" y="24" width="1.5" height="306" fill="#b0bec5"/>
<rect x="2" y="10" width="36" height="14" rx="2" fill="#546e7a"/>
${[0, 1, 2, 3].map((i) => `<rect x="${4 + i * 8}" y="22" width="6" height="5" fill="#fff9c4"/>`).join("")}`,
);

// Horizon lointain : hangars et tour de contrôle dans la brume
svg(
  "lointain",
  900,
  120,
  `
<g fill="#9db4c4" opacity=".75">
  <rect x="20" y="70" width="180" height="50"/><path d="M20,70 Q110,40 200,70 Z"/>
  <rect x="260" y="60" width="120" height="60"/><rect x="420" y="76" width="160" height="44"/>
  <rect x="470" y="20" width="14" height="60"/><polygon points="458,20 496,20 490,6 464,6"/>
  <rect x="640" y="66" width="200" height="54"/><path d="M640,66 Q740,36 840,66 Z"/>
</g>`,
);

// Abribus MEA : auvent beige et panneau lumineux avec cèdre
svg(
  "abribus",
  160,
  200,
  `
<defs><linearGradient id="toi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1ead6"/><stop offset="1" stop-color="#cdbf9c"/></linearGradient></defs>
<rect x="18" y="52" width="5" height="148" fill="#90a4ae" stroke="#546e7a"/>
<path d="M0,44 L146,10 L160,26 L0,62 Z" fill="url(#toi)" stroke="#8d7c58" stroke-width="2"/>
<rect x="64" y="58" width="72" height="136" rx="4" fill="#cfd8dc" stroke="#37474f" stroke-width="3"/>
<rect x="70" y="64" width="60" height="106" fill="#fff"/>
<rect x="98" y="116" width="4" height="9" fill="#5d4037"/>
<g fill="#2e7d32"><polygon points="100,78 92,92 108,92"/><polygon points="100,88 88,106 112,106"/><polygon points="100,100 84,120 116,120"/></g>
<text x="100" y="146" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="17" fill="#c62828">MEA</text>
<rect x="60" y="192" width="80" height="8" fill="#8e9ea8"/>`,
);
