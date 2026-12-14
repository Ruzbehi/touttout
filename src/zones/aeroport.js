// Quartier 1 : aéroport Rafic Hariri (avions, terminal, esplanade, familles et voyageurs).

const AVION_W = 400,
  AVION_H = 168;
const PISTE_Y = SOL_Y - 290; // remplace l'ancienne valeur : piste plus haute, donc plus visible au-dessus du toit
const ESPLANADE_L = 900; // largeur de l'esplanade piétonne avant la voie d'arrivée
const DUREE_CYCLE_AVIONS = 16; // secondes pour un décollage ou un atterrissage complet
const PARALLAXE_CIEL = 0.8; // les avions du ciel suivent la caméra à 80 % (effet de profondeur)

// Avion MEA (PNG, sans train). x, y = centre du sprite. Le paramètre train est ignoré
function avionMEA(x, y, ech, angle) {
  sprite("avionMEA", x, y, ech, angle, AVION_W / 2, AVION_H / 2);
}

// Avions en fond : l'un atterrit en venant de la gauche, l'autre décolle vers la droite
function dessinerAvionsCiel() {
  const ech = 0.4,
    L = LARGEUR + 320,
    px = cam * PARALLAXE_CIEL;
  const yG = PISTE_Y + 4 - (AVION_H / 2) * ech; // hauteur d'un avion posé sur la piste
  // Décollage : roulage, puis montée en cabrant (nez à droite : angle négatif = nez vers le haut)
  let p = (temps / DUREE_CYCLE_AVIONS) % 1,
    y = yG,
    ang = 0;
  if (p > 0.3) {
    const q = (p - 0.3) / 0.7;
    y = yG - q * q * 200;
    ang = -(0.08 + 0.2 * q);
  }
  avionMEA(px - 160 + p * L, y, ech, ang);
  // Atterrissage : arrivée par la gauche, descente, toucher, puis freinage (ralentit vers la droite)
  p = ((temps + DUREE_CYCLE_AVIONS / 2) / DUREE_CYCLE_AVIONS) % 1;
  const q = Math.min(1, p / 0.55);
  avionMEA(px - 160 + (1 - (1 - p) * (1 - p)) * L, 60 + (yG - 60) * q, ech, 0.1 * (1 - q));
}

// Ombre elliptique sous un avion garé
function ombreAvion(x, ech) {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath();
  ctx.ellipse(x, SOL_Y - 4, AVION_W * ech * 0.4, 6, 0, 0, 7);
  ctx.fill();
}

// Piste lointaine : pelouse, bitume, liserés et axe qui défile lentement (parallaxe 0.4)
function dessinerPiste() {
  rect(cam, PISTE_Y - 10, LARGEUR, SOL_Y - PISTE_Y + 10, "#7cb342");
  rect(cam, PISTE_Y - 6, LARGEUR, 16, "#455a64");
  rect(cam, PISTE_Y - 6, LARGEUR, 1.5, "#cfd8dc");
  rect(cam, PISTE_Y + 8.5, LARGEUR, 1.5, "#cfd8dc");
  for (let sx = cam - ((cam * 0.4) % 60); sx < cam + LARGEUR; sx += 60)
    rect(sx, PISTE_Y + 1, 30, 2, "#fff");
}

// Aéroport : familles qui attendent avec pancartes et ballons aux couleurs du Liban, voyageurs et gros chariots, ouvriers qui fument
const FOULE_AEROPORT = (() => {
  const r = mulberry32(2003),
    f = (o) => figurant(r, o),
    liban = ["#d32f2f", "#fafafa", "#2e7d32"],
    gilet = { type: 9, haut: "#ff7f11", bas: "#2b3a47" },
    valises = [
      ["#e53935", "#1e88e5", "#fdd835", "#43a047"],
      ["#8e24aa", "#fb8c00", "#00acc1"],
      ["#f06292", "#43a047", "#1e88e5", "#fdd835"],
    ];
  return [
    // familles sur l'esplanade
    f({ dx: 150, type: 2, dir: 1, pancarte: { t: "AHLAN", c: "#d32f2f" } }),
    f({ dx: 184, type: 5, dir: 1, ballon: liban, saut: 7 }),
    f({ dx: 212, type: 4, dir: -1 }),
    f({ dx: 410, type: 4, dir: 1, pancarte: { t: "WELCOME", c: "#1565c0" } }),
    f({ dx: 444, type: 3, dir: 1 }),
    f({ dx: 472, type: 5, dir: 1, ballon: ["#fdd835", "#d32f2f"] }),
    f({ dx: 498, type: 5, dir: -1, ballon: "#1e88e5", saut: 9 }),
    f({ dx: 640, type: 2, dir: 1, pancarte: { t: "HABIBI", c: "#ec407a" } }),
    f({ dx: 676, type: 1, dir: 1 }),
    f({ dx: 706, type: 5, dir: 1, ballon: ["#1e88e5", "#43a047", "#fdd835"] }),
    f({ dx: 836, type: 4, dir: 1, pancarte: { t: "PAPA", c: "#2e7d32" } }),
    f({ dx: 870, type: 2, dir: 1, pancarte: { t: "أهلاً", c: "#d32f2f" } }),
    f({ dx: 896, type: 5, dir: -1, ballon: liban, saut: 8 }),
    // voyageurs avec leurs chariots chargés
    f({ dx: 300, amp: 70, vit: 16, type: 10, valises: valises[0] }),
    f({ dx: 560, amp: 60, vit: 14, type: 10, valises: valises[1] }),
    f({ dx: 780, amp: 55, vit: 15, type: 10, valises: valises[2] }),
    f({ dx: 1200, amp: 120, vit: 18, type: 10, valises: valises[1] }),
    f({ dx: 1700, amp: 150, vit: 17, type: 10, valises: valises[2] }),
    f({ dx: 2300, amp: 130, vit: 16, type: 10, valises: valises[0] }),
    // ouvriers en pause cigarette
    f({ ...gilet, dx: 1350, dir: 1, casque: "#f4d03f" }),
    f({ ...gilet, dx: 1386, dir: -1, casque: "#fafafa" }),
    f({ ...gilet, dx: 2060, dir: 1, casque: "#fafafa" }),
    f({ ...gilet, dx: 2094, dir: -1, casque: "#f4d03f" }),
    f({ ...gilet, dx: 2490, dir: -1, casque: "#f4d03f" }),
  ];
})();

// Aéroport de Beyrouth (réglé pour L = 2800) : 4 plans, du plus lointain au plus proche
function dessinerAeroport(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const trottoir = SOL_Y - 34,
    yT = trottoir - 200; // yT = haut du terminal (sprite de 200 px)
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : nuages, hangars lointains, piste et avions (décollage / atterrissage)
  bande("nuage", 0.1, 40);
  bande("nuage", 0.2, 110);
  bande("lointain", 0.3, PISTE_Y - 118);
  dessinerPiste();
  dessinerAvionsCiel();
  brume(0.25);

  // Plan 2 (0.7) : coupole MEA, tour de contrôle (derrière le toit), deux modules de terminal, voitures sur la rampe
  plan(x0, 0.7, (o) => {
    sprite("coupole", o + 10, trottoir - 220);
    sprite("tour", o + 1250, trottoir - 60 - 280);
    [620, 1480].forEach((tx) => {
      sprite("terminalBeyrouth", o + tx, yT);
      ctx.globalAlpha = 0.75; // voitures lointaines, voilées (décor)
      for (let k = 0; k < 10; k++) {
        const suv = k % 3 === 2;
        sprite(
          suv ? "suv" : "berline",
          o + tx + 40 + k * 80,
          yT + 118 - (suv ? 53 : 47) * 0.28,
          0.28,
        );
      }
      ctx.globalAlpha = 1;
    });
  });
  brume(0.12);

  // Plan 3 (0.85) : abribus, palmiers, jardinières
  plan(x0, 0.85, (o) => {
    sprite("abribus", o + 30, trottoir + 4 - 200);
    sprite("palmier", o + 360, trottoir - 220);
    sprite("palmier", o + 450, trottoir - 176, 0.8);
    sprite("jardiniere", o + 620, trottoir + 4 - 60);
    [1000, 1650, 2150].forEach((dx) => sprite("palmier", o + dx, trottoir - 220));
    [1200, 1900].forEach((dx) => sprite("jardiniere", o + dx, trottoir + 4 - 60));
  });

  // Plan 4 (1.0) : esplanade, bornes, voie d'arrivée avec marquage
  rect(x0, trottoir, ESPLANADE_L, 34, "#cdbf9c");
  rect(x0 + ESPLANADE_L, trottoir, L - ESPLANADE_L, 34, "#3b3f45");
  rect(x0, trottoir, L, 3, "#e0d6bd");
  for (let k = 0; k < 8; k++) {
    const bx = x0 + 60 + k * 105;
    rect(bx, trottoir + 8, 14, 20, "#e6e0cc");
    rect(bx, trottoir + 8, 14, 4, "#bdb59a");
  }
  for (let sx = x0 + ESPLANADE_L + 30; sx < x0 + L - 60; sx += 65)
    rect(sx, trottoir + 28, 35, 3, "#eee");
  FOULE_AEROPORT.forEach((p) => dessinerPassant(p, x0));
  ctx.restore();
}

DECORS.aeroport = dessinerAeroport;
