// Construction du niveau (ennemis et cafés) et démarrage d'une partie.

// Zones x interdites aux cafés autour d'un ennemi : { sol, air } = [début, fin]
// Un véhicule en mouvement balaie la route entre son apparition à droite de l'écran et sa sortie à gauche :
// aucun café au sol dans ce trajet. Un café aérien reste au-dessus des véhicules (plus haut que le van).
function zoneInterdite(o) {
  if (o.type === "avion") {
    const z = [o.x - MARGE_CAFE_AVION, o.x + MARGE_CAFE_AVION];
    return { sol: z, air: z };
  }
  const air = [o.x - MARGE_CAFE, o.x + o.w + MARGE_CAFE];
  if (!o.v) return { sol: air, air };
  const r = o.v / VITESSE_JOUEUR / (1 + o.v / VITESSE_JOUEUR);
  return {
    sol: [
      o.x - (o.w + LARGEUR * 0.25) * r - MARGE_CAFE / 2,
      o.x + LARGEUR * 0.75 * r + o.w + MARGE_CAFE / 2,
    ],
    air,
  };
}

// Ennemis : taxis et vans qui roulent vers le joueur, blocus fixes, avions en vol, espacés au hasard
function placerEnnemis(rnd) {
  const TYPES = ["taxi", "van", "blocus", "avion"];
  const interdites = [];
  const fin = TETA_X - 500;
  let x = DEBUT_OBSTACLES;
  while (x < fin) {
    const type = TYPES[Math.floor(rnd() * TYPES.length)];
    let o;
    if (type === "avion") {
      // x = point de croisement avec le joueur
      o = { type, x, y: SOL_Y - AVION_BAS - AVION_VOL_H };
      avions.push(o);
    } else if (type === "blocus") {
      o = { type, x, w: BLOCUS_W, h: BLOCUS_H };
      blocus.push(o);
    } else {
      const d = DEFS_VEHICULES[type];
      o = { type, x, w: d.w, h: d.h, v: d.v };
      voitures.push(o);
    }
    interdites.push(zoneInterdite(o));
    x += ECART_OBSTACLES[0] + rnd() * (ECART_OBSTACLES[1] - ECART_OBSTACLES[0]);
  }
  return interdites;
}

// Cafés isolés, tantôt au sol (bas), tantôt en l'air (haut, il faut sauter), jamais dans la zone d'un ennemi
function placerCafes(rnd, interdites) {
  let x = 350;
  while (x < TETA_X - 150) {
    const haut = rnd() < 0.5,
      zone = interdites.map((z) => (haut ? z.air : z.sol)).find(([a, b]) => x > a && x < b);
    if (zone) {
      x = zone[1]; // saute l'ennemi
      continue;
    }
    cafes.push({ x, y: SOL_Y - (haut ? CAFE_HAUT : CAFE_BAS), pris: false });
    x += ECART_CAFES[0] + rnd() * (ECART_CAFES[1] - ECART_CAFES[0]);
  }
}

function construireNiveau() {
  const rnd = mulberry32(1975);
  cafes = [];
  voitures = [];
  blocus = [];
  avions = [];
  placerCafes(rnd, placerEnnemis(rnd));
}

function nouvellePartie() {
  construireNiveau();
  joueur = {
    x: 100,
    y: SOL_Y - 60,
    w: 34,
    h: 60,
    vy: 0,
    auSol: true,
    maintien: 0,
    dir: 1,
    charbons: CHARBONS_INIT,
    invincible: 0,
  };
  appui.demande = 0;
  cam = 0;
  score = 0;
  etat = "jeu";
}
