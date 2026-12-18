// Sprites du Downtown (2/3) : Beirut Music Hall (scène rouge, bar), port de Beyrouth (grues, conteneurs) et montagnes du Liban.

// Scène en plein air : rideau rouge, guirlande dorée, pont de projecteurs, enceintes ; le plancher est à y = 214
svg(
  "sceneMusicHall",
  680,
  250,
  `
<defs>
<linearGradient id="rid" x1="0" x2="1"><stop offset="0" stop-color="#8f0e18"/><stop offset=".2" stop-color="#c4202a"/><stop offset=".4" stop-color="#8f0e18"/><stop offset=".6" stop-color="#c4202a"/><stop offset=".8" stop-color="#8f0e18"/><stop offset="1" stop-color="#b81c26"/></linearGradient>
<linearGradient id="rid2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#400" stop-opacity=".35"/></linearGradient>
<linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f6b"/><stop offset="1" stop-color="#2b2e36"/></linearGradient>
<radialGradient id="lum"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>
</defs>
<polygon points="60,26 640,14 640,34 60,40" fill="url(#roof)" stroke="#16181d"/>
<rect x="60" y="40" width="580" height="174" fill="#171014"/>
<rect x="120" y="34" width="480" height="12" fill="#23252b" stroke="#0e0f12"/>
${Array.from({ length: 11 }, (_, i) => `<line x1="${120 + i * 48}" y1="34" x2="${144 + i * 48}" y2="46" stroke="#4a4d56"/>`).join("")}
${Array.from({ length: 9 }, (_, i) => `<circle cx="${150 + i * 50}" cy="49" r="4.5" fill="${["#ffd27a", "#ff6a5f", "#fff", "#ffb347", "#ff6a5f"][i % 5]}" stroke="#111"/>`).join("")}
<rect x="136" y="56" width="408" height="158" fill="url(#rid)"/>
${Array.from({ length: 34 }, (_, i) => `<line x1="${140 + i * 12}" y1="58" x2="${140 + i * 12 + (i % 2 ? 2 : -2)}" y2="214" stroke="#4d0509" stroke-width="1.6" opacity=".55"/>`).join("")}
<rect x="136" y="56" width="408" height="158" fill="url(#rid2)"/>
<path d="M118,214 V74 Q118,40 160,42 H520 Q562,40 562,74 V214" fill="none" stroke="#f2b640" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 11"/>
<path d="M118,214 V74 Q118,40 160,42 H520 Q562,40 562,74 V214" fill="none" stroke="#ffd98a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8" opacity=".9"/>
${Array.from({ length: 34 }, (_, i) => {
  const t = i / 33,
    x = 118 + (562 - 118) * t,
    y = 40 + Math.sin(t * Math.PI) * 6 + (t < 0.1 || t > 0.9 ? 30 * (t < 0.1 ? 0.1 - t : t - 0.9) * 10 : 0);
  return `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="9" ry="5" fill="#ffc42b" stroke="#c78a10" stroke-width=".8" transform="rotate(${(i * 37) % 60 - 30} ${x} ${y.toFixed(1)})"/>`;
}).join("")}
<rect x="70" y="92" width="40" height="122" fill="#0d0d0f" stroke="#2c2c31"/><rect x="570" y="92" width="40" height="122" fill="#0d0d0f" stroke="#2c2c31"/>
${[70, 570].map((x) => [108, 146, 184].map((y) => `<circle cx="${x + 20}" cy="${y}" r="13" fill="#17171a" stroke="#3a3a41"/><circle cx="${x + 20}" cy="${y}" r="5" fill="#2a2a30"/>`).join("")).join("")}
<rect x="40" y="214" width="600" height="36" fill="#1d1518"/>
<rect x="40" y="214" width="600" height="6" fill="#7b1219"/>
<rect x="40" y="220" width="600" height="3" fill="#ff3b3b" opacity=".85"/>
${Array.from({ length: 24 }, (_, i) => `<rect x="${52 + i * 25}" y="230" width="3" height="20" fill="#000" opacity=".35"/>`).join("")}
<rect x="0" y="214" width="42" height="36" fill="#1d1518"/><rect x="640" y="214" width="40" height="36" fill="#1d1518"/>
<ellipse cx="340" cy="214" rx="270" ry="10" fill="url(#lum)" opacity=".55"/>`,
);

// Bar lumineux : comptoir de verre rétro-éclairé, étagères de bouteilles
svg(
  "barLumineux",
  260,
  112,
  `
<defs><linearGradient id="amb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd48a"/><stop offset="1" stop-color="#e68a1c"/></linearGradient></defs>
<rect x="10" y="4" width="240" height="60" fill="#1a1210" stroke="#000"/>
${[16, 38].map((y) => `<rect x="14" y="${y}" width="232" height="3" fill="#7a5a3c"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${20 + i * 11.4}" y="${y - 13 + (i % 3)}" width="5" height="${13 - (i % 3)}" rx="1" fill="${["#2e7d32", "#c0392b", "#d9a441", "#7cc6d6", "#f4efe2", "#8e44ad"][(i * 5) % 6]}" opacity=".9"/>`).join("")}`).join("")}
<rect x="14" y="52" width="232" height="3" fill="#ffd48a" opacity=".7"/>
<rect x="0" y="62" width="260" height="8" fill="#f2cf8e" stroke="#9c7a3c"/>
<rect x="6" y="70" width="248" height="42" fill="url(#amb)" stroke="#6a3b10"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="${12 + i * 20.5}" y="74" width="16" height="34" fill="#fff2cf" opacity="${0.18 + (i % 3) * 0.08}"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<path d="M${22 + i * 30},62 l3,-10 h6 l3,10 z" fill="#fff" opacity=".8"/>`).join("")}`,
);

// Table haute de cocktail avec verres et bougie
svg(
  "tableHaute",
  44,
  72,
  `
<ellipse cx="22" cy="68" rx="14" ry="3" fill="#000" opacity=".25"/>
<ellipse cx="22" cy="67" rx="12" ry="3" fill="#3a3a40"/><rect x="20" y="22" width="4" height="45" fill="#6c7378"/>
<ellipse cx="22" cy="22" rx="20" ry="5" fill="#ece5d6" stroke="#9a947f"/>
<path d="M9,20 l2,-10 h5 l2,10 z" fill="#fff" opacity=".75" stroke="#9aa"/><path d="M28,20 l2,-9 h5 l2,9 z" fill="#f5b0a0" opacity=".85" stroke="#9aa"/>
<rect x="21" y="14" width="3" height="7" fill="#f4efe2"/><ellipse cx="22.5" cy="12" rx="2" ry="3.5" fill="#ffb02e"/>`,
);

// Montagnes du Liban : deux crêtes qui se raccordent pile d'un bord à l'autre (la bande se répète), villages éclairés
svg(
  "montagnes",
  960,
  170,
  (() => {
    const crete = (base, amp, ph) => {
      let d = `M0,170 L0,${base}`;
      for (let x = 0; x <= 960; x += 12) {
        const u = (x / 960) * 2 * Math.PI,
          y = base - amp * (0.55 * Math.sin(u + ph) + 0.28 * Math.sin(2 * u + ph * 2.3) + 0.14 * Math.sin(5 * u + ph * 0.7) + 0.07 * Math.sin(11 * u + ph));
        d += ` L${x},${y.toFixed(1)}`;
      }
      return d + " L960,170 Z";
    };
    const r = mulberry32(77);
    let s = `<defs><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9cc0"/><stop offset="1" stop-color="#b6bfd8"/></linearGradient>
<linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7ba6"/><stop offset="1" stop-color="#97a3c6"/></linearGradient></defs>
<path d="${crete(80, 60, 0.4)}" fill="url(#m1)"/><path d="${crete(118, 38, 2.1)}" fill="url(#m2)"/>`;
    for (let i = 0; i < 90; i++) s += `<rect x="${(r() * 940).toFixed(0)}" y="${(122 + r() * 40).toFixed(0)}" width="${(2 + r() * 3).toFixed(1)}" height="2" fill="${r() < 0.5 ? "#fff1c4" : "#f3e5ff"}" opacity=".6"/>`;
    return s;
  })(),
);

// Grue de quai du port : pattes bleues contreventées, portique et flèche rouges, cabine
svg(
  "grueQuai",
  250,
  214,
  `
<g stroke="#10306a" stroke-width="1.2">
${[30, 74, 154, 198].map((x) => `<rect x="${x}" y="78" width="9" height="136" fill="#1f56b3"/>`).join("")}
<path d="M30,214 L83,150 L30,150 L83,86 M74,214 L39,150 L74,150 L39,86" fill="none" stroke="#1a4a9c" stroke-width="2"/>
<path d="M154,214 L207,150 L154,150 L207,86 M198,214 L163,150 L198,150 L163,86" fill="none" stroke="#1a4a9c" stroke-width="2"/>
<rect x="22" y="70" width="196" height="14" fill="#2a66c9"/><rect x="22" y="148" width="196" height="6" fill="#2a66c9"/>
</g>
<rect x="60" y="44" width="150" height="26" fill="#d7301f" stroke="#7d1a10"/>
<rect x="98" y="22" width="56" height="24" fill="#c4281c" stroke="#7d1a10"/><rect x="104" y="27" width="20" height="12" fill="#8fc2e0" stroke="#7d1a10"/>
<path d="M0,40 L60,46 L60,58 L0,50 Z" fill="#d7301f" stroke="#7d1a10"/><path d="M0,42 l12,10 l12,-9 l12,10 l12,-9 l12,9" fill="none" stroke="#8c1d12" stroke-width="1.3"/>
<path d="M210,50 L246,52 L246,60 L210,62 Z" fill="#d7301f" stroke="#7d1a10"/>
<line x1="127" y1="22" x2="6" y2="40" stroke="#7d1a10" stroke-width="1.2"/><line x1="127" y1="22" x2="240" y2="50" stroke="#7d1a10" stroke-width="1.2"/>
<rect x="10" y="50" width="4" height="16" fill="#333"/>
<text x="120" y="81" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" letter-spacing="1.4" fill="#fff">PORT OF BEIRUT</text>
<rect x="14" y="205" width="222" height="9" fill="#9c1f14"/>`,
);

// Grue à flèche relevée (en arrière-plan)
svg(
  "grueLevee",
  250,
  214,
  `
<g stroke="#10306a" stroke-width="1.2">
${[60, 100, 160, 200].map((x) => `<rect x="${x}" y="100" width="8" height="114" fill="#1f56b3"/>`).join("")}
<path d="M60,214 L108,150 L60,150 L108,106 M160,214 L208,150 L160,150 L208,106" fill="none" stroke="#1a4a9c" stroke-width="2"/>
<rect x="52" y="92" width="164" height="13" fill="#2a66c9"/><rect x="52" y="148" width="164" height="5" fill="#2a66c9"/>
</g>
<rect x="84" y="66" width="120" height="26" fill="#d7301f" stroke="#7d1a10"/><rect x="118" y="46" width="44" height="22" fill="#c4281c" stroke="#7d1a10"/>
<polygon points="86,78 6,6 14,0 94,68" fill="#d7301f" stroke="#7d1a10"/><line x1="130" y1="46" x2="10" y2="4" stroke="#7d1a10" stroke-width="1.2"/>
<rect x="46" y="205" width="170" height="9" fill="#9c1f14"/>`,
);

// Piles de conteneurs colorés, entre deux portiques rouges
svg(
  "conteneurs",
  360,
  76,
  (() => {
    const r = mulberry32(2020),
      pal = ["#c0392b", "#1f56b3", "#2e8b57", "#e08a1e", "#7f8c8d", "#8e2f26", "#f4efe2", "#2c3e50"];
    let s = "";
    for (let col = 0; col < 12; col++) {
      const n = 1 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) s += `<rect x="${col * 30}" y="${76 - (k + 1) * 14}" width="29" height="13" fill="${pal[Math.floor(r() * pal.length)]}" stroke="#000" stroke-opacity=".35"/><line x1="${col * 30 + 7}" y1="${76 - (k + 1) * 14 + 1}" x2="${col * 30 + 7}" y2="${76 - k * 14 - 2}" stroke="#000" stroke-opacity=".18"/><line x1="${col * 30 + 14}" y1="${76 - (k + 1) * 14 + 1}" x2="${col * 30 + 14}" y2="${76 - k * 14 - 2}" stroke="#000" stroke-opacity=".18"/>`;
    }
    for (const x of [-2, 150, 340]) s += `<rect x="${x}" y="2" width="22" height="6" fill="#d7301f"/><rect x="${x}" y="8" width="3" height="68" fill="#1f56b3"/><rect x="${x + 19}" y="8" width="3" height="68" fill="#1f56b3"/>`;
    return s;
  })(),
);
