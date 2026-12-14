// Sprites de Zaytouna Bay (1/2) : hôtel Phoenicia en chantier, statue de Rafic Hariri, tours de verre, marina et yachts.

// Tour de verre style Dubaï ; o = { c1, c2 (dégradé du verre), bande (balcons), style: plain | aiguille | courbe | gradins, etage }
function tourVerre(nom, w, h, o) {
  const et = o.etage || 10,
    formes = {
      plain: `M0,6 H${w} V${h} H0 Z`,
      aiguille: `M0,${h} V34 L${w},0 V${h} Z`,
      courbe: `M${w * 0.12},${h} Q${-w * 0.22},${h * 0.5} ${w * 0.3},0 H${w} V${h} Z`,
      gradins: `M0,${h} V0 H${w * 0.5} V${h * 0.15} H${w * 0.75} V${h * 0.4} H${w} V${h} Z`,
    },
    f = formes[o.style || "plain"];
  let s = `<defs>
<linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.c1}"/><stop offset="1" stop-color="${o.c2}"/></linearGradient>
<clipPath id="c"><path d="${f}"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="url(#v)"/>`;
  for (let y = et; y < h; y += et) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#fff" stroke-opacity=".22"/>`;
  for (let x = 8; x < w; x += 8) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#fff" stroke-opacity=".1"/>`;
  for (let y = et * 3; y < h; y += et * 3) s += `<rect x="0" y="${y - 2}" width="${w}" height="3.5" fill="${o.bande}" opacity=".85"/>`;
  s += `<polygon points="0,0 ${w * 0.5},0 ${w * 0.1},${h} 0,${h}" fill="#fff" opacity=".13"/>
<rect x="${w * 0.78}" width="${w * 0.22}" height="${h}" fill="#0b2a3a" opacity=".16"/></g>
<path d="${f}" fill="none" stroke="#16313c" stroke-width="1"/>`;
  if (o.style !== "gradins") s += `<line x1="${w * 0.8}" y1="0" x2="${w * 0.8}" y2="-16" stroke="#556" stroke-width="1.4"/>`;
  svg(nom, w, h, s);
}

// Silhouettes lointaines de tours récentes (bande qui se répète : la dernière tour finit pile au bord)
svg(
  "skylineZaytouna",
  960,
  210,
  (() => {
    const r = mulberry32(2005);
    let s = "",
      x = 0;
    while (x < 960) {
      const w = Math.min(960 - x, 26 + r() * 40),
        h = 70 + r() * 120;
      s += `<rect x="${x}" y="${210 - h}" width="${w}" height="${h}" fill="${r() < 0.5 ? "#9db4c4" : "#b3c6d2"}"/>`;
      for (let y = 210 - h + 8; y < 210; y += 9) s += `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#fff" stroke-opacity=".28"/>`;
      if (r() < 0.3) s += `<line x1="${x + w / 2}" y1="${210 - h}" x2="${x + w / 2}" y2="${210 - h - 18}" stroke="#8a9fae" stroke-width="1.5"/>`;
      x += w + 2 + r() * 6;
    }
    return s;
  })(),
);

// Tours de verre du quartier récent (Zaytouna Bay)
tourVerre("tourVerre1", 70, 330, { c1: "#b7e0e4", c2: "#3f8aa0", bande: "#f4f7f7", style: "aiguille" });
tourVerre("tourVerre2", 96, 280, { c1: "#cfe6ee", c2: "#4f7f95", bande: "#f4f7f7", style: "courbe", etage: 9 });
tourVerre("tourVerre3", 84, 360, { c1: "#9fc9d6", c2: "#2f6179", bande: "#eef3f3", style: "plain" });
tourVerre("tourVerre4", 110, 300, { c1: "#7e8a8f", c2: "#4a5559", bande: "#d8cdb8", style: "gradins", etage: 12 });
tourVerre("tourVerre5", 76, 250, { c1: "#d6e9ec", c2: "#5e97a8", bande: "#ffffff", style: "aiguille", etage: 9 });

// Hôtel Phoenicia, toujours en chantier : étages d'origine délavés, échafaudages bâchés, ossature nue et grue
svg(
  "phoenicia",
  380,
  340,
  `
<defs>
<linearGradient id="mur" x1="0" x2="1"><stop offset="0" stop-color="#efe6d0"/><stop offset="1" stop-color="#cdc3a8"/></linearGradient>
<pattern id="gril" width="6" height="8" patternUnits="userSpaceOnUse"><path d="M0,8 L3,0 L6,8 M0,0 L3,8 L6,0" stroke="#fff" stroke-width=".7" fill="none" opacity=".85"/></pattern>
<pattern id="lat" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0,0 L10,10 M10,0 L0,10" stroke="#6b5200" stroke-width="1"/></pattern>
</defs>
<rect x="0" y="290" width="380" height="50" fill="#cfc6ae" stroke="#8d846d"/>
${Array.from({ length: 9 }, (_, i) => `<rect x="${14 + i * 40}" y="306" width="26" height="34" fill="#4d5559"/><rect x="${10 + i * 40}" y="298" width="5" height="42" fill="#e4dcc6"/>`).join("")}
<rect x="0" y="288" width="380" height="9" fill="#e4dcc6" stroke="#8d846d"/>
<text x="190" y="296" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" letter-spacing="3" fill="#8b2a2a">PHOENICIA</text>
<rect x="40" y="179" width="300" height="109" fill="url(#mur)" stroke="#a79c82"/>
${[0, 1, 2, 3, 4].map((i) => {
  const y = 179 + i * 22;
  return `<rect x="46" y="${y + 5}" width="288" height="9" fill="#56646b"/>${Array.from({ length: 21 }, (_, k) => `<line x1="${60 + k * 13.6}" y1="${y + 5}" x2="${60 + k * 13.6}" y2="${y + 14}" stroke="#cdc3a8" stroke-width="1.5"/>`).join("")}<rect x="40" y="${y + 14}" width="300" height="7" fill="url(#gril)"/><rect x="38" y="${y + 20}" width="304" height="3" fill="#bdb398"/>`;
}).join("")}
<g opacity=".16" fill="#3b2f1c"><rect x="80" y="179" width="6" height="90"/><rect x="190" y="200" width="9" height="80"/><rect x="290" y="179" width="5" height="100"/></g>
<rect x="40" y="110" width="300" height="69" fill="#bdb9ad" stroke="#8f8b80"/>
${[0, 1, 2].map((i) => `<rect x="38" y="${110 + i * 23 + 18}" width="304" height="5" fill="#a29e93"/>`).join("")}
${Array.from({ length: 7 }, (_, i) => `<rect x="${52 + i * 48}" y="110" width="6" height="69" fill="#a29e93"/>`).join("")}
${Array.from({ length: 16 }, (_, i) => `<line x1="${36 + i * 19.5}" y1="108" x2="${36 + i * 19.5}" y2="190" stroke="#3f4548" stroke-width="1.4"/>`).join("")}
${[0, 1, 2, 3].map((i) => `<rect x="36" y="${112 + i * 23}" width="308" height="3" fill="#7a6a45"/><line x1="36" y1="${112 + i * 23}" x2="344" y2="${135 + i * 23}" stroke="#3f4548" stroke-width=".7" opacity=".6"/>`).join("")}
<rect x="36" y="108" width="308" height="82" fill="#4f7f45" opacity=".5"/>
<path d="M150,108 l30,50 l-30,-8 Z" fill="#bdb9ad" opacity=".55"/>
${[0, 1].map((i) => `<rect x="38" y="${64 + i * 23 + 17}" width="304" height="6" fill="#aaa79e" stroke="#8c897f" stroke-width=".6"/>${Array.from({ length: 7 }, (_, k) => `<rect x="${52 + k * 48}" y="${64 + i * 23}" width="5" height="17" fill="#aaa79e"/>`).join("")}`).join("")}
<rect x="38" y="60" width="304" height="6" fill="#aaa79e" stroke="#8c897f" stroke-width=".6"/>
${Array.from({ length: 7 }, (_, k) => `<line x1="${54 + k * 48}" y1="60" x2="${55 + k * 48 + (k % 2) * 3}" y2="46" stroke="#7a4a32" stroke-width="1.3"/>`).join("")}
<rect x="352" y="14" width="10" height="276" fill="#f2b705"/><rect x="352" y="14" width="10" height="276" fill="url(#lat)"/>
<rect x="84" y="12" width="296" height="8" fill="#f2b705"/><rect x="84" y="12" width="296" height="8" fill="url(#lat)"/>
<polygon points="352,14 357,2 362,14" fill="#f2b705"/>
<line x1="357" y1="3" x2="100" y2="12" stroke="#555" stroke-width=".8"/><line x1="357" y1="3" x2="378" y2="14" stroke="#555" stroke-width=".8"/>
<rect x="364" y="14" width="14" height="12" fill="#6e7478"/><rect x="346" y="20" width="14" height="10" fill="#d99a00" stroke="#7a5a00"/>
<rect x="146" y="20" width="8" height="5" fill="#555"/><line x1="150" y1="25" x2="150" y2="70" stroke="#444" stroke-width="1"/>
<path d="M142,70 h16 l-3,12 h-10 Z" fill="#8a8f93" stroke="#444"/>
<line x1="110" y1="203" x2="110" y2="213" stroke="#fff" stroke-width="1.5"/><line x1="268" y1="203" x2="268" y2="213" stroke="#fff" stroke-width="1.5"/>
<rect x="104" y="208" width="170" height="30" fill="#f6f3ea" stroke="#999"/>
<text x="189" y="228" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#b3261e">GRÈVE · إضراب</text>`,
);

// Statue de bronze de Rafic Hariri, la main gauche dans la poche (hauteur 150 px, socle compris)
svg(
  "statueHariri",
  60,
  150,
  `
<defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#6f7b78"/><stop offset=".5" stop-color="#3f4745"/><stop offset="1" stop-color="#2a3030"/></linearGradient></defs>
<ellipse cx="30" cy="148" rx="26" ry="3" fill="#000" opacity=".2"/>
<path d="M21,128 h18 l1,-48 h-20 Z" fill="url(#br)"/>
<path d="M30,82 l-2,46 h-9 l2,-48 Z M30,82 l2,46 h9 l-1,-48 Z" fill="#303736"/>
<rect x="17" y="124" width="14" height="6" rx="2" fill="#222"/><rect x="31" y="124" width="14" height="6" rx="2" fill="#222"/>
<path d="M17,30 Q30,24 43,30 L46,50 L44,84 H16 L14,50 Z" fill="url(#br)" stroke="#232828"/>
<path d="M26,30 L30,56 L34,30 Z" fill="#8c9794"/><path d="M29.5,34 l1,22 l1,-22 Z" fill="#2a3030"/>
<path d="M17,32 Q8,44 10,70 L14,82 L19,80 L17,60 Z" fill="url(#br)" stroke="#232828"/>
<path d="M43,32 Q54,42 50,60 L42,74 L38,70 L45,56 Z" fill="url(#br)" stroke="#232828"/>
<path d="M37,70 L45,66 L46,76 L38,80 Z" fill="#242a29"/>
<ellipse cx="30" cy="17" rx="8.5" ry="10.5" fill="#556260" stroke="#232828"/>
<path d="M21.5,14 Q22,4 31,5 Q39,5 38.5,14 Q34,9 29,9 Q24,9 21.5,14 Z" fill="#262c2c"/>
<rect x="27" y="26" width="6" height="6" fill="#4a5553"/>
<path d="M12,66 q3,6 -2,12 q-3,-5 2,-12 Z" fill="#556260"/>
<rect x="6" y="130" width="48" height="18" fill="#cfc9bb" stroke="#8d887a"/><rect x="6" y="130" width="48" height="4" fill="#ece7da"/>`,
);

// Monument de pierre sombre sculptée (stèle ajourée) derrière la statue
svg(
  "monumentHariri",
  64,
  250,
  `
<defs><linearGradient id="p" x1="0" x2="1"><stop offset="0" stop-color="#4a4f50"/><stop offset="1" stop-color="#2b2f30"/></linearGradient></defs>
${Array.from({ length: 8 }, (_, i) => {
  const y = i * 31,
    w = 52 + ((i * 7) % 3) * 4,
    x = 32 - w / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="30" fill="url(#p)" stroke="#1d2021"/>
<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="18" fill="#14171a"/>
${Array.from({ length: 4 }, (_, k) => `<rect x="${x + 9 + k * ((w - 22) / 4)}" y="${y + 9}" width="${(w - 22) / 4 - 2}" height="12" fill="#6f777a" opacity=".55"/>`).join("")}
<path d="M${x + 6},${y + 15} H${x + w - 6}" stroke="#8a9295" stroke-width=".8" opacity=".6"/>`;
}).join("")}`,
);

// Gerbes de fleurs et bougies déposées au pied de la statue
svg(
  "fleurs",
  120,
  38,
  `
<ellipse cx="60" cy="32" rx="58" ry="7" fill="#2e6b2e"/>
${Array.from({ length: 22 }, (_, i) => {
  const x = 8 + i * 5,
    y = 22 - ((i * 5) % 9),
    c = ["#d32f2f", "#fff", "#f48fb1", "#ffd54f", "#fff", "#e53935"][i % 6];
  return `<circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.4" fill="#00000030"/>`;
}).join("")}
${[18, 52, 96].map((x) => `<rect x="${x}" y="22" width="5" height="9" fill="#f4efe2" stroke="#bbb" stroke-width=".5"/><ellipse cx="${x + 2.5}" cy="20" rx="2" ry="3.2" fill="#ffb300"/>`).join("")}`,
);

// Arbre en fleurs rouge-orangé de la promenade
svg(
  "arbreRouge",
  96,
  100,
  `
<rect x="45" y="60" width="6" height="40" fill="#6d4c41"/>
${Array.from({ length: 16 }, (_, i) => `<circle cx="${48 + Math.cos(i * 1.7) * (14 + (i % 4) * 7)}" cy="${34 + Math.sin(i * 2.3) * (10 + (i % 3) * 7)}" r="${10 + (i % 3) * 3}" fill="${["#d84315", "#ef6c00", "#e53935", "#f4511e"][i % 4]}" opacity=".95"/>`).join("")}
<circle cx="40" cy="30" r="7" fill="#43a047"/><circle cx="62" cy="40" r="6" fill="#43a047"/>`,
);

// Yacht blanc de la marina, nez à droite ; col = couleur du liseré
const yacht = (nom, w, h, col, ponts) =>
  svg(
    nom,
    w,
    h,
    `
<path d="M2,${h * 0.62} L${w - 4},${h * 0.56} Q${w - 2},${h * 0.7} ${w - 22},${h - 8} L12,${h - 8} Q4,${h * 0.8} 2,${h * 0.62} Z" fill="#fbfbf8" stroke="#aeb4b6"/>
<path d="M6,${h * 0.7} L${w - 8},${h * 0.65}" stroke="${col}" stroke-width="3"/>
<path d="M12,${h - 8} L${w - 22},${h - 8}" stroke="#1d3d57" stroke-width="3"/>
${Array.from({ length: ponts }, (_, p) => {
  const pw = w * (0.68 - p * 0.14),
    x = w * 0.12 + p * w * 0.05,
    y = h * 0.62 - 16 - p * 16;
  return `<path d="M${x},${y + 16} L${x + pw},${y + 16} L${x + pw - 8},${y} L${x + 6},${y} Z" fill="#fff" stroke="#aeb4b6"/>
<rect x="${x + 10}" y="${y + 4}" width="${pw - 30}" height="7" fill="#27414f"/>
${Array.from({ length: Math.floor((pw - 30) / 12) }, (_, k) => `<line x1="${x + 22 + k * 12}" y1="${y + 4}" x2="${x + 22 + k * 12}" y2="${y + 11}" stroke="#fff" stroke-width="1"/>`).join("")}`;
}).join("")}
<line x1="${w * 0.45}" y1="${h * 0.62 - 16 * ponts}" x2="${w * 0.45}" y2="6" stroke="#777" stroke-width="1.4"/><line x1="${w * 0.45 - 8}" y1="12" x2="${w * 0.45 + 8}" y2="12" stroke="#777"/>
<ellipse cx="${w * 0.5}" cy="${h - 5}" rx="${w * 0.45}" ry="3" fill="#fff" opacity=".35"/>`,
  );
yacht("yacht1", 190, 80, "#1d5fa3", 3);
yacht("yacht2", 150, 62, "#b3261e", 2);
yacht("yacht3", 120, 50, "#1d3d57", 2);

// Voilier amarré : mât, grand-voile et foc
svg(
  "voilier",
  90,
  120,
  `
<path d="M10,100 L82,96 Q78,112 66,114 L20,114 Q12,110 10,100 Z" fill="#fbfbf8" stroke="#aeb4b6"/>
<path d="M12,103 L80,99" stroke="#1d5fa3" stroke-width="2.5"/>
<line x1="44" y1="98" x2="44" y2="6" stroke="#8b9296" stroke-width="2"/>
<path d="M46,10 Q70,50 74,92 L46,92 Z" fill="#f7f1e2" stroke="#c9bfa3"/>
<path d="M42,22 Q22,56 14,92 L42,92 Z" fill="#fff" stroke="#c9bfa3"/>`,
);

// Pavillon vitré de restaurant sur le quai, toit plat et ponton de bois
svg(
  "restoBaie",
  230,
  110,
  `
<rect x="0" y="94" width="230" height="16" fill="#b78d5c"/>${Array.from({ length: 22 }, (_, i) => `<line x1="${i * 10.5}" y1="94" x2="${i * 10.5}" y2="110" stroke="#8e6a42"/>`).join("")}
<rect x="14" y="30" width="202" height="64" fill="#2a3c47" stroke="#16212a"/>
${Array.from({ length: 9 }, (_, i) => `<rect x="${18 + i * 22}" y="42" width="18" height="48" fill="#f2d79a" opacity=".5"/>`).join("")}
<path d="M0,24 L230,24 L222,34 L8,34 Z" fill="#f7f7f4" stroke="#9aa"/>
<rect x="60" y="12" width="110" height="14" fill="#fff" stroke="#9aa"/>
<text x="115" y="23" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" letter-spacing="2" fill="#1d5fa3">ZAYTOUNA BAY</text>
${[40, 190].map((x) => `<path d="M${x - 22},56 h44 l-22,-22 Z" fill="${x < 100 ? "#fff" : "#8ed1d1"}" stroke="#9aa"/>`).join("")}`,
);
