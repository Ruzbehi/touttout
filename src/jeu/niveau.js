// Construction du niveau (ennemis et cafés) et démarrage d'une partie.

// Zone x interdite aux bonus autour d'un ennemi : [début, fin]
// Les bonus sont en hauteur, au-dessus des véhicules (le bus fait 92 px, le bonus est à BONUS_HAUT) :
// seul le voisinage du point de croisement avec le joueur compte, là où il saute pour l'attraper.
function zoneInterdite(o) {
  if (o.type === "avion") return [o.x - MARGE_BONUS_AVION[0], o.x + MARGE_BONUS_AVION[1]];
  return [o.x - MARGE_BONUS, o.x + o.w + MARGE_BONUS];
}

// Types d'ennemis et fréquence relative
const POIDS_ENNEMIS = {
  scooter: 1.5,
  taxi: 2,
  hummer: 1.5,
  van: 1.5,
  bus: 1,
  blocus: 1.5,
  avion: 1,
};
const CHANCE_DEPASSEMENT = 0.25; // probabilité qu'un véhicule soit rattrapé par un plus rapide
const ECART_DEPASSEMENT_MIN = 100; // en deçà, le dépassement aurait lieu hors de l'écran : on y renonce

function tirerType(rnd) {
  const total = Object.values(POIDS_ENNEMIS).reduce((a, b) => a + b, 0);
  let t = rnd() * total;
  for (const [type, poids] of Object.entries(POIDS_ENNEMIS)) if ((t -= poids) < 0) return type;
}

// Écart max (px) entre les points de croisement d'un véhicule rapide (placé avant) et d'un lent,
// pour que le dépassement ait lieu à l'écran (au plus 650 px devant le joueur)
function ecartDepassementMax(rapide, lent) {
  const rr = DEFS_VEHICULES[rapide].v / VITESSE_JOUEUR,
    rl = DEFS_VEHICULES[lent].v / VITESSE_JOUEUR;
  return (650 * (rr - rl)) / ((1 + rr) * (1 + rl));
}

// Ennemis : véhicules qui roulent vers le joueur (parfois un rapide dépasse un lent), blocus fixes, avions en vol
function placerEnnemis(rnd) {
  const interdites = [];
  const ajouter = (type, x) => {
    let o;
    if (type === "avion") {
      // x = point de croisement avec le joueur
      o = { type, x, y: SOL_Y - AVION_HAUT - AVION_VOL_H / 2 };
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
  };
  const fin = TETA_X - 500;
  let x = DEBUT_OBSTACLES;
  while (x < fin) {
    const type = tirerType(rnd);
    const rapides = DEFS_VEHICULES[type]
      ? Object.keys(DEFS_VEHICULES).filter(
          (t) => ecartDepassementMax(t, type) >= ECART_DEPASSEMENT_MIN,
        )
      : [];
    if (rapides.length && rnd() < CHANCE_DEPASSEMENT) {
      const rapide = rapides[Math.floor(rnd() * rapides.length)],
        ecart = ecartDepassementMax(rapide, type) * (0.4 + 0.45 * rnd());
      ajouter(rapide, x); // arrive le premier, après avoir doublé le lent
      x += ecart;
    }
    ajouter(type, x);
    x += ECART_OBSTACLES[0] + rnd() * (ECART_OBSTACLES[1] - ECART_OBSTACLES[0]);
  }
  voitures.sort((a, b) => a.v - b.v); // les plus rapides sont dessinés par-dessus les plus lents
  return interdites;
}

// Bonus rares et isolés, toujours en hauteur (il faut sauter haut) : café (invincibilité) ou billet (vie), jamais dans la zone d'un ennemi
function placerBonus(rnd, interdites) {
  let x = DEBUT_BONUS;
  while (x < TETA_X - 150) {
    const zone = interdites.find(([a, b]) => x > a && x < b);
    if (zone) {
      x = zone[1]; // saute l'ennemi
      continue;
    }
    bonus.push({ type: rnd() < CHANCE_BILLET ? "billet" : "cafe", x, y: SOL_Y - BONUS_HAUT, pris: false });
    x += ECART_BONUS[0] + rnd() * (ECART_BONUS[1] - ECART_BONUS[0]);
  }
}

function construireNiveau() {
  const rnd = mulberry32(1975);
  bonus = [];
  voitures = [];
  blocus = [];
  avions = [];
  placerBonus(rnd, placerEnnemis(rnd));
}

function nouvellePartie() {
  construireNiveau();
  joueur = {
    x: 100,
    y: SOL_Y - HERO_HITBOX_H,
    w: HERO_HITBOX_W,
    h: HERO_HITBOX_H,
    vy: 0,
    auSol: true,
    tCourse: 0, // temps de course depuis la dernière réception
    tAir: 0, // temps écoulé depuis le décollage
    tSol: HERO_DUREE_RECEPTION, // temps écoulé depuis l'atterrissage
    maintien: 0,
    dir: 1,
    charbons: CHARBONS_INIT,
    invincible: 0,
    invincibleCafe: 0,
  };
  appui.demande = 0;
  cam = 0;
  score = 0;
  etat = "jeu";
}
