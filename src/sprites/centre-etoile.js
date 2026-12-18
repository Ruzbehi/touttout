// Sprites du centre-ville (1/2) : place de l'Étoile et son horloge Rolex, Parlement, église grecque-orthodoxe, ruines romaines.

// Arche en plein cintre de largeur aw et hauteur ah, dont la base est en y + ah
const arche = (x, y, aw, ah, fond, trait = "none") =>
  `<path d="M${x},${y + ah} V${y + aw / 2} A${aw / 2},${aw / 2} 0 0 1 ${x + aw},${y + aw / 2} V${y + ah} Z" fill="${fond}" stroke="${trait}"/>`;

// Tour de l'horloge Rolex : pierre ocre, couronnement crénelé, cadran (les aiguilles sont dessinées en direct, centre du cadran en (55, 88))
svg(
  "tourEtoile",
  110,
  340,
  `
<defs><linearGradient id="st" x1="0" x2="1"><stop offset="0" stop-color="#f0d38c"/><stop offset=".55" stop-color="#e0bc68"/><stop offset="1" stop-color="#be9a46"/></linearGradient>
<linearGradient id="vi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa3c6"/><stop offset="1" stop-color="#1e2d3d"/></linearGradient></defs>
<rect x="4" y="306" width="102" height="34" fill="url(#st)" stroke="#8c7340"/><rect x="10" y="296" width="90" height="12" fill="url(#st)" stroke="#8c7340"/>
<rect x="20" y="122" width="70" height="176" fill="url(#st)" stroke="#8c7340"/>
<rect x="20" y="122" width="10" height="176" fill="#fff" opacity=".12"/><rect x="80" y="122" width="10" height="176" fill="#000" opacity=".1"/>
${Array.from({ length: 14 }, (_, i) => `<line x1="20" y1="${134 + i * 12}" x2="90" y2="${134 + i * 12}" stroke="#8c7340" stroke-opacity=".22"/>`).join("")}
<rect x="38" y="136" width="34" height="148" fill="url(#vi)" stroke="#6b5430" stroke-width="3"/>
${[46.5, 55, 63.5].map((x) => `<line x1="${x}" y1="138" x2="${x}" y2="282" stroke="#c9a84c" stroke-width="2"/>`).join("")}
<line x1="40" y1="214" x2="70" y2="214" stroke="#c9a84c" stroke-width="1.6"/>
<path d="M46,330 V318 q9,-12 18,0 V330 Z" fill="#2a2018"/>
<rect x="10" y="118" width="90" height="8" fill="url(#st)" stroke="#8c7340"/>
<rect x="14" y="50" width="82" height="70" fill="url(#st)" stroke="#8c7340"/>
<circle cx="55" cy="88" r="29" fill="#d4b574" stroke="#7a6030" stroke-width="2"/><circle cx="55" cy="88" r="26" fill="#f6f3ea" stroke="#b99a52" stroke-width="1.5"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="${55 + 22 * Math.sin((i * Math.PI) / 6)}" y1="${88 - 22 * Math.cos((i * Math.PI) / 6)}" x2="${55 + 25 * Math.sin((i * Math.PI) / 6)}" y2="${88 - 25 * Math.cos((i * Math.PI) / 6)}" stroke="#222" stroke-width="${i % 3 ? 1 : 2}"/>`).join("")}
<path d="M49.5,71 l1,-5 l2.2,3 l2.3,-4 l2.3,4 l2.2,-3 l1,5 z" fill="#c9a227"/>
<text x="55" y="80" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.4" letter-spacing=".5" fill="#14532d">ROLEX</text>
<rect x="10" y="44" width="90" height="8" fill="url(#st)" stroke="#8c7340"/>
<rect x="14" y="14" width="82" height="32" fill="url(#st)" stroke="#8c7340"/>
<rect x="30" y="20" width="50" height="26" fill="#1c232b"/><rect x="53" y="20" width="4" height="26" fill="#5b6571"/>
<rect x="12" y="0" width="10" height="18" fill="url(#st)" stroke="#8c7340"/><rect x="88" y="0" width="10" height="18" fill="url(#st)" stroke="#8c7340"/>
<rect x="36" y="8" width="10" height="8" fill="url(#st)" stroke="#8c7340"/><rect x="64" y="8" width="10" height="8" fill="url(#st)" stroke="#8c7340"/>`,
);

// Immeuble de pierre ocre de la place : rez-de-chaussée à arcades, étages à fenêtres en arc et balcons de fer forgé
function immeubleEtoile(nom, w, etages, o) {
  const hRdc = 72,
    dy = o.toit ? 40 : 0,
    h = hRdc + etages * 54 + 16,
    baies = Math.max(3, Math.round((w - 16) / 40)),
    bw = (w - 16) / baies,
    n = Math.max(3, Math.round((w - 16) / 46)),
    aw = (w - 16) / n;
  let s = `<defs><linearGradient id="pi" x1="0" x2="1"><stop offset="0" stop-color="${o.pierre}"/><stop offset="1" stop-color="${o.pierre2}"/></linearGradient></defs>
${o.toit ? `<polygon points="-6,${dy + 8} 16,4 ${w - 16},4 ${w + 6},${dy + 8}" fill="#b5492c" stroke="#7a2e1a"/>${Array.from({ length: Math.round(w / 12) }, (_, i) => `<line x1="${i * 12 - 2}" y1="${dy + 8}" x2="${16 + (i * (w - 32)) / Math.round(w / 12)}" y2="4" stroke="#7a2e1a" stroke-opacity=".45"/>`).join("")}<rect x="${w * 0.5 - 7}" y="${-1}" width="14" height="10" fill="#9c8660" stroke="#6b5636"/>` : ""}
<g transform="translate(0,${dy})">
<rect x="0" y="12" width="${w}" height="${h - 12}" fill="url(#pi)"/>
${Array.from({ length: Math.floor(h / 9) }, (_, i) => `<line x1="0" y1="${14 + i * 9}" x2="${w}" y2="${14 + i * 9}" stroke="#000" stroke-opacity=".05"/>`).join("")}
<rect x="-3" y="4" width="${w + 6}" height="9" fill="${o.pierre}" stroke="#8a7550"/>
<rect x="0" y="12" width="6" height="${h - 12}" fill="#fff" opacity=".14"/><rect x="${w - 9}" y="12" width="9" height="${h - 12}" fill="#000" opacity=".1"/>`;
  for (let f = 0; f < etages; f++) {
    const y = 18 + f * 54;
    s += `<rect x="-2" y="${y + 48}" width="${w + 4}" height="6" fill="${o.pierre}" stroke="#8a7550" stroke-width=".8"/>`;
    for (let b = 0; b < baies; b++) {
      const x = 8 + b * bw;
      if (o.triple && b === Math.floor(baies / 2)) {
        s += `<rect x="${x - bw * 0.1}" y="${y + 6}" width="${bw * 1.2}" height="40" fill="${o.pierre2}" stroke="#8a7550"/>` + [0, 1, 2].map((k) => fenetreArquee(x + bw * 0.02 + k * bw * 0.34, y + 10, bw * 0.28, 34)).join("");
      } else s += fenetreArquee(x + bw * 0.2, y + 8, bw * 0.6, 36);
    }
    s += f % 2 === 0 ? fer(4, w - 4, y + 34) : `<rect x="4" y="${y + 40}" width="${w - 8}" height="4" fill="${o.pierre}" stroke="#8a7550" stroke-width=".7"/>`;
  }
  const y0 = h - hRdc;
  s += `<rect x="0" y="${y0}" width="${w}" height="${hRdc}" fill="${o.pierre2}"/>`;
  for (let i = 0; i < n; i++) {
    const x = 8 + i * aw + 4;
    s += arche(x, y0 + 10, aw - 8, hRdc - 10, "#2a2420", "#8a7550") + arche(x + 4, y0 + 18, aw - 16, hRdc - 18, i % 2 ? "#e9c98a" : "#c9d6dc") + `<rect x="${x + aw / 2 - 5}" y="${y0 + hRdc - 28}" width="2" height="28" fill="#2a2420" opacity=".5"/>`;
  }
  s += `<rect x="0" y="${y0 - 2}" width="${w}" height="5" fill="${o.pierre}" stroke="#8a7550" stroke-width=".8"/></g>`;
  svg(nom, w, h + dy, s);
}
immeubleEtoile("etoileA", 230, 4, { pierre: "#efd186", pierre2: "#d6b256" });
immeubleEtoile("etoileB", 190, 3, { pierre: "#e8c675", pierre2: "#cfa84c", toit: true });
immeubleEtoile("etoileC", 260, 5, { pierre: "#f2d890", pierre2: "#dbb95f" });
immeubleEtoile("etoileD", 220, 3, { pierre: "#ecca7a", pierre2: "#d2ab50", toit: true, triple: true });
immeubleEtoile("etoileE", 250, 4, { pierre: "#f0d284", pierre2: "#d8b458", triple: true });
immeubleEtoile("etoileF", 180, 4, { pierre: "#e6c373", pierre2: "#cba54a", toit: true });

// Le Parlement : façade de grès à deux pylônes, grande porte en arc, trois baies, drapeau au sommet
svg(
  "parlement",
  380,
  350,
  `
<defs><linearGradient id="pa" x1="0" x2="1"><stop offset="0" stop-color="#eed696"/><stop offset="1" stop-color="#d8ba76"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3446"/><stop offset="1" stop-color="#10151f"/></linearGradient></defs>
<line x1="190" y1="100" x2="190" y2="8" stroke="#6b6b6b" stroke-width="3"/>
<path d="M190,10 Q206,4 222,12 Q212,22 224,34 Q206,28 190,36 Z" fill="#fff"/><path d="M190,10 Q206,4 222,12 L218,18 Q204,12 190,18 Z M190,28 Q206,22 223,32 Q222,34 220,33 Q206,28 190,36 Z" fill="#d52b2b"/><path d="M200,26 l4,-8 l4,8 z" fill="#2e8b3e"/>
<rect x="44" y="104" width="292" height="230" fill="url(#pa)" stroke="#9a7f4c"/>
${Array.from({ length: 24 }, (_, i) => `<line x1="44" y1="${116 + i * 9}" x2="336" y2="${116 + i * 9}" stroke="#8a6f3c" stroke-opacity=".14"/>`).join("")}
<rect x="36" y="76" width="96" height="260" fill="url(#pa)" stroke="#9a7f4c"/><rect x="248" y="76" width="96" height="260" fill="url(#pa)" stroke="#9a7f4c"/>
<rect x="30" y="68" width="108" height="12" fill="#d9c08c" stroke="#9a7f4c"/><rect x="242" y="68" width="108" height="12" fill="#d9c08c" stroke="#9a7f4c"/>
<rect x="124" y="96" width="132" height="12" fill="#d9c08c" stroke="#9a7f4c"/>
<rect x="36" y="76" width="8" height="260" fill="#fff" opacity=".14"/><rect x="336" y="76" width="8" height="260" fill="#000" opacity=".1"/>
${[0, 1].map((k) => {
  const x = k ? 282 : 62;
  return `<path d="M${x - 4},152 V130 q22,-24 44,0 V152 Z" fill="#c8ac74" stroke="#9a7f4c"/><rect x="${x}" y="148" width="36" height="150" fill="url(#gr)" stroke="#9a7f4c" stroke-width="3"/>${Array.from({ length: 10 }, (_, i) => `<line x1="${x + 3}" y1="${158 + i * 14}" x2="${x + 33}" y2="${158 + i * 14}" stroke="#8aa0b8" stroke-opacity=".35"/>`).join("")}${[x + 12, x + 24].map((lx) => `<line x1="${lx}" y1="150" x2="${lx}" y2="296" stroke="#8aa0b8" stroke-opacity=".3"/>`).join("")}`;
}).join("")}
<rect x="138" y="116" width="104" height="9" fill="#c8ac74" opacity=".8"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${140 + i * 7.2}" y="110" width="3" height="5" fill="#9a7f4c"/>`).join("")}
<rect x="150" y="150" width="80" height="48" fill="#cfb27a" stroke="#9a7f4c"/>
${[158, 178, 198].map((x) => arche(x, 156, 24, 36, "#4e87b0", "#7a6030") + `<line x1="${x + 12}" y1="166" x2="${x + 12}" y2="192" stroke="#7a6030"/>`).join("")}
<rect x="146" y="192" width="88" height="8" fill="#c8ac74" stroke="#9a7f4c"/>
<circle cx="190" cy="132" r="10" fill="#c9a227" stroke="#7a6030"/><circle cx="190" cy="132" r="5" fill="#2a3446"/>
<path d="M140,334 V252 q0,-34 50,-34 q50,0 50,34 V334 Z" fill="#cfb27a" stroke="#9a7f4c" stroke-width="2"/>
<path d="M150,334 V254 q0,-26 40,-26 q40,0 40,26 V334 Z" fill="#11151c" stroke="#7a6030" stroke-width="2"/>
<line x1="190" y1="228" x2="190" y2="334" stroke="#7a6030" stroke-width="2"/>
${Array.from({ length: 4 }, (_, i) => `<circle cx="${i < 2 ? 178 : 202}" cy="${i % 2 ? 282 : 266}" r="2.6" fill="#c9a227"/>`).join("")}
<rect x="30" y="326" width="320" height="14" fill="#a99467" stroke="#7a6030"/>
<rect x="126" y="336" width="128" height="8" fill="#b8b2a4"/><rect x="116" y="342" width="148" height="8" fill="#a4a094"/>
<rect x="58" y="62" width="10" height="8" fill="#222"/><rect x="304" y="62" width="10" height="8" fill="#222"/>`,
);

// Lampadaire à deux bras courbes (devant le Parlement)
svg(
  "lampeCourbe",
  90,
  210,
  `
<rect x="38" y="190" width="14" height="20" fill="#26292d"/><rect x="34" y="176" width="22" height="16" fill="#33383d"/>
<rect x="42" y="40" width="6" height="140" fill="#26292d"/>
<path d="M45,44 Q44,10 10,12 M45,44 Q46,10 80,12" fill="none" stroke="#26292d" stroke-width="4"/>
<ellipse cx="9" cy="20" rx="8" ry="6" fill="#fff6d0" stroke="#26292d" stroke-width="2"/><ellipse cx="81" cy="20" rx="8" ry="6" fill="#fff6d0" stroke="#26292d" stroke-width="2"/>`,
);

// Banian de la place : large couronne dense posée sur un tronc tourmenté
svg(
  "banian",
  300,
  250,
  `
<path d="M130,250 Q138,190 120,150 M150,250 Q150,180 150,140 M172,250 Q166,190 186,150" stroke="#5a4636" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M60,110 Q70,96 110,100" stroke="#5a4636" stroke-width="8" fill="none"/>
${[[150, 70, 130, 58, "#2c6b34"], [74, 108, 66, 46, "#275f2e"], [228, 108, 68, 46, "#275f2e"], [110, 62, 70, 44, "#347a3c"], [196, 66, 72, 44, "#2f7137"], [150, 118, 110, 40, "#235a2b"], [150, 44, 70, 32, "#3a8444"]].map(([x, y, rx, ry, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`).join("")}
${Array.from({ length: 34 }, (_, i) => `<circle cx="${40 + ((i * 53) % 220)}" cy="${30 + ((i * 37) % 100)}" r="${5 + (i % 4)}" fill="${i % 2 ? "#4d9a55" : "#1f5226"}" opacity=".55"/>`).join("")}`,
);

// Arbre de Judée en fleurs
svg(
  "arbreRose",
  130,
  150,
  `
<path d="M62,150 Q64,110 58,86 M62,112 Q40,96 30,78 M64,104 Q86,90 98,70" stroke="#5a4636" stroke-width="6" fill="none" stroke-linecap="round"/>
<ellipse cx="65" cy="48" rx="52" ry="36" fill="#c8609a"/>
${Array.from({ length: 90 }, (_, i) => `<circle cx="${16 + ((i * 41) % 98)}" cy="${10 + ((i * 29) % 70)}" r="${6 + (i % 5)}" fill="${["#d56aa0", "#e58bb8", "#c4508c", "#f0a8cb"][i % 4]}" opacity=".9"/>`).join("")}`,
);

// Barrière métallique de maintien de la foule
svg(
  "barriere",
  96,
  38,
  `
<rect x="2" y="4" width="92" height="3" fill="#aab0b6"/><rect x="2" y="26" width="92" height="3" fill="#aab0b6"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="${4 + i * 8}" y="4" width="2" height="25" fill="#c4c9ce"/>`).join("")}
<rect x="0" y="2" width="4" height="34" fill="#8e959b"/><rect x="92" y="2" width="4" height="34" fill="#8e959b"/><rect x="-2" y="34" width="12" height="4" fill="#6f757a"/><rect x="86" y="34" width="12" height="4" fill="#6f757a"/>`,
);

// Église grecque-orthodoxe Saint-Georges : nef de grès sous une toiture de zinc, arcades basses, clocher à coupole
svg(
  "egliseOrthodoxe",
  580,
  290,
  `
<defs><linearGradient id="gs" x1="0" x2="1"><stop offset="0" stop-color="#e2c37e"/><stop offset="1" stop-color="#c8a766"/></linearGradient>
<linearGradient id="zn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4dcd8"/><stop offset="1" stop-color="#9fb0ad"/></linearGradient>
<radialGradient id="cp" cx=".35" cy=".3"><stop offset="0" stop-color="#e4eaee"/><stop offset="1" stop-color="#7d8a94"/></radialGradient></defs>
<path d="M0,128 Q0,86 40,86 H350 Q400,86 410,128 Z" fill="url(#zn)" stroke="#7d8a86"/>
${Array.from({ length: 22 }, (_, i) => `<line x1="${i * 19}" y1="88" x2="${i * 19}" y2="126" stroke="#7d8a86" stroke-opacity=".35"/>`).join("")}
<path d="M200,128 L210,82 Q260,66 310,82 L320,128 Z" fill="url(#gs)" stroke="#8c7340"/><path d="M196,84 Q260,58 322,84" fill="none" stroke="#9fb0ad" stroke-width="7"/>
${[226, 252, 278].map((x) => arche(x, 92, 20, 32, "#33414d", "#6b5430")).join("")}
<rect x="0" y="126" width="440" height="116" fill="url(#gs)" stroke="#8c7340"/>
${Array.from({ length: 13 }, (_, i) => `<line x1="0" y1="${134 + i * 9}" x2="440" y2="${134 + i * 9}" stroke="#8c7340" stroke-opacity=".16"/>`).join("")}
<rect x="0" y="122" width="444" height="8" fill="#dcc596" stroke="#8c7340"/>
${[40, 118, 196, 274, 352].map((x) => arche(x, 142, 26, 44, "#2c333b", "#6b5430") + `<rect x="${x + 11}" y="150" width="3" height="36" fill="#6b5430" opacity=".6"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<g>${arche(8 + i * 55, 198, 40, 46, "#8a6a3a", "#6b5430")}${arche(14 + i * 55, 206, 28, 38, "#2a2420")}</g>`).join("")}
<rect x="440" y="88" width="84" height="156" fill="url(#gs)" stroke="#8c7340"/><rect x="436" y="84" width="92" height="9" fill="#dcc596" stroke="#8c7340"/>
<rect x="446" y="38" width="72" height="50" fill="url(#gs)" stroke="#8c7340"/>
${[452, 475, 498].map((x) => arche(x, 46, 15, 30, "#2a2420", "#6b5430")).join("")}
<rect x="442" y="32" width="80" height="8" fill="#dcc596" stroke="#8c7340"/>
<path d="M452,32 Q482,-6 512,32 Z" fill="url(#cp)" stroke="#6b7782"/><rect x="480" y="-12" width="3" height="18" fill="#6b5430"/><rect x="475" y="-8" width="13" height="3" fill="#6b5430"/>
${arche(468, 108, 28, 46, "#2c333b", "#6b5430")}${arche(468, 176, 22, 36, "#2c333b", "#6b5430")}<circle cx="482" cy="226" r="0" fill="none"/>
<rect x="0" y="244" width="580" height="46" fill="#dccfae" stroke="#a89a78"/><rect x="0" y="244" width="580" height="5" fill="#efe6cf"/>
${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${30 + i * 64}" cy="246" rx="36" ry="12" fill="${i % 2 ? "#3a7a3c" : "#2f6b34"}"/>`).join("")}`,
);

// Colonnes romaines : fûts de calcaire gris, deux chapiteaux corinthiens sous un morceau d'architrave, tambours renversés
svg(
  "colonnesRomaines",
  250,
  330,
  (() => {
    const base = 306,
      fut = (x, w, haut, chap) => {
        let s = `<rect x="${x}" y="${haut}" width="${w}" height="${base - haut}" fill="url(#co)" stroke="#5f5a50"/>`;
        for (let y = base - 44; y > haut + 18; y -= 44) s += `<path d="M${x},${y} q${w / 2},5 ${w},0" fill="none" stroke="#4f4a40" stroke-opacity=".7"/>`;
        for (let i = 0; i < 7; i++) s += `<ellipse cx="${x + 6 + ((i * 13) % (w - 10))}" cy="${haut + 30 + i * ((base - haut) / 8)}" rx="2.2" ry="1.6" fill="#4a463e" opacity=".55"/>`;
        s += `<rect x="${x - 6}" y="${base - 12}" width="${w + 12}" height="12" fill="#c4bfb2" stroke="#5f5a50"/><rect x="${x - 3}" y="${base - 18}" width="${w + 6}" height="7" rx="3" fill="#b8b3a6" stroke="#5f5a50"/>`;
        if (chap) {
          s += `<rect x="${x - 2}" y="${haut}" width="${w + 4}" height="5" fill="#a39e92" stroke="#5f5a50"/><polygon points="${x - 2},${haut} ${x - 9},${haut - 22} ${x + w + 9},${haut - 22} ${x + w + 2},${haut}" fill="#b9b4a8" stroke="#5f5a50"/>`;
          for (let i = 0; i < 4; i++) s += `<path d="M${x - 1 + i * (w / 4)},${haut - 2} q${w / 8},-18 ${w / 4 - 2},0" fill="none" stroke="#5f5a50"/>`;
          s += `<rect x="${x - 12}" y="${haut - 30}" width="${w + 24}" height="9" fill="#c4bfb2" stroke="#5f5a50"/>`;
        } else s += `<polygon points="${x - 1},${haut} ${x + w * 0.2},${haut - 8} ${x + w * 0.45},${haut + 3} ${x + w * 0.7},${haut - 10} ${x + w + 1},${haut}" fill="#a39e92" stroke="#5f5a50"/>`;
        return s;
      };
    return `<defs><linearGradient id="co" x1="0" x2="1"><stop offset="0" stop-color="#b8b3a7"/><stop offset=".5" stop-color="#9a958a"/><stop offset="1" stop-color="#6f6a60"/></linearGradient></defs>
${fut(30, 34, 120, false)}${fut(86, 34, 70, true)}${fut(142, 36, 74, true)}${fut(204, 34, 190, false)}
<polygon points="84,40 96,20 150,16 176,22 196,18 196,40 186,46 140,42 96,44" fill="#c4bfb2" stroke="#5f5a50"/><path d="M96,44 L98,40 L150,42 L186,46" stroke="#5f5a50" fill="none"/>
<ellipse cx="82" cy="318" rx="50" ry="11" fill="#a39e92" stroke="#5f5a50"/><rect x="34" y="298" width="96" height="22" rx="4" fill="url(#co)" stroke="#5f5a50" transform="rotate(-3 82 308)"/>
<path d="M44,300 v20 M62,298 v20 M82,298 v20 M102,297 v20 M120,297 v20" stroke="#4f4a40" stroke-opacity=".5"/>
<polygon points="0,330 10,308 50,300 80,312 130,304 180,314 230,306 250,330" fill="#cdbf9d" stroke="#8c7d58"/>
${Array.from({ length: 10 }, (_, i) => `<rect x="${6 + i * 24}" y="${314 + (i % 3) * 4}" width="${14 + (i % 4) * 5}" height="12" fill="#e3d8bd" stroke="#8c7d58"/>`).join("")}`;
  })(),
);

// Vestiges thermaux : mur d'arcades de grès envahi de verdure, et rangées de pilettes de briques (hypocauste) sur le sol
svg(
  "ruinesRomaines",
  680,
  160,
  `
<defs><linearGradient id="rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2b988"/><stop offset="1" stop-color="#b69a68"/></linearGradient></defs>
<polygon points="0,110 0,50 40,44 70,30 130,36 190,22 260,34 330,26 400,36 470,20 540,30 610,24 680,40 680,110" fill="url(#rs)" stroke="#8c7340"/>
${Array.from({ length: 6 }, (_, i) => arche(26 + i * 108, 52, 52, 58, "#2c2a22", "#6b5430") + `<ellipse cx="${52 + i * 108}" cy="108" rx="30" ry="12" fill="${i % 2 ? "#3f7d3a" : "#2f6b2f"}"/><ellipse cx="${46 + i * 108}" cy="100" rx="14" ry="8" fill="#5a9a4a"/>`).join("")}
${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 23) % 660}" y="${36 + ((i * 17) % 60)}" width="${16 + (i % 3) * 6}" height="7" fill="#9f8452" opacity=".35"/>`).join("")}
<rect x="0" y="108" width="680" height="52" fill="#9c8a62"/><rect x="0" y="108" width="680" height="4" fill="#d8c79c"/>
${[[116, 12, 8, 16, "#a45a38"], [126, 16, 10, 18, "#b5683e"], [138, 21, 12, 22, "#c87a4c"]].map(([y, h, w, pas, c]) => Array.from({ length: Math.floor(660 / pas) }, (_, i) => `<g transform="translate(${10 + i * pas + (y % 3) * 4},${y})"><rect width="${w}" height="${h}" fill="${c}" stroke="#6e3820" stroke-width=".8"/><rect y="${h * 0.35}" width="${w}" height="1" fill="#6e3820" opacity=".5"/><rect y="${h * 0.7}" width="${w}" height="1" fill="#6e3820" opacity=".5"/><rect x="-2" y="-2" width="${w + 4}" height="3" fill="#e6c9a0" stroke="#8c7d58" stroke-width=".6"/></g>`).join("")).join("")}
${[60, 250, 420, 600].map((x) => `<rect x="${x}" y="116" width="${52 + (x % 5) * 8}" height="8" fill="#e0d3ae" stroke="#8c7d58" transform="rotate(${(x % 7) - 3} ${x} 120)"/>`).join("")}
<polygon points="0,160 14,146 56,142 100,150 160,144 230,152 300,146 380,152 460,144 540,150 620,142 680,148 680,160" fill="#c8b88a" stroke="#8c7d58"/>`,
);

// Bâtiment de pierre à toit de tuiles rouges (arrière-plan des ruines) et son clocher à flèche rouge
svg(
  "seminaire",
  430,
  200,
  `
<defs><linearGradient id="os" x1="0" x2="1"><stop offset="0" stop-color="#dfc283"/><stop offset="1" stop-color="#c8a766"/></linearGradient></defs>
<polygon points="0,64 40,12 390,12 430,64" fill="#a8452c" stroke="#6e2a18"/>
${Array.from({ length: 14 }, (_, i) => `<line x1="${34 + i * 25}" y1="14" x2="${14 + i * 29}" y2="62" stroke="#6e2a18" stroke-opacity=".4"/>`).join("")}
<rect x="0" y="62" width="430" height="138" fill="url(#os)" stroke="#8c7340"/>
<rect x="-2" y="60" width="434" height="7" fill="#ead6a2" stroke="#8c7340"/>
${[0, 1, 2].map((f) => Array.from({ length: 11 }, (_, i) => `<rect x="${14 + i * 38}" y="${76 + f * 40}" width="18" height="28" fill="#2f3e48" stroke="#8c7340" stroke-width="2"/>`).join("")).join("")}
<rect x="0" y="190" width="430" height="10" fill="#b8975a"/>`,
);
svg(
  "clocherRouge",
  56,
  190,
  `
<polygon points="6,60 28,0 50,60" fill="#c0482c" stroke="#7a2a16"/><rect x="26" y="-8" width="4" height="12" fill="#7a2a16"/>
<rect x="8" y="58" width="40" height="132" fill="#dcc07a" stroke="#8c7340"/><rect x="4" y="56" width="48" height="6" fill="#ead6a2" stroke="#8c7340"/>
${arche(18, 66, 20, 38, "#2c333b", "#6b5430")}<rect x="16" y="130" width="24" height="26" fill="#f2efe2" stroke="#8c7340"/>`,
);
