// Personnages du centre-ville : soldats (treillis vert), policiers (treillis gris), foule de manifestants, pigeons, nuées d'oiseaux et cris de « Thawra ».

const TENUES_FORCES = {
  soldat: { haut: "#4f6234", bas: "#475a30", taches: ["#33421f", "#6f8148", "#2b361a"], coiffe: "#3f5128", ceinture: "#1d2314" },
  policier: { haut: "#8c9298", bas: "#80868d", taches: ["#656b72", "#aab0b6", "#5a6066"], coiffe: "#3d4248", ceinture: "#1c1f23" },
};

// Soldat ou policier en faction (p.amp = 0) ou en patrouille ; p.fusil / p.bouclier / p.matraque pour l'équipement
function dessinerForce(p, o) {
  let x = o + p.dx,
    dir = p.dir || 1,
    pas = 0;
  if (p.amp > 0) {
    const u = ((temps * 26) / (2 * p.amp) + p.phase) % 2;
    x = o + p.dx - p.amp + 2 * p.amp * (u < 1 ? u : 2 - u);
    dir = u < 1 ? 1 : -1;
    pas = temps * 5.5 + p.phase * 9;
  }
  if (x + 80 < cam || x - 80 > cam + LARGEUR) return;
  const t = TENUES_FORCES[p.type],
    police = p.type === "policier",
    sw = Math.sin(pas),
    respire = p.amp > 0 ? 0 : Math.sin(temps * 1.4 + p.phase * 7) * 0.6,
    s = p.ech || 0.95;
  ctx.save();
  ctx.translate(x, SOL_Y - 20);
  ctx.scale(s * dir, s);
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 12, 3, 0, 0, 7);
  ctx.fill();
  ctx.lineCap = "round";
  const pose = p.amp > 0 ? sw * 8 : 3.4; // jambes écartées à l'arrêt
  for (const k of [-1, 1]) {
    ctx.strokeStyle = t.bas;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(k * pose, -3);
    ctx.stroke();
    rect(k * pose - (k > 0 ? 1 : 5), -4, 6.4, 4, "#15130f"); // rangers
    t.taches.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(k * (pose * (0.3 + i * 0.25)), -22 + i * 7, 1.8, 2.6, 0.5, 0, 7);
      ctx.fill();
    });
  }
  // buste : treillis tacheté, gilet pare-balles (soldat) ou gilet de maintien de l'ordre (policier)
  rect(-7.4, -47 + respire, 14.8, 21, t.haut);
  t.taches.forEach((c, i) => {
    ctx.fillStyle = c;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.ellipse(-4 + k * 4.4 + i, -42 + i * 6 + k, 2.6, 2, k, 0, 7);
      ctx.fill();
    }
  });
  rect(-6, -45 + respire, 12, 13, police ? "#2e3338" : "#3a4a28");
  rect(-5, -41 + respire, 3.4, 4, "rgba(0,0,0,0.35)");
  rect(1.6, -41 + respire, 3.4, 4, "rgba(0,0,0,0.35)");
  if (police) rect(-6, -36 + respire, 12, 1.6, "#d9dde0"); // bande réfléchissante
  rect(-7.6, -27, 15.2, 2.8, t.ceinture);
  // bras, fusil d'assaut en bandoulière ou matraque
  ctx.strokeStyle = t.haut;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-1, -44);
  ctx.lineTo(p.amp > 0 ? 5 + sw * 2 : 7, -34);
  ctx.moveTo(2, -44);
  ctx.lineTo(p.matraque ? 8 : 4, p.matraque ? -28 : -33);
  ctx.stroke();
  ctx.fillStyle = "#d9a577";
  ctx.beginPath();
  ctx.arc(p.amp > 0 ? 5 + sw * 2 : 7, -33, 2.2, 0, 7);
  ctx.arc(p.matraque ? 8 : 4, p.matraque ? -27 : -32, 2.2, 0, 7);
  ctx.fill();
  if (!police || p.fusil) {
    ctx.strokeStyle = "#141414";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-5, -29);
    ctx.lineTo(16, -43);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(14, -42);
    ctx.lineTo(21, -46);
    ctx.stroke();
    rect(4, -39, 3, 8, "#1c1c1c");
  }
  if (p.matraque) {
    ctx.strokeStyle = "#0c0c0c";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(8, -27);
    ctx.lineTo(12, -9);
    ctx.stroke();
  }
  if (p.bouclier) {
    ctx.fillStyle = "rgba(190,215,232,0.45)";
    ctx.strokeStyle = "#5c6d7a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(11, -56, 13, 46, 4);
    ctx.fill();
    ctx.stroke();
    rect(13, -52, 1.6, 36, "rgba(255,255,255,0.6)");
  }
  // tête : casque camouflé (soldat) ou casquette à visière (policier), lunettes noires
  ctx.fillStyle = p.peau || "#d9a577";
  ctx.beginPath();
  ctx.arc(0, -53 + respire, 6.2, 0, 7);
  ctx.fill();
  ctx.fillStyle = t.coiffe;
  ctx.beginPath();
  if (police) {
    ctx.arc(0, -55 + respire, 6.8, Math.PI, 2 * Math.PI);
    ctx.fill();
    rect(-6.8, -56 + respire, 13.6, 2.4, t.coiffe);
    rect(2, -54.4 + respire, 8, 1.8, "#15171a");
  } else {
    ctx.arc(0, -54 + respire, 7.6, Math.PI, 2 * Math.PI);
    ctx.fill();
    rect(-7.8, -54.4 + respire, 15.6, 2.2, t.coiffe);
    ctx.fillStyle = t.taches[1];
    ctx.beginPath();
    ctx.ellipse(-2, -59 + respire, 2.2, 1.5, 0, 0, 7);
    ctx.ellipse(3, -57 + respire, 1.8, 1.2, 0, 0, 7);
    ctx.fill();
  }
  rect(1.2, -53.6 + respire, 5.2, 2, "#0b0b0b");
  ctx.restore();
}

const PEAUX = ["#f0c8a0", "#d9a577", "#b98059", "#e3b88f"],
  CHEVEUX = ["#1c1c1c", "#4a3220", "#7a5230", "#2a2018"],
  HAUTS_FOULE = ["#f4f4f0", "#1b1b1b", "#c0392b", "#2c6fa8", "#f1f1e6", "#3a3a3a", "#2e7d32", "#e8c3c8", "#e67e22", "#16a085"],
  BAS_FOULE = ["#2c3e50", "#1b2631", "#5d4037", "#34495e", "#7f8c8d"],
  PANCARTES = [
    { t: "ثورة", c: "#b3202b" },
    { t: "كلن يعني كلن", c: "#1f4e79" },
    { t: "THAWRA", c: "#222" },
    { t: "ثورة", c: "#2e7d32" },
    { t: "Liberté", c: "#8a1c24" },
  ];

// Manifestant qui scande « Thawra » : drapeau libanais brandi au bout d'une hampe, noué en cape, poing levé ou pancarte
function dessinerManifestant(p, o) {
  const x = o + p.dx;
  if (x + 100 < cam || x - 100 > cam + LARGEUR) return;
  const pas = temps * (p.cad || 4.2) + p.phase * 9,
    saut = Math.abs(Math.sin(pas / 2)) * (p.saut || 3),
    s = p.ech;
  ctx.save();
  ctx.translate(x, p.y);
  ctx.scale(s * p.dir, s);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 1, 10, 2.8, 0, 0, 7);
  ctx.fill();
  ctx.translate(0, -saut);
  ctx.lineCap = "round";
  ctx.strokeStyle = p.bas;
  ctx.lineWidth = 5;
  for (const k of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(k * Math.sin(pas) * 4, -1 + saut * 0.6);
    ctx.stroke();
  }
  if (p.mode === "cape") {
    ctx.save();
    ctx.translate(-5, -46);
    ctx.rotate(0.35 + Math.sin(temps * 3 + p.phase * 5) * 0.12);
    sprite("drapeauLiban", 0, 0, 0.5, 0, 30, 0);
    ctx.restore();
  }
  rect(-6.5, -47, 13, 22, p.haut);
  if (p.echarpe) rect(-6.5, -47, 13, 3, "#d4262d");
  const brasLeve = p.mode === "mat" || p.mode === "poing" || p.mode === "pancarte";
  ctx.strokeStyle = p.haut;
  ctx.lineWidth = 4;
  const lev = Math.sin(pas * 1.3) * 3;
  ctx.beginPath();
  ctx.moveTo(1, -44);
  ctx.lineTo(brasLeve ? 7 + lev * 0.4 : 5, brasLeve ? -66 + lev : -30);
  ctx.moveTo(-1, -44);
  ctx.lineTo(p.mode === "mat" ? 6 : -5, p.mode === "mat" ? -40 : p.mode === "pancarte" ? -66 + lev : -30);
  ctx.stroke();
  ctx.fillStyle = p.peau;
  ctx.beginPath();
  ctx.arc(brasLeve ? 7 + lev * 0.4 : 5, brasLeve ? -67 + lev : -29, 2.6, 0, 7);
  ctx.fill();
  if (p.mode === "mat") {
    const hx = 6,
      haut = -112 - (p.hampe || 0),
      ondule = Math.sin(temps * 4 + p.phase * 6);
    ctx.strokeStyle = "#7a5a3a";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx, -38);
    ctx.lineTo(hx + ondule * 1.2, haut);
    ctx.stroke();
    ctx.save();
    ctx.translate(hx + ondule * 1.2, haut + 1);
    ctx.transform(1, ondule * 0.1, 0, 1, 0, 0);
    sprite("drapeauLiban", 0, 0, p.drap, ondule * 0.06, 0, 0);
    ctx.restore();
  } else if (p.mode === "pancarte") {
    ctx.save();
    ctx.translate(5, -80);
    ctx.rotate(Math.sin(temps * 2.5 + p.phase * 6) * 0.08);
    ctx.scale(p.dir, 1);
    ctx.font = "bold 9px sans-serif";
    const w = ctx.measureText(p.pancarte.t).width + 12;
    rect(-1, 8, 2, 14, "#8d6e63");
    rect(-w / 2, -10, w, 18, p.pancarte.c);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-w / 2 + 1, -9, w - 2, 16);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(p.pancarte.t, 0, 3);
    ctx.restore();
  }
  ctx.fillStyle = p.peau;
  ctx.beginPath();
  ctx.arc(0, -53, 6.2, 0, 7);
  ctx.fill();
  ctx.fillStyle = p.cheveux;
  ctx.beginPath();
  ctx.arc(0, -54, 6.8, Math.PI, 2 * Math.PI);
  ctx.fill();
  if (p.femme) rect(-7.4, -56, 4, 13, p.cheveux);
  if (p.bandeau) rect(-6.8, -57, 13.6, 2.4, "#d4262d");
  rect(3, -54.5, 1.6, 1.6, "#222"); // œil
  ctx.fillStyle = "#4a1410"; // bouche ouverte : il crie
  ctx.beginPath();
  ctx.ellipse(4.2, -50.2, 1.7, 1.2 + Math.abs(Math.sin(pas)) * 1.5, 0, 0, 7);
  ctx.fill();
  ctx.restore();
}

// Fabrique la foule entre deux distances : trois rangées (avant sur le trottoir, puis de plus en plus petites et reculées) ; dans les trous [début, fin] elle est clairsemée
function fabriquerFoule(r, de, a, serre, trous = []) {
  const choix = (t) => t[Math.floor(r() * t.length)],
    foule = [];
  [
    { y: SOL_Y - 20, ech: [0.9, 1.0], pas: serre ? [14, 26] : [20, 36] },
    { y: SOL_Y - 27, ech: [0.84, 0.93], pas: serre ? [16, 30] : [24, 40] },
    { y: SOL_Y - 34, ech: [0.78, 0.86], pas: serre ? [16, 30] : [22, 40] },
  ].forEach((rang) => {
    for (let dx = de + r() * 20; dx < a; dx += rang.pas[0] + r() * (rang.pas[1] - rang.pas[0])) {
      const m = r(),
        mode = m < 0.4 ? "mat" : m < 0.52 ? "cape" : m < 0.72 ? "poing" : m < 0.8 ? "pancarte" : "main";
      if (trous.some(([d0, d1]) => dx > d0 && dx < d1) && r() > 0.16) continue;
      foule.push({
        dx,
        y: rang.y,
        ech: rang.ech[0] + r() * (rang.ech[1] - rang.ech[0]),
        dir: r() < 0.5 ? 1 : -1,
        phase: r() * 2,
        cad: 3.2 + r() * 2.2,
        saut: 2 + r() * 4,
        mode,
        drap: 0.5 + r() * 0.4,
        hampe: r() * 18,
        pancarte: choix(PANCARTES),
        haut: choix(HAUTS_FOULE),
        bas: choix(BAS_FOULE),
        peau: choix(PEAUX),
        cheveux: choix(CHEVEUX),
        femme: r() < 0.3,
        bandeau: r() < 0.12,
        echarpe: r() < 0.2,
      });
    }
  });
  return foule.sort((a, b) => a.y - b.y);
}

// Bulle de cri : « Thawra » en arabe et en français, qui apparaît par intermittence au-dessus de la foule (decalage = désynchronisation entre bulles)
const MOTS_THAWRA = ["ثورة !", "Thawra !", "ثورة ثورة ثورة !", "Thawra ! Thawra !", "كلن يعني كلن !"];

function dessinerChant(x, y, decalage) {
  if (x + 100 < cam || x - 100 > cam + LARGEUR) return;
  const cycle = 2.6,
    tt = temps + decalage * cycle,
    ph = tt % cycle,
    u = ph / 1.7;
  if (u > 1) return;
  const a = Math.min(1, u * 8, (1 - u) * 8),
    mot = MOTS_THAWRA[Math.floor(tt / cycle + decalage * 7) % MOTS_THAWRA.length];
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = "bold 15px sans-serif";
  const w = ctx.measureText(mot).width + 20,
    dy = (1 - a) * 6;
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#b3202b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 26 + dy, w, 28, 9);
  ctx.moveTo(x - 6, y + 2 + dy);
  ctx.lineTo(x, y + 12 + dy);
  ctx.lineTo(x + 6, y + 2 + dy);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#b3202b";
  ctx.textAlign = "center";
  ctx.fillText(mot, x, y - 6 + dy);
  ctx.restore();
}

// Pigeon qui picore (p.dx = position, p.phase) sur le trottoir
function dessinerPigeon(p, o) {
  const x = o + p.dx;
  if (x + 20 < cam || x - 20 > cam + LARGEUR) return;
  const cycle = (temps * 0.7 + p.phase) % 2,
    pique = cycle < 0.6 ? Math.sin((cycle / 0.6) * Math.PI * 3) * 0.5 + 0.5 : 0,
    marche = cycle > 1 ? Math.sin(temps * 14) * 1.2 : 0;
  ctx.save();
  ctx.translate(x + (cycle > 1 ? (cycle - 1) * 8 * p.dir : 0), SOL_Y - 20);
  ctx.scale(p.dir, 1);
  ctx.strokeStyle = "#c46a5a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-1, -5);
  ctx.lineTo(-1 + marche, 0);
  ctx.moveTo(2, -5);
  ctx.lineTo(2 - marche, 0);
  ctx.stroke();
  ctx.fillStyle = "#8f959c";
  ctx.beginPath();
  ctx.ellipse(0, -8, 7, 4.2, 0.15, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#6e747b";
  ctx.beginPath();
  ctx.moveTo(-5, -9);
  ctx.lineTo(-11, -6);
  ctx.lineTo(-5, -6);
  ctx.fill();
  ctx.fillStyle = "#4e6b7c";
  ctx.beginPath();
  ctx.ellipse(5.5 + pique * 1.5, -12 + pique * 6, 3, 2.8, 0, 0, 7);
  ctx.fill();
  rect(8 + pique * 3, -11.4 + pique * 6, 2.4, 1, "#d9a441");
  rect(6.4 + pique * 1.5, -13 + pique * 6, 1, 1, "#111");
  ctx.restore();
}

// Nuée d'étourneaux : n oiseaux qui tournoient autour d'un centre (cx, cy) qui dérive lentement ; à dessiner dans un plan de parallaxe
function dessinerNuee(cx, cy, n, graine) {
  const x = cx + Math.sin(temps * 0.12 + graine) * 260,
    y = cy + Math.sin(temps * 0.21 + graine * 2) * 22;
  ctx.strokeStyle = "rgba(30,30,34,0.85)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const h = hachage(i + graine * 31),
      a = temps * (0.7 + h * 0.5) + i * 2.4,
      bx = x + Math.cos(a) * (50 + h * 130) * (1 + 0.2 * Math.sin(temps * 0.5 + i)),
      by = y + Math.sin(a * 1.6) * (14 + h * 36),
      f = Math.sin(temps * 9 + i * 1.7) * 3.2;
    ctx.moveTo(bx - 4.5, by - f);
    ctx.quadraticCurveTo(bx - 1.6, by - 1.6, bx, by);
    ctx.quadraticCurveTo(bx + 1.6, by - 1.6, bx + 4.5, by - f);
  }
  ctx.stroke();
}
