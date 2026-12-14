// Luna Park : grande roue, chaises volantes et enfants qui se lancent un ballon.

// Grande roue du Luna Park : jante, rayons bleus et rouges, nacelles qui restent à l'horizontale
function dessinerGrandeRoue(cx, cy, r, sol, ang) {
  const N = 20,
    couleurs = ["#e53935", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00"];
  ctx.lineCap = "round";
  ctx.strokeStyle = "#2a5fa8";
  ctx.lineWidth = 6;
  for (const k of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + k * r * 0.5, sol);
    ctx.stroke();
  }
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.5, sol);
  ctx.lineTo(cx + r * 0.5, sol);
  ctx.stroke();
  for (let i = 0; i < N; i++) {
    const a = ang + (i * 2 * Math.PI) / N,
      b = ang + ((i + 0.5) * 2 * Math.PI) / N;
    ctx.strokeStyle = i % 2 ? "#d9453a" : "#2f6fc0";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    ctx.stroke();
    ctx.strokeStyle = "#2f6fc0";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); // croisillons entre la couronne intérieure et la jante
    ctx.moveTo(cx + r * 0.62 * Math.cos(a), cy + r * 0.62 * Math.sin(a));
    ctx.lineTo(cx + r * Math.cos(b), cy + r * Math.sin(b));
    ctx.lineTo(
      cx + r * 0.62 * Math.cos(a + (2 * Math.PI) / N),
      cy + r * 0.62 * Math.sin(a + (2 * Math.PI) / N),
    );
    ctx.stroke();
  }
  ctx.strokeStyle = "#2f6fc0";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, 7);
  ctx.stroke();
  ctx.strokeStyle = "#d9453a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.62, 0, 7);
  ctx.stroke();
  ctx.fillStyle = "#f2c230";
  ctx.strokeStyle = "#d9453a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, 7);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < N; i++) {
    const a = ang + (i * 2 * Math.PI) / N,
      px = cx + r * Math.cos(a),
      py = cy + r * Math.sin(a);
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + 8);
    ctx.stroke();
    ctx.fillStyle = couleurs[i % 6];
    ctx.fillRect(px - 6, py + 8, 12, 12);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(px - 4, py + 10, 8, 4);
    ctx.fillStyle = "#333";
    ctx.beginPath();
    ctx.arc(px, py + 8, 6, Math.PI, 2 * Math.PI);
    ctx.fill();
  }
}

// Chaises volantes : mât, toit rayé, chaises suspendues qui s'écartent en tournant
function dessinerChaises(cx, sol, h, ang) {
  const N = 8,
    couleurs = ["#e53935", "#fdd835", "#43a047", "#1e88e5"],
    haut = sol - h,
    chaises = Array.from({ length: N }, (_, i) => ang + (i * 2 * Math.PI) / N).sort(
      (a, b) => Math.sin(a) - Math.sin(b),
    );
  rect(cx - 5, haut, 10, h, "#c9c2b0");
  rect(cx - 18, sol - 10, 36, 10, "#8d8778");
  chaises.forEach((a, i) => {
    const ax = cx + 50 * Math.cos(a),
      ay = haut + 8 + 6 * Math.sin(a),
      sx = cx + 80 * Math.cos(a),
      sy = haut + 58 + 10 * Math.sin(a);
    ctx.strokeStyle = "#777";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(sx, sy);
    ctx.stroke();
    ctx.fillStyle = couleurs[i % 4];
    ctx.fillRect(sx - 5, sy, 10, 7);
    ctx.fillRect(sx - 5, sy - 7, 10, 3);
  });
  ctx.fillStyle = "#1f6fb2";
  ctx.beginPath();
  ctx.ellipse(cx, haut + 8, 54, 9, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#d9453a";
  ctx.beginPath();
  ctx.moveTo(cx - 54, haut + 6);
  ctx.lineTo(cx, haut - 34);
  ctx.lineTo(cx + 54, haut + 6);
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.moveTo(cx, haut - 34);
    ctx.lineTo(cx - 54 + i * 27, haut + 6);
    ctx.lineTo(cx - 54 + i * 27 + 13, haut + 6);
    ctx.fill();
  }
  ctx.fillStyle = "#fdd835";
  ctx.beginPath();
  ctx.arc(cx, haut - 36, 4, 0, 7);
  ctx.fill();
}

// Deux enfants (x1, x2 = distance depuis le début de la zone) qui se lancent un ballon
const BALLES_ENFANTS = [
  { x1: 1380, x2: 1470 },
  { x1: 1810, x2: 1900 },
];

function dessinerBalle(b, o) {
  const u = (temps * 0.7 + b.x1 * 0.01) % 2,
    h = u < 1 ? u : 2 - u,
    arc = Math.sin(Math.PI * (u % 1)),
    x = o + b.x1 + 8 + (b.x2 - b.x1 - 16) * h,
    y = SOL_Y - 52 - 34 * arc;
  ctx.fillStyle = "#e53935";
  ctx.beginPath();
  ctx.arc(x, y, 4.5, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, 4.5, 0.4, 2.4);
  ctx.stroke();
}
