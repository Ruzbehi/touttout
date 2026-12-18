// Sprites du Downtown (1/3) : quartier de Haifa Wehbé, immeubles récents, cafés, parasols Em Sherif et voitures de luxe.

// Immeuble récent : façade de pierre, étages à balcons de verre, rez-de-chaussée en café ou restaurant.
// o = { etages, mur, dalle, vitre, balcon, enseigne, cEnseigne, store }
function immeubleRecent(nom, w, o) {
  const h = 64 + o.etages * 52 + 10,
    baies = Math.round(w / 52),
    bw = (w - 16) / baies;
  let s = `<defs><linearGradient id="vt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.vitre[0]}"/><stop offset="1" stop-color="${o.vitre[1]}"/></linearGradient>
<linearGradient id="mu" x1="0" x2="1"><stop offset="0" stop-color="${o.mur}"/><stop offset="1" stop-color="${o.mur2}"/></linearGradient></defs>
<rect x="0" y="10" width="${w}" height="${h - 10}" fill="url(#mu)"/>
<rect x="-2" y="2" width="${w + 4}" height="10" fill="${o.dalle}" stroke="#7d7869" stroke-width=".8"/>
<rect x="6" y="-2" width="${w - 12}" height="5" fill="#9a9686"/>`;
  for (let f = 0; f < o.etages; f++) {
    const y = h - 64 - (f + 1) * 52;
    s += `<rect x="-2" y="${y + 48}" width="${w + 4}" height="5" fill="${o.dalle}" stroke="#7d7869" stroke-width=".6"/>`;
    for (let b = 0; b < baies; b++) {
      const x = 8 + b * bw;
      s += `<rect x="${x + 3}" y="${y + 9}" width="${bw - 6}" height="36" fill="url(#vt)" stroke="#2c3a40" stroke-width="1.2"/>
<line x1="${x + bw / 2}" y1="${y + 9}" x2="${x + bw / 2}" y2="${y + 45}" stroke="#2c3a40"/>
<polygon points="${x + 4},${y + 10} ${x + bw / 2 - 2},${y + 10} ${x + 4},${y + 30}" fill="#fff" opacity=".2"/>`;
      if ((f + b) % 2 === 0)
        s += `<rect x="${x - 1}" y="${y + 32}" width="${bw + 2}" height="16" fill="${o.balcon}" opacity=".62" stroke="#3c5b55" stroke-width=".8"/><line x1="${x - 1}" y1="${y + 33}" x2="${x + bw + 1}" y2="${y + 33}" stroke="#e8efec" stroke-width="1.4"/>`;
      if ((f * 3 + b) % 5 === 0) s += `<ellipse cx="${x + bw / 2}" cy="${y + 31}" rx="${bw * 0.3}" ry="5" fill="#4f8f3e"/>`;
    }
  }
  const y0 = h - 64;
  s += `<rect x="0" y="${y0}" width="${w}" height="64" fill="#34353a"/>
<rect x="-2" y="${y0 - 2}" width="${w + 4}" height="5" fill="${o.dalle}"/>
<rect x="6" y="${y0 + 20}" width="${w - 12}" height="42" fill="#f3d9a4" opacity=".55" stroke="#1c1d20" stroke-width="1.4"/>
${Array.from({ length: baies + 1 }, (_, i) => `<rect x="${5 + i * ((w - 10) / baies)}" y="${y0 + 18}" width="3" height="46" fill="#1c1d20"/>`).join("")}
<path d="M0,${y0 + 6} H${w} V${y0 + 22} H0 Z" fill="${o.store}"/>
${Array.from({ length: Math.round(w / 12) }, (_, i) => `<rect x="${i * 12}" y="${y0 + 6}" width="6" height="16" fill="#fff" opacity=".85"/>`).join("")}
<rect x="${w / 2 - 44}" y="${y0 - 14}" width="88" height="17" rx="2" fill="#17181b" stroke="${o.cEnseigne}"/>
<text x="${w / 2}" y="${y0 - 2}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" letter-spacing="1.4" fill="${o.cEnseigne}">${o.enseigne}</text>`;
  svg(nom, w, h, s);
}

immeubleRecent("immRecentA", 250, {
  etages: 5,
  mur: "#efe6d2",
  mur2: "#d5c9ad",
  dalle: "#f7f2e4",
  vitre: ["#a8cbd4", "#3d6676"],
  balcon: "#7fb5a8",
  enseigne: "COFFEE LAB",
  cEnseigne: "#f0d28a",
  store: "#c0392b",
});
immeubleRecent("immRecentB", 230, {
  etages: 6,
  mur: "#d4d2cb",
  mur2: "#a9a69c",
  dalle: "#ecebe6",
  vitre: ["#b8d6e6", "#2f5870"],
  balcon: "#93c3d6",
  enseigne: "SUSHI BAR",
  cEnseigne: "#ff9d8a",
  store: "#2c6fa8",
});
immeubleRecent("immRecentC", 260, {
  etages: 4,
  mur: "#d9c3a0",
  mur2: "#b49a73",
  dalle: "#efe4cd",
  vitre: ["#c4dbd8", "#46716f"],
  balcon: "#a3c9a0",
  enseigne: "LE BISTRO",
  cEnseigne: "#fff",
  store: "#2e7d32",
});
immeubleRecent("immRecentD", 270, {
  etages: 7,
  mur: "#bfc6c8",
  mur2: "#8e989b",
  dalle: "#e4e8e8",
  vitre: ["#9ec2d2", "#274a5e"],
  balcon: "#7aaec0",
  enseigne: "GRILL &amp; CO",
  cEnseigne: "#ffd166",
  store: "#6d4c41",
});

// Immeuble de Haifa : briques orangées, grandes baies vitrées bleu-vert, balcons de verre fumé avec plantes, terrasse du café au pied
svg(
  "immeubleHaifa",
  440,
  350,
  `
<defs>
<linearGradient id="brq" x1="0" x2="1"><stop offset="0" stop-color="#c1714a"/><stop offset=".55" stop-color="#b3633d"/><stop offset="1" stop-color="#9c5232"/></linearGradient>
<linearGradient id="vb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f9a98"/><stop offset="1" stop-color="#1f4a52"/></linearGradient>
<pattern id="tuile" width="14" height="7" patternUnits="userSpaceOnUse"><path d="M0,7 H14 M7,0 V7" stroke="#8a4a2d" stroke-width=".6" opacity=".5"/></pattern>
</defs>
<polygon points="0,86 60,50 60,20 440,8 440,350 0,350" fill="url(#brq)"/>
<polygon points="0,86 60,50 60,20 440,8 440,350 0,350" fill="url(#tuile)"/>
<path d="M0,86 L60,50 L60,20 L120,18 L120,52" fill="none" stroke="#8a4a2d"/>
<rect x="60" y="18" width="380" height="26" fill="#c98258" stroke="#8a4a2d"/>
${Array.from({ length: 26 }, (_, i) => `<rect x="${64 + i * 14.4}" y="24" width="8" height="12" fill="#6b3a24" opacity=".7"/>`).join("")}
<rect x="170" y="54" width="130" height="8" fill="#7a4026"/>
<polygon points="164,54 306,54 290,66 180,66" fill="#5d311d"/>
${[0, 1, 2, 3].map((f) => {
  const y = 86 + f * 58;
  return `
<rect x="0" y="${y + 52}" width="440" height="6" fill="#d9c9ad" opacity=".9"/>
<rect x="0" y="${y + 50}" width="440" height="2" fill="#7a4026" opacity=".5"/>
<rect x="170" y="${y + 6}" width="2" height="46" fill="#2c3a3a"/>
<rect x="200" y="${y + 4}" width="80" height="44" fill="url(#vb)" stroke="#233" stroke-width="2"/>
<line x1="226" y1="${y + 4}" x2="226" y2="${y + 48}" stroke="#233" stroke-width="2"/><line x1="254" y1="${y + 4}" x2="254" y2="${y + 48}" stroke="#233" stroke-width="2"/>
<line x1="200" y1="${y + 26}" x2="280" y2="${y + 26}" stroke="#233"/>
<polygon points="204,${y + 6} 222,${y + 6} 204,${y + 30}" fill="#fff" opacity=".22"/>
<rect x="292" y="${y + 10}" width="30" height="40" fill="url(#vb)" stroke="#233" stroke-width="2"/>
<rect x="334" y="${y + 6}" width="70" height="44" fill="url(#vb)" stroke="#233" stroke-width="2"/><line x1="357" y1="${y + 6}" x2="357" y2="${y + 50}" stroke="#233" stroke-width="1.6"/><line x1="381" y1="${y + 6}" x2="381" y2="${y + 50}" stroke="#233" stroke-width="1.6"/>
<rect x="418" y="${y + 12}" width="22" height="38" fill="url(#vb)" stroke="#233" stroke-width="2"/>`;
}).join("")}
${[0, 1, 2].map((f) => {
  const y = 86 + f * 58;
  return `
<rect x="30" y="${y + 20}" width="120" height="38" fill="#5aa6a0" opacity=".72" stroke="#2d6b6a" stroke-width="1.4"/>
<rect x="26" y="${y + 56}" width="130" height="6" fill="#d9c9ad" stroke="#9c8a6a" stroke-width=".8"/>
<rect x="30" y="${y + 24}" width="120" height="2" fill="#e9f1ee"/>
${Array.from({ length: 9 }, (_, i) => `<line x1="${36 + i * 13.5}" y1="${y + 26}" x2="${36 + i * 13.5}" y2="${y + 58}" stroke="#2d6b6a" stroke-width=".7" opacity=".6"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${40 + i * 13}" cy="${y + 15 + (i % 3) * 2}" rx="7" ry="${8 + (i % 2) * 3}" fill="${i % 2 ? "#4f8f3e" : "#6aa84f"}"/>`).join("")}
<rect x="30" y="${y + 20}" width="120" height="38" fill="url(#vb)" opacity=".25"/>`;
}).join("")}
<rect x="300" y="256" width="140" height="94" fill="#2b2f33"/>
<rect x="0" y="258" width="440" height="8" fill="#e3d6bb" stroke="#9c8a6a"/>
<rect x="0" y="266" width="440" height="84" fill="#34383c"/>
${Array.from({ length: 10 }, (_, i) => `<rect x="${12 + i * 43}" y="276" width="31" height="72" fill="#cfe1dd" opacity="${0.32 + (i % 3) * 0.1}" stroke="#1d2023" stroke-width="2"/>`).join("")}
${Array.from({ length: 11 }, (_, i) => `<rect x="${6 + i * 43}" y="270" width="6" height="80" fill="#b99f78"/>`).join("")}
<rect x="130" y="238" width="180" height="22" rx="2" fill="#fbf7ec" stroke="#b99f78"/>
<text x="220" y="254" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="15" letter-spacing="3" fill="#6b3a24">Em Sherif</text>`,
);

// Parasol carré géant et blanc d'Em Sherif, vu de face
svg(
  "parasolSherif",
  230,
  70,
  `
<defs><linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e6"/></linearGradient></defs>
<polygon points="0,52 115,4 230,52" fill="url(#pa)" stroke="#aeb6bb" stroke-width="1.2"/>
<polygon points="115,4 230,52 160,52" fill="#cfd5d9" opacity=".55"/>
<path d="M0,52 H230 V62 Q222,70 214,62 Q206,70 198,62 Q190,70 182,62 Q174,70 166,62 Q158,70 150,62 Q142,70 134,62 Q126,70 118,62 Q110,70 102,62 Q94,70 86,62 Q78,70 70,62 Q62,70 54,62 Q46,70 38,62 Q30,70 22,62 Q14,70 6,62 L0,62 Z" fill="#fff" stroke="#aeb6bb" stroke-width="1.2"/>
<text x="115" y="48" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="13" letter-spacing="2" fill="#2c3238">EM SHERIF</text>
<text x="115" y="58.5" text-anchor="middle" font-family="Arial" font-size="6" letter-spacing="4" fill="#6b747a">CAFÉ</text>`,
);

// Voiture de sport basse (nez à droite) de couleur c
const CORPS_SPORT = "M4,33 L4,25 L26,21 L60,11 L96,8 L120,13 L144,21 L156,25 L156,33 Z";
const voitureSport = (nom, c, c2 = "#222") =>
  svg(
    nom,
    160,
    40,
    `${reliefVoiture}
<path d="${CORPS_SPORT}" fill="${c}" stroke="#000" stroke-width="2"/><path d="${CORPS_SPORT}" fill="url(#sh)"/>
<path d="M62,21 L82,11 L106,11 L122,15 L134,21 Z" fill="#1d2830" stroke="#000"/><line x1="96" y1="11" x2="100" y2="21" stroke="#000" stroke-width="1.6"/>
<path d="M30,26 L130,25" stroke="${c2}" stroke-width="2" opacity=".7"/>
<rect x="146" y="22" width="9" height="3" fill="#fff59d"/><rect x="4" y="24" width="5" height="3" fill="#e53935"/>
<path d="M4,22 L16,20 L16,23 L4,24 Z" fill="${c2}"/>
${roue(36, 32, 8.5)}${roue(124, 32, 8.5)}`,
  );
voitureSport("sportJaune", "#f2c200");
voitureSport("sportRouge", "#c8102e");
voitureSport("sportBlanche", "#f1f1ee", "#1a1a1a");
voitureSport("sportBleue", "#1f4e9c", "#e8e8e8");
voitureSport("sportOrange", "#e8680c");

// Grosses voitures de prestige : 4x4 blancs, gris et noirs, berlines noires et champagne
suvLoin("suvBlanc", "#f6f6f3");
suvLoin("suvGris", "#7d858c");
suvLoin("suvChampagne", "#cdbb97");
suvLoin("suvBordeaux", "#6a1a2c");
berlineLoin("berlineNoire", "#1b1c20");
berlineLoin("berlineBlanche", "#f6f6f3");
berlineLoin("berlineChampagne", "#d8c9a6");

// Mobilier de terrasse blanc : chaise métallique à dossier ajouré
svg(
  "chaiseBlanche",
  26,
  38,
  `
<path d="M5,4 H21 V22 H5 Z" fill="#fff" stroke="#9aa1a6" stroke-width="1.4"/>
${[9, 13, 17].map((x) => `<line x1="${x}" y1="5" x2="${x}" y2="21" stroke="#c3c8cb"/>`).join("")}
<rect x="3" y="22" width="20" height="3" fill="#f3f3f0" stroke="#9aa1a6"/>
<line x1="5" y1="25" x2="4" y2="37" stroke="#9aa1a6" stroke-width="2"/><line x1="21" y1="25" x2="22" y2="37" stroke="#9aa1a6" stroke-width="2"/>`,
);

// Palmier de ville élancé, pour l'avenue récente
svg(
  "palmierMince",
  90,
  250,
  `
<path d="M42,250 Q50,160 46,64 L52,64 Q55,160 51,250 Z" fill="#9a8466" stroke="#5d4a33"/>
${[220, 196, 172, 148, 124, 100, 80].map((y) => `<line x1="44" y1="${y}" x2="52" y2="${y}" stroke="#5d4a33"/>`).join("")}
${[-175, -140, -105, -70, -35, 0, 35, 70, 105, 140, 175].map((a, k) => `<path transform="translate(48,64) rotate(${a})" d="M0,0 Q22,-20 48,-3 Q24,-9 0,0Z" fill="${k % 2 ? "#2e7d32" : "#4fa24b"}" stroke="#1b5e20" stroke-width=".7"/>`).join("")}`,
);
