// Raouché et la mer : horizon, bateaux à moteur, nageurs, oiseaux, reflets.

const CORN_HORIZON = 236; // ligne d'horizon de la mer

// Nageurs : tête, bonnet de bain et bras de crawl au ras de l'eau
const NAGEURS = (() => {
  const r = mulberry32(2024),
    choix = (t) => t[Math.floor(r() * t.length)];
  return [260, 520, 820, 2150, 2450, 2750, 3100, 3400, 3750, 4050].map((dx) => ({
    dx,
    y: 380 + r() * 16,
    amp: 50 + r() * 80,
    vit: 9 + r() * 6,
    phase: r() * 2,
    bonnet: choix(["#e53935", "#fdd835", "#fafafa", "#1e88e5", "#fb8c00"]),
    peau: choix(["#f0c8a0", "#d9a577", "#b98059"]),
  }));
})();

// Bateaux à moteur autour de Raouché (et deux plus loin) : xr = position dans la zone, amp = aller-retour, v = vitesse
const BATEAUX = [
  { sprite: "vedette", xr: 700, y: 300, amp: 260, v: 42, phase: 0.3 },
  { sprite: "horsbord", xr: 520, y: 332, amp: 220, v: 62, phase: 1.1 },
  { sprite: "horsbord", xr: 1000, y: 272, amp: 300, v: 50, phase: 0.7 },
  { sprite: "vedette", xr: 1500, y: 262, amp: 300, v: 30, phase: 1.6 },
  { sprite: "horsbord", xr: 2500, y: 318, amp: 300, v: 55, phase: 0.2 },
  { sprite: "vedette", xr: 3300, y: 290, amp: 400, v: 36, phase: 1.4 },
];

function dessinerBateau(b, o) {
  const u = ((temps * b.v) / (2 * b.amp) + b.phase) % 2,
    x = o + placerPlan(0.6, b.xr, 480) - b.amp + 2 * b.amp * (u < 1 ? u : 2 - u),
    dir = u < 1 ? 1 : -1,
    a = ASSETS[b.sprite],
    ech = 0.3 + ((b.y - CORN_HORIZON) / (400 - CORN_HORIZON)) * 0.35,
    w = a.w * ech,
    tangage = Math.sin(temps * 2.2 + b.phase * 7) * 1.4,
    poupe = x - dir * w * 0.48;
  ctx.fillStyle = "rgba(255,255,255,0.5)"; // sillage
  ctx.beginPath();
  ctx.moveTo(poupe, b.y - 1);
  ctx.lineTo(poupe - dir * w * 2, b.y - 4);
  ctx.lineTo(poupe - dir * w * 2, b.y + 4);
  ctx.lineTo(poupe, b.y + 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.beginPath();
  ctx.ellipse(x, b.y + 1, w * 0.55, 2.4, 0, 0, 7);
  ctx.fill();
  sprite(b.sprite, x, b.y + tangage, ech, 0, a.w / 2, a.h * 0.9, dir < 0);
}

function dessinerNageur(n, o) {
  const u = ((temps * n.vit) / (2 * n.amp) + n.phase) % 2,
    x = o + n.dx - n.amp + 2 * n.amp * (u < 1 ? u : 2 - u),
    dir = u < 1 ? 1 : -1,
    a = temps * 5 + n.phase * 9;
  ctx.save();
  ctx.translate(x, n.y);
  ctx.scale(dir, 1);
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 3, 12 + Math.sin(temps * 3 + n.phase) * 1.5, 3, 0, 0, 7);
  ctx.stroke();
  ctx.fillStyle = n.peau;
  ctx.beginPath();
  ctx.ellipse(-4, 1.5, 9, 2.8, 0, Math.PI, 0); // dos émergé
  ctx.fill();
  ctx.beginPath();
  ctx.arc(6, -1.5, 4, 0, 7); // tête
  ctx.fill();
  ctx.fillStyle = n.bonnet;
  ctx.beginPath();
  ctx.arc(6, -2, 4.2, Math.PI, 2 * Math.PI);
  ctx.fill();
  if (Math.sin(a) > 0) {
    // bras de crawl hors de l'eau
    ctx.strokeStyle = n.peau;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(1 + 9 * Math.cos(a), -2 - 8 * Math.sin(a));
    ctx.stroke();
  }
  ctx.restore();
}

// Volée d'oiseaux en V au-dessus des rochers
function dessinerOiseaux(cx, cy) {
  ctx.strokeStyle = "#2b2b2b";
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 13; i++) {
    const x = cx + (i - 6) * 15 + Math.sin(temps * 0.4) * 60,
      y = cy + Math.abs(i - 6) * 6 + Math.sin(temps * 0.6 + i) * 4,
      f = Math.sin(temps * 7 + i * 1.3) * 4;
    ctx.beginPath();
    ctx.moveTo(x - 5, y - f);
    ctx.quadraticCurveTo(x - 2, y - 2, x, y);
    ctx.quadraticCurveTo(x + 2, y - 2, x + 5, y - f);
    ctx.stroke();
  }
}

// Reflets mobiles sur l'eau : de courts traits clairs qui scintillent
function etincelles(k, n, ymin, ymax, alpha) {
  for (let i = 0; i < n; i++) {
    const x = cam + ((((hachage(i) * LARGEUR * 1.3 - cam * k) % LARGEUR) + LARGEUR) % LARGEUR),
      y = ymin + hachage(i + 99) * (ymax - ymin),
      a = alpha * (0.5 + 0.5 * Math.sin(temps * 2.2 + i * 1.7));
    rect(x, y, 3 + (y - CORN_HORIZON) / 12, 1.4, `rgba(255,255,255,${a})`);
  }
}
