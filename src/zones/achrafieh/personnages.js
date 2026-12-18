// Personnages d'Achrafieh : la dame en bleu Dior qui salue depuis Château Musar.

const BLEU_DIOR = ["#86aadb", "#6a90c8", "#bcd3ef"]; // jupe et corsage, ombre, reflets

// Dame élégante tout en bleu Dior (robe corolle, petit chapeau, gants, escarpins) qui fait de grands coucous ; (x, y) = pieds, ech = échelle ; appelée depuis un plan de parallaxe, donc sans test de visibilité (l'appelant clippe déjà la zone)
function dessinerDameDior(x, y, ech) {
  const [bleu, ombre, clair] = BLEU_DIOR,
    t = temps * 5.2,
    balance = Math.sin(temps * 1.4) * 1.2,
    avantBras = -1.25 + Math.sin(t) * 0.55; // angle du coucou
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(ech, ech);
  ctx.lineCap = "round";
  ctx.strokeStyle = "#e3b88f"; // jambes fines, escarpins bleus
  ctx.lineWidth = 2.6;
  [-3.4, 3.4].forEach((d) => {
    ctx.beginPath();
    ctx.moveTo(d * 0.8, -20);
    ctx.lineTo(d, -3);
    ctx.stroke();
    rect(d - 2.6, -3, 5.4, 3, bleu);
  });
  // jupe corolle : plis qui ondulent à peine
  ctx.fillStyle = bleu;
  ctx.beginPath();
  ctx.moveTo(-5, -36);
  ctx.quadraticCurveTo(-14 + balance, -26, -19 + balance, -14);
  ctx.quadraticCurveTo(0, -9, 19 + balance, -14);
  ctx.quadraticCurveTo(14 + balance, -26, 5, -36);
  ctx.fill();
  ctx.strokeStyle = ombre;
  ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 1.6, -35);
    ctx.quadraticCurveTo(i * 4 + balance * 0.4, -24, i * 5.6 + balance, -11);
    ctx.stroke();
  }
  rect(-19 + balance, -15, 38, 1.6, clair);
  // corsage ajusté, encolure bateau, taille marquée d'un ruban
  ctx.fillStyle = bleu;
  ctx.beginPath();
  ctx.moveTo(-5, -36);
  ctx.lineTo(-6.6, -52);
  ctx.quadraticCurveTo(0, -55, 6.6, -52);
  ctx.lineTo(5, -36);
  ctx.fill();
  rect(-5.4, -37.5, 10.8, 2.4, ombre);
  ctx.fillStyle = clair;
  ctx.beginPath();
  ctx.moveTo(-6.6, -52);
  ctx.quadraticCurveTo(0, -49, 6.6, -52);
  ctx.quadraticCurveTo(0, -54.6, -6.6, -52);
  ctx.fill();
  // bras gauche le long du corps avec pochette bleue
  ctx.strokeStyle = bleu;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(-6, -50);
  ctx.lineTo(-9, -38);
  ctx.stroke();
  rect(-12.4, -41, 7, 4.4, ombre);
  mains(bleu, -9, -37.5, 2.2);
  // bras droit : le coude reste en place, l'avant-bras balaie l'air
  const cx = 11,
    cy = -54;
  ctx.beginPath();
  ctx.moveTo(6, -50.5);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + Math.cos(avantBras) * 11, cy + Math.sin(avantBras) * 11);
  ctx.stroke();
  mains(bleu, cx + Math.cos(avantBras) * 12.6, cy + Math.sin(avantBras) * 12.6, 2.6);
  // cou, tête, chignon, petit chapeau et sourire
  rect(-1.8, -58, 3.6, 5, "#e3b88f");
  mains("#ebc7a2", 0, -62, 6);
  ctx.fillStyle = "#2a1a14";
  ctx.beginPath();
  ctx.arc(-1.4, -63.4, 6.4, Math.PI * 0.95, Math.PI * 2.1);
  ctx.fill();
  mains("#2a1a14", -6.4, -62, 3.6);
  ctx.fillStyle = bleu;
  ctx.beginPath();
  ctx.ellipse(1, -68, 6.4, 2.6, -0.25, 0, 7);
  ctx.fill();
  rect(-1, -70.4, 4, 2, ombre);
  rect(2.2, -63, 1.4, 1.4, "#222");
  ctx.strokeStyle = "#c2384a";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(2.6, -59.6, 2.1, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.restore();
}
