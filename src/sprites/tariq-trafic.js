// Sprites du trafic lointain de Tariq el Matar : voitures, bus et scooters de couleurs variables.

const reliefVoiture = `<defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
const roue = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#111" stroke="#000" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#9e9e9e"/>`;

// Berline de couleur c
const CORPS_BERLINE = "M6,38 L6,29 Q8,23 28,21 L52,20 Q66,7 90,7 L116,8 Q130,11 140,20 L152,23 Q158,27 158,38 Z";
const berlineLoin = (nom, c) =>
  svg(
    nom,
    160,
    50,
    `${reliefVoiture}
<path d="${CORPS_BERLINE}" fill="${c}" stroke="#000" stroke-width="2"/><path d="${CORPS_BERLINE}" fill="url(#sh)"/>
<path d="M58,20 Q68,11 88,11 L112,12 Q122,14 130,20 Z" fill="#9fc0d3" stroke="#000"/><line x1="92" y1="11" x2="92" y2="20" stroke="#000" stroke-width="2"/>
<rect x="146" y="26" width="9" height="4" fill="#fff59d"/><rect x="6" y="28" width="5" height="5" fill="#e53935"/>
${roue(38, 38, 9)}${roue(124, 38, 9)}`,
  );
["#c9ced2", "#f2f2f2", "#2c3e50", "#7f8c8d", "#8e6e53", "#2c6fa8"].forEach((c, i) => berlineLoin("vlB" + i, c));

// SUV de couleur c
const CORPS_SUV = "M6,43 L6,25 Q8,19 24,18 L40,17 L56,7 L132,7 L150,19 L162,23 Q166,27 166,43 Z";
const suvLoin = (nom, c) =>
  svg(
    nom,
    170,
    56,
    `${reliefVoiture}
<path d="${CORPS_SUV}" fill="${c}" stroke="#000" stroke-width="2"/><path d="${CORPS_SUV}" fill="url(#sh)"/>
<path d="M60,17 L68,10 L128,10 L142,18 Z" fill="#9fc0d3" stroke="#000"/><line x1="96" y1="10" x2="96" y2="17" stroke="#000" stroke-width="2"/>
<rect x="152" y="26" width="10" height="4" fill="#fff59d"/><rect x="6" y="27" width="5" height="6" fill="#e53935"/>
${roue(38, 44, 10)}${roue(134, 44, 10)}`,
  );
["#e8e8e8", "#1f2a33", "#a52a2a", "#6e7b6a"].forEach((c, i) => suvLoin("vlS" + i, c));

// Minibus de service blanc à liseré bleu
svg(
  "vlMini",
  190,
  66,
  `${reliefVoiture}
<path d="M4,54 L4,20 Q4,14 12,14 L150,14 Q160,14 166,24 L182,36 Q186,40 186,48 L186,54 Z" fill="#f4f4f4" stroke="#000" stroke-width="2"/><path d="M4,54 L4,20 Q4,14 12,14 L150,14 Q160,14 166,24 L182,36 Q186,40 186,48 L186,54 Z" fill="url(#sh)"/>
<rect x="12" y="20" width="128" height="16" fill="#9fc0d3" stroke="#000"/>
${[44, 76, 108].map((x) => `<line x1="${x}" y1="20" x2="${x}" y2="36" stroke="#000" stroke-width="2"/>`).join("")}
<polygon points="146,20 158,20 172,36 146,36" fill="#9fc0d3" stroke="#000"/>
<rect x="4" y="42" width="182" height="5" fill="#1f6fb2"/>
<rect x="176" y="40" width="9" height="4" fill="#fff59d"/><rect x="4" y="38" width="5" height="6" fill="#e53935"/>
${roue(38, 54, 10)}${roue(146, 54, 10)}`,
);

// Bus blanc et bleu
svg(
  "vlBus",
  260,
  84,
  `${reliefVoiture}
<path d="M4,62 L4,16 Q4,10 12,10 L240,10 Q256,10 256,26 L256,62 Z" fill="#f6f6f6" stroke="#000" stroke-width="2"/><path d="M4,62 L4,16 Q4,10 12,10 L240,10 Q256,10 256,26 L256,62 Z" fill="url(#sh)"/>
${Array.from({ length: 10 }, (_, i) => `<rect x="${12 + i * 20}" y="18" width="16" height="20" fill="#9fc0d3" stroke="#000"/>`).join("")}
<polygon points="218,18 250,18 252,40 218,40" fill="#9fc0d3" stroke="#000"/>
<rect x="4" y="44" width="252" height="8" fill="#1f6fb2"/><rect x="4" y="52" width="252" height="3" fill="#e53935"/>
<rect x="244" y="48" width="10" height="5" fill="#fff59d"/><rect x="4" y="46" width="5" height="7" fill="#e53935"/>
${roue(60, 64, 12)}${roue(200, 64, 12)}`,
);

// Scooter avec pilote (et passager ou caisse de livraison) : scooter de couleur c, haut du pilote h, casque k
function scooterPilote(nom, c, h, k, option) {
  svg(
    nom,
    90,
    84,
    `
${option === "caisse" ? `<rect x="2" y="26" width="26" height="24" rx="2" fill="#f9a825" stroke="#7a5200" stroke-width="1.5"/><rect x="8" y="34" width="14" height="6" fill="#d32f2f"/>` : ""}
${option === "duo" ? `<path d="M16,60 L19,34 Q23,30 29,34 L31,52 L27,60 Z" fill="#8e24aa"/><circle cx="25" cy="26" r="5.5" fill="#d9a577"/><path d="M19,26 a6.5,6.5 0 0 1 13,0 Z" fill="#222"/>` : ""}
<g transform="translate(0 22)">
<circle cx="20" cy="46" r="10" fill="#1a1a1a"/><circle cx="20" cy="46" r="4" fill="#aaa"/>
<circle cx="72" cy="46" r="10" fill="#1a1a1a"/><circle cx="72" cy="46" r="4" fill="#aaa"/>
<path d="M6,36 Q8,22 24,21 L48,22 L54,32 L42,42 L10,42 Z" fill="${c}" stroke="#00000066"/>
<rect x="22" y="15" width="28" height="7" rx="3" fill="#1c1c1c"/>
<path d="M56,16 L68,40 L60,46 L50,40 L52,22 Z" fill="${c}" stroke="#00000066"/>
<line x1="63" y1="26" x2="72" y2="46" stroke="#555" stroke-width="3"/>
<line x1="58" y1="14" x2="68" y2="9" stroke="#222" stroke-width="3" stroke-linecap="round"/>
<rect x="64" y="24" width="6" height="5" rx="2" fill="#fff59d"/><rect x="36" y="42" width="26" height="4" fill="#333"/>
</g>
<path d="M31,38 L34,14 Q38,10 45,14 L46,30 L42,38 Z" fill="${h}"/>
<line x1="43" y1="17" x2="62" y2="33" stroke="${h}" stroke-width="4" stroke-linecap="round"/>
<path d="M36,38 L52,44 L54,62" fill="none" stroke="#2b3a47" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="41" cy="6" r="5.5" fill="#d9a577"/><path d="M34.5,6 a6.5,6.5 0 0 1 13,0 Z" fill="${k}"/><rect x="43" y="5" width="6" height="3" fill="#222" opacity=".7"/>`,
  );
}
scooterPilote("scPilote1", "#2c5fa8", "#c0392b", "#f4f4f4");
scooterPilote("scPilote2", "#e8e8e8", "#222222", "#222222");
scooterPilote("scLivreur", "#c4262e", "#f9a825", "#f9a825", "caisse");
scooterPilote("scDuo", "#2e7d32", "#34495e", "#e53935", "duo");
