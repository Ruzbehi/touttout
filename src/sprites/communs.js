// Sprites partagés entre plusieurs quartiers : nuage, palmier, jardinière, touffe d'herbe.

// Nuage
svg(
  "nuage",
  220,
  80,
  `
<g fill="#fff" opacity=".8"><ellipse cx="70" cy="50" rx="55" ry="22"/><ellipse cx="120" cy="38" rx="50" ry="26"/>
<ellipse cx="165" cy="52" rx="45" ry="20"/><ellipse cx="110" cy="58" rx="70" ry="16"/></g>`,
);

// Palmier
svg(
  "palmier",
  140,
  220,
  `
<path d="M66,220 Q74,150 70,72 L77,72 Q81,150 77,220 Z" fill="#8d6e63" stroke="#5d4037"/>
${[190, 170, 150, 130, 110, 90, 70].map((y) => `<line x1="68" y1="${y}" x2="77" y2="${y}" stroke="#5d4037"/>`).join("")}
${[-170, -135, -100, -65, -30, 5, 40, 140, 175].map((a, k) => `<path transform="translate(72,72) rotate(${a})" d="M0,0 Q30,-26 64,-4 Q32,-12 0,0Z" fill="${k % 2 ? "#2e7d32" : "#43a047"}" stroke="#1b5e20"/>`).join("")}
<circle cx="68" cy="78" r="4" fill="#6d4c41"/><circle cx="77" cy="79" r="4" fill="#6d4c41"/>`,
);

// Jardinière en béton avec buisson
svg(
  "jardiniere",
  150,
  60,
  `
<ellipse cx="32" cy="28" rx="32" ry="24" fill="#388e3c" stroke="#1b5e20" stroke-width="2"/>
<ellipse cx="78" cy="22" rx="34" ry="22" fill="#43a047" stroke="#1b5e20" stroke-width="2"/>
<ellipse cx="120" cy="28" rx="28" ry="22" fill="#2e7d32" stroke="#1b5e20" stroke-width="2"/>
<rect x="0" y="36" width="150" height="24" fill="#d8d4c8" stroke="#8d8778" stroke-width="2"/>
<rect x="0" y="36" width="150" height="4" fill="#efece2"/>`,
);

// Touffe d'herbe avec fleurs de trèfle
svg(
  "touffe",
  120,
  36,
  `
${Array.from({ length: 14 }, (_, k) => `<path d="M${6 + k * 8},36 Q${8 + k * 8},${14 + ((k * 7) % 12)} ${12 + k * 8 - (k % 3) * 4},${4 + ((k * 5) % 10)} Q${12 + k * 8},22 ${14 + k * 8},36 Z" fill="${k % 2 ? "#558b2f" : "#7cb342"}"/>`).join("")}
<circle cx="22" cy="14" r="4" fill="#fff"/><circle cx="64" cy="10" r="4" fill="#f8bbd0"/>
<circle cx="98" cy="16" r="4" fill="#fff"/><circle cx="44" cy="20" r="3" fill="#f8bbd0"/>`,
);
