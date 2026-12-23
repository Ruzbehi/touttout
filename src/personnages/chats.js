// Petits chats de Beyrouth (campus de l'AUB, Gemmayzé, chez Téta) : assis, endormis ou en promenade.

// robe : [pelage, rayures ou taches, poitrail et pattes]
const ROBES_CHAT = {
  roux: ["#e08a32", "#b5621a", "#f6d9b0"],
  noir: ["#232226", null, "#232226"],
  smoking: ["#232226", null, "#f4f2ec"],
  gris: ["#8d8f94", "#55585e", "#d8d8d4"],
  blanc: ["#f4f1ea", null, "#ffffff"],
  tricolore: ["#f4f1ea", "#e08a32", "#ffffff"],
  tigre: ["#a88458", "#5e4428", "#e8d8bc"],
};

// (x, y) = point d'appui au sol ; pose = "assis" | "dort" | "marche" ; dir = 1 regarde à droite ; amp = demi-trajet du promeneur
function dessinerChat(x, y, { robe = "roux", pose = "assis", dir = 1, amp = 60, ech = 1, phase = 0 } = {}) {
  const [pelage, marques, clair] = ROBES_CHAT[robe],
    t = temps + phase * 3.7;
  let pas = 0;
  if (pose === "marche") {
    const u = (t * (16 / (2 * amp)) + phase) % 2;
    x += -amp + 2 * amp * (u < 1 ? u : 2 - u);
    dir = u < 1 ? 1 : -1;
    pas = Math.sin(t * 7);
  }
  if (x + 60 < cam || x - 60 > cam + LARGEUR * 1.5) return;
  const ovale = (c, cx, cy, rx, ry) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, 7);
      ctx.fill();
    },
    trait = (c, l, x1, y1, cx, cy, x2, y2) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();
    };
  // tête de face, avec oreilles, yeux (clignements) et museau
  const tete = (cx, cy, endormi) => {
    ctx.fillStyle = pelage;
    [-1, 1].forEach((k) => {
      ctx.beginPath();
      ctx.moveTo(cx + k * 5.6, cy - 1);
      ctx.lineTo(cx + k * 4.8, cy - 9);
      ctx.lineTo(cx + k * 0.8, cy - 4.6);
      ctx.fill();
    });
    ovale(pelage, cx, cy, 5.8, 5.2);
    ovale("#e8969a", cx - 3.7, cy - 5.6, 0.8, 1.3);
    ovale("#e8969a", cx + 3.7, cy - 5.6, 0.8, 1.3);
    if (marques) rect(cx - 0.6, cy - 5, 1.2, 3, marques);
    ovale(clair, cx, cy + 2.2, 3, 2.1);
    [-2.3, 2.3].forEach((dx) => {
      if (endormi || (t * 0.7) % 4 < 0.15) rect(cx + dx - 1.4, cy - 0.6, 2.8, 0.8, robe === "noir" || robe === "smoking" ? "#8a8a90" : "#3a2a20");
      else {
        ovale("#c8d848", cx + dx, cy - 0.6, 1.5, 1.6);
        rect(cx + dx - 0.35, cy - 2, 0.7, 2.8, "#111");
      }
    });
    rect(cx - 0.8, cy + 1.2, 1.6, 1, "#d8707a");
  };

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(ech * dir, ech);
  ctx.lineCap = "round";
  ovale("rgba(0,0,0,0.2)", 0, 0, 11, 2.2);
  if (pose === "assis") {
    trait(pelage, 3.2, -5, -2, -16, -1, -13 + Math.sin(t * 1.6) * 2.5, -11 - Math.sin(t * 1.6) * 2);
    ovale(pelage, -2, -6.5, 7, 6.8); // arrière-train
    ovale(pelage, 1.5, -10, 5, 8);
    ovale(clair, 3, -9.5, 2.8, 5.5);
    if (marques) {
      trait(marques, 1.8, -7, -9, -4, -13, -1, -10);
      trait(marques, 1.8, -8, -5, -5, -8, -2, -5);
    }
    [1.4, 5].forEach((px) => {
      rect(px - 1, -7, 2.2, 6, pelage);
      ovale(clair, px + 0.4, -1, 1.9, 1.3);
    });
    tete(3.5, -19);
  } else if (pose === "dort") {
    const souffle = 1 + Math.sin(t * 2) * 0.05;
    ovale(pelage, -1, -5.5 * souffle, 11, 6 * souffle);
    if (marques) [-7, -2, 3].forEach((px) => trait(marques, 1.8, px, -10, px + 2.5, -8, px + 1, -5));
    trait(pelage, 3.4, -10, -3, -6, 1.5, 6, -1);
    tete(7, -6, true);
    const u = (t * 0.35) % 1;
    ctx.fillStyle = `rgba(70,70,90,${(0.8 * (1 - u)).toFixed(2)})`;
    ctx.font = `bold ${5 + u * 4}px sans-serif`;
    ctx.scale(dir, 1); // le « z » n'est jamais retourné
    ctx.fillText("z", dir * 9 + u * 7, -14 - u * 14);
  } else {
    trait(pelage, 3, -9, -10, -17, -13, -13 + pas * 2, -23);
    [[-7, 1], [-4, -1], [5, -1], [8, 1]].forEach(([px, k]) => {
      trait(pelage, 2.6, px, -8, px, -4, px + pas * 3 * k, -1);
      ovale(clair, px + pas * 3 * k + 0.6, -0.8, 1.6, 1.1);
    });
    ovale(pelage, 0, -10, 10.5, 5.4);
    if (marques) [-6, -1, 4].forEach((px) => trait(marques, 1.8, px, -14.5, px + 2, -12, px + 1, -9));
    ovale(clair, 6.5, -8.5, 3, 2.6);
    tete(11, -15);
  }
  ctx.restore();
}
