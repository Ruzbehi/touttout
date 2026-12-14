// Quartier 2 : Tariq el Matar (route de l'aéroport, stade, panneaux, trafic lointain embouteillé).

const HAUT_POTEAU = 300; // hauteur des lampadaires de la route
const ECART_POTEAUX = 220; // distance entre deux lampadaires
const ORDRE_DRAPEAUX = ["banJaune", "banLiban", "banVerte", "banLiban"]; // alternance sur la route
const STADE_X = 560,
  STADE_ECH = 0.9; // stade : position dans la zone et échelle (sprite 900×340)
const PORTIQUE_X = 20; // portique des panneaux (sprite 560×250)

// Lampadaire + drapeau (ech < 1 : plus loin, donc plus petit)
function lampadaire(px, ech, n) {
  const haut = SOL_Y - 14 - HAUT_POTEAU * ech;
  sprite("poteau", px, haut, ech);
  rect(px + 9 * ech, haut + 66 * ech, 8 * ech, 3 * ech, "#546e7a");
  sprite(
    ORDRE_DRAPEAUX[n % ORDRE_DRAPEAUX.length],
    px + 13 * ech,
    haut + 68 * ech,
    1.3 * ech,
    Math.sin(temps * 2 + n * 1.7) * 0.06,
  );
}

// Trafic lointain de Tariq el Matar : tout est petit et loin pour ne pas être pris pour les ennemis
const ROUTE_LOIN_Y = SOL_Y - 78; // pieds des véhicules de la file la plus proche

const ECH_LOIN = 0.34;
const K_LOIN = 0.45; // parallaxe de la route lointaine
const LARGEUR_BOUCLE_LOIN = 2100; // les véhicules qui roulent repassent à gauche une fois sortis
let traficLoin = null;

function creerTraficLoin() {
  const r = mulberry32(1998),
    pick = (n) => Math.floor(r() * n),
    vehicule = (avecBus) => {
      const q = r();
      return q < 0.55 ? "vlB" + pick(6) : q < 0.8 ? "vlS" + pick(4) : q < 0.92 || !avecBus ? "vlMini" : "vlBus";
    },
    file = [],
    sens = [],
    scooters = [];
  for (let dx = 0; dx < 1900; ) {
    const nom = vehicule(true);
    file.push({ nom, dx, frein: r() < 0.6, phase: r() * 6 });
    dx += ASSETS[nom].w * ECH_LOIN + 4 + r() * 6;
  }
  for (let i = 0; i < 9; i++) sens.push({ nom: vehicule(false), dx: i * 230 + r() * 120, v: 40 + r() * 30 });
  for (let i = 0; i < 8; i++)
    scooters.push({
      nom: ["scPilote1", "scPilote2", "scLivreur", "scDuo"][i % 4],
      dx: i * 260 + r() * 100,
      v: 55 + r() * 35,
      dir: i % 3 === 0 ? -1 : 1,
      phase: r() * 6,
    });
  return { file, sens, scooters };
}

// Route surélevée au fond : file de voitures à l'arrêt (qui avancent par à-coups), voie opposée fluide, scooters entre les deux
function dessinerTraficLoin(x0) {
  const T = traficLoin || (traficLoin = creerTraficLoin()),
    y = ROUTE_LOIN_Y;
  rect(cam, y - 22, LARGEUR, 30, "#585d63");
  rect(cam, y - 24, LARGEUR, 3, "#9a9a92"); // glissière
  rect(cam, y + 8, LARGEUR, 12, "#aaa597"); // talus en béton
  for (let sx = cam - ((cam * K_LOIN) % 50); sx < cam + LARGEUR; sx += 50) rect(sx, y - 9, 24, 1.5, "#d8d8d0");
  plan(x0, K_LOIN, (o) => {
    const visible = (dx, w) => {
      const sx = dx - K_LOIN * (cam - x0);
      return sx + w > -20 && sx < LARGEUR + 20;
    };
    const poserVehicule = (nom, dx, yPied, miroir) => {
      const a = ASSETS[nom],
        w = a.w * ECH_LOIN;
      if (visible(dx, w)) sprite(nom, o + dx + w / 2, yPied, ECH_LOIN, 0, a.w / 2, a.h * 0.96, miroir);
    };
    const boucle = (dx, v) => ((((dx + v * temps) % LARGEUR_BOUCLE_LOIN) + LARGEUR_BOUCLE_LOIN) % LARGEUR_BOUCLE_LOIN) - 100;
    T.sens.forEach((c) => poserVehicule(c.nom, boucle(c.dx, -c.v), y - 11, true));
    T.scooters.forEach((s) => {
      const a = ASSETS[s.nom],
        ech = ECH_LOIN * 0.9,
        dx = boucle(s.dx, s.dir * s.v),
        sx = dx - K_LOIN * (cam - x0);
      if (sx > -60 && sx < LARGEUR + 40)
        sprite(s.nom, o + dx + (a.w * ech) / 2, y - 4 + Math.sin(temps * 1.3 + s.phase) * 2.5, ech, 0, a.w / 2, a.h * 0.93, s.dir < 0);
    });
    const avance = 12 * (0.5 + 0.5 * Math.sin(temps * 0.25)); // la file avance puis se fige
    T.file.forEach((c) => {
      poserVehicule(c.nom, c.dx + avance, y, false);
      if (c.frein && visible(c.dx, 70)) rect(o + c.dx + avance + 1, y - 9, 2.2, 2, `rgba(255,60,40,${0.6 + 0.4 * Math.sin(temps * 3 + c.phase)})`);
    });
  });
}

// Route de l'aéroport (réglée pour L = 2800) : 4 plans, du plus lointain au plus proche
function dessinerTariq(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const pied = SOL_Y - 22;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Plan 1 : horizon (parallaxe 0.2 et 0.4)
  bande("collines", 0.2, SOL_Y - 200);
  bande("villeLoin", 0.4, SOL_Y - 136);

  // Très loin (0.45) : voie rapide embouteillée et scooters qui se faufilent, voilés par la brume
  dessinerTraficLoin(x0);
  brume(0.3);

  // Plan 2 (0.6) : panneaux publicitaires, stade, petite rangée de lampadaires lointains
  plan(x0, 0.6, (o) => {
    sprite("pubGrise", o + 100, pied - 190 * 0.7, 0.7);
    sprite("pubBleue", o + 330, pied - 190 * 0.7, 0.7);
    sprite("stade", o + 700, pied - 340 * 0.85, 0.85);
    sprite("pubGrise", o + 1600, pied - 190 * 0.7, 0.7);
    sprite("pubBleue", o + 1850, pied - 190 * 0.7, 0.7);
    for (let k = 0; k < 8; k++) lampadaire(o + 40 + k * 240, 0.6, k + 1);
  });
  brume(0.3);

  // Plan 3 (0.85) : palmiers et portique des panneaux verts
  plan(x0, 0.85, (o) => {
    [150, 1150, 1450, 1850, 2300].forEach((dx) => sprite("palmier", o + dx, pied - 220));
    sprite("portique", o + 450, pied - 250);
  });
  brume(0.12);

  // Plan 4 (1.0) : lampadaires et drapeaux proches
  const n = Math.floor((L - 80) / ECART_POTEAUX);
  for (let k = 0; k < n; k++) lampadaire(x0 + 40 + k * ECART_POTEAUX, 1, k);

  // Glissière en béton devant les pieds
  rect(x0, SOL_Y - 26, L, 26, "#cfc7ad");
  rect(x0, SOL_Y - 26, L, 4, "#e6e0cc");
  rect(x0, SOL_Y - 4, L, 4, "#9b9378");
  ctx.restore();
}

DECORS.tariq = dessinerTariq;
