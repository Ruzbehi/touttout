// Personnages de Gemmayzé et de Chez Téta : bulles de dialogue, invités chics, garde, homme au parapluie.

// Les bulles sont mises en file pendant le dessin des décors puis peintes par-dessus, sans le voile des arrière-plans
const BULLES = [];
const bulle = (lignes, x, y, taille = 13) => BULLES.push({ lignes, x, y, taille });

// (x, y) = pointe de la queue, sous la bulle
function peindreBulle({ lignes, x, y, taille }) {
  ctx.save();
  ctx.font = `bold ${taille}px sans-serif`;
  const w = Math.max(...lignes.map((l) => ctx.measureText(l).width)) + 20,
    h = lignes.length * (taille + 4) + 12,
    haut = y - 9 - h;
  if (x + w / 2 >= cam && x - w / 2 <= cam + LARGEUR) {
    ctx.fillStyle = "#fffdf4";
    ctx.strokeStyle = "#22201c";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, haut, w, h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 7, haut + h - 1);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 7, haut + h - 1);
    ctx.fill();
    ctx.stroke();
    rect(x - 6, haut + h - 3, 12, 3, "#fffdf4"); // efface le trait à la base de la queue
    lignes.forEach((l, i) => texte(l, x, haut + 6 + (i + 1) * (taille + 4) - 5, taille, "#1c1a16", "center"));
  }
  ctx.restore();
}

function dessinerBulles() {
  BULLES.splice(0).forEach(peindreBulle);
}

// Invité du gala : smoking noir pour les messieurs, robe longue pour les dames, coupe de champagne
function invite(r, o) {
  const femme = o.type === 2,
    choix = (t) => t[Math.floor(r() * t.length)],
    robe = choix(["#b8102e", "#14141a", "#1f3a8a", "#0f6a54", "#d8b04a", "#e8e4dc", "#6a1a6a"]);
  return figurant(r, {
    haut: femme ? robe : "#121318",
    bas: femme ? robe : "#121318",
    sac: "#c9a227",
    peau: choix(["#f0c8a0", "#e3b88f", "#d9a577"]),
    longue: femme,
    smoking: !femme,
    verre: r() < 0.65 ? "#f6e08a" : undefined,
    vit: 9,
    ...o,
  });
}

// Homme au parapluie ouvert (en plein soleil), qui lève la main et interroge le voisinage ; (x, y) = pieds
function dessinerHommeParapluie(x, y) {
  if (x + 120 < cam || x - 120 > cam + LARGEUR) return;
  const g = Math.sin(temps * 2.4) * 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = "round";
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 16, 3.5, 0, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#2c2a32"; // jambes
  ctx.lineWidth = 6;
  [-1, 1].forEach((k) => {
    ctx.beginPath();
    ctx.moveTo(k * 2, -30);
    ctx.lineTo(k * 6, -2);
    ctx.stroke();
    rect(k * 6 - 3, -3, 8, 3, "#16141a");
  });
  rect(-9, -58, 18, 30, "#7a6a52"); // imperméable
  rect(-2, -57, 4, 14, "#f4efe2");
  rect(-1, -55, 2, 12, "#8a1c1c");
  ctx.strokeStyle = "#7a6a52";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(5, -54); // bras qui tient le parapluie
  ctx.lineTo(13, -48);
  ctx.moveTo(-5, -54); // main levée, paume vers le ciel
  ctx.lineTo(-14, -46);
  ctx.lineTo(-20, -58 - g);
  ctx.stroke();
  mains("#e3b88f", 13, -48, 3);
  mains("#e3b88f", -21, -60 - g, 3);
  rect(12, -92, 2, 46, "#2a2a30");
  mains("#e3b88f", 0, -66, 8);
  ctx.fillStyle = "#b8b4ac"; // tempes grises, crâne dégarni
  ctx.beginPath();
  ctx.arc(-4, -66, 6, Math.PI * 0.7, Math.PI * 1.4);
  ctx.fill();
  rect(1, -69, 2, 2, "#222");
  rect(0, -63, 8, 2.4, "#4a3a2c"); // moustache
  ctx.fillStyle = "#1c2a54"; // toile du parapluie
  ctx.beginPath();
  ctx.moveTo(-23, -88);
  ctx.quadraticCurveTo(13, -122, 49, -88);
  for (let i = 3; i >= 0; i--) ctx.quadraticCurveTo(-23 + i * 18 + 9, -96, -23 + i * 18, -88);
  ctx.fill();
  ctx.strokeStyle = "#5a6a9a";
  ctx.lineWidth = 1;
  [-5, 13, 31].forEach((bx) => {
    ctx.beginPath();
    ctx.moveTo(13, -105);
    ctx.lineTo(bx, -89);
    ctx.stroke();
  });
  rect(12, -110, 2, 6, "#2a2a30");
  ctx.restore();
  bulle(["Weyna Madame Désirée ?", "Fi shitti lyom ?"], x + 8, y - 116, 14);
}
