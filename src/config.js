// Constantes de gameplay, véhicules ennemis et liste des quartiers traversés.

const LARGEUR = 960,
  HAUTEUR = 540;
const VITESSE_JOUEUR = 280; // px/s : défilement automatique
const GRAVITE = 1700; // px/s²
const FORCE_SAUT = 520; // impulsion initiale (appui bref)
const FACTEUR_MAINTIEN = 0.3; // gravité réduite tant que l'appui est maintenu en montée : plus c'est long, plus le saut est haut et long
const DUREE_MAX_MAINTIEN = 0.6; // secondes : au-delà, l'appui n'allonge plus le saut
const TAMPON_SAUT = 0.12; // secondes : un appui juste avant l'atterrissage est mémorisé
const SOL_Y = 470; // hauteur du sol
const CAFE_W = 26.67,
  CAFE_H = 30; // mêmes valeurs que dans png();
const VAN_W = 150,
  VAN_H = 76; // mêmes valeurs que dans png() ; sert aussi de hitbox
const VAN_MARGE_BAS = 0; // pixels de jeu transparents sous les roues (à augmenter si la vanette flotte)
const TAXI_W = 130,
  TAXI_H = 50; // mêmes valeurs que dans png() ; sert aussi de hitbox
const TAXI_MARGE_BAS = 0; // pixels de jeu transparents sous les roues (à augmenter si le taxi flotte)
const BLOCUS_W = 130,
  BLOCUS_H = 56; // pneus en feu + manifestant (hitbox)
const AVION_VOL_W = 150,
  AVION_VOL_H = 63; // avion MEA ennemi (même ratio que le PNG)
const AVION_BAS = 120; // hauteur (au-dessus du sol) du bas de l'avion : on passe dessous en restant au sol
const VITESSE_AVION = 220; // px/s, vers la gauche
const VITESSE_TAXI = 150,
  VITESSE_VAN = 110; // px/s, vers la gauche
const CAFE_HAUT = 95; // hauteur (au-dessus du sol) du centre d'un café aérien : il faut sauter pour l'attraper
const CAFE_BAS = 30; // idem pour un café au sol
const ECART_CAFES = [230, 430]; // distance entre deux cafés : toujours isolés, jamais à la suite
const ECART_OBSTACLES = [650, 950]; // distance min/max entre deux ennemis
const DEBUT_OBSTACLES = 900; // premier ennemi, après un temps d'échauffement
const MARGE_CAFE = 90; // distance min entre un café et un ennemi
const MARGE_CAFE_AVION = 200; // idem de part et d'autre du point de croisement d'un avion
const ZONE_LARGEUR = 1400; // largeur d'un quartier
const CHARBONS_INIT = 3; // vies (charbons du narguilé)
const DUREE_INVINCIBLE = 1.5; // secondes après un coup
const POINTS_CAFE = 10;
const DELAI_REJOUER = 0.6; // secondes avant qu'un tap relance la partie depuis l'écran de fin

// Taille (= hitbox), vitesse (vers la gauche) et marge basse de chaque véhicule
const DEFS_VEHICULES = {
  taxi: { w: TAXI_W, h: TAXI_H, v: VITESSE_TAXI, marge: TAXI_MARGE_BAS },
  van: { w: VAN_W, h: VAN_H, v: VITESSE_VAN, marge: VAN_MARGE_BAS },
};

// Quartiers traversés, dans l'ordre (id = décor, ciel = dégradé)
const ZONES = [
  { id: "aeroport", nom: "Aéroport Rafic Hariri", ciel: ["#8ecae6", "#e0f3fb"], largeur: 2800 },
  { id: "tariq", nom: "Tariq el Matar", ciel: ["#8ecae6", "#e0f3fb"], largeur: 2800 },
  { id: "hamra", nom: "Hamra : l'AUB et ses cafés", ciel: ["#7ec0ee", "#fdf1dc"], largeur: 2800 },
  {
    id: "corniche",
    nom: "Raouché & la Corniche",
    ciel: ["#5f9bd6", "#ffd8ae"],
    largeur: 4200,
    // Sous-titres affichés dans le HUD selon la position du joueur (fin = distance depuis le début de la zone)
    sections: [
      { nom: "Raouché", fin: 1050 },
      { nom: "Luna Park", fin: 2000 },
      { nom: "Phare de Manara", fin: 2800 },
      { nom: "La Corniche", fin: 4200 },
    ],
  },
  { id: "zaytouna", nom: "Zaytouna Bay", ciel: ["#3498db", "#d6eaf8"] },
  { id: "cinema", nom: "Downtown : le cinéma détruit", ciel: ["#95a5a6", "#d5dbdb"] },
  { id: "mosquee", nom: "Mosquée Mohammad el Amine", ciel: ["#85c1e9", "#ebf5fb"] },
  { id: "martyrs", nom: "Place des Martyrs", ciel: ["#e59866", "#fae5d3"] },
  { id: "souk", nom: "Souk Downtown", ciel: ["#d68910", "#fdebd0"] },
  { id: "monot", nom: "Rue Monot : Falamenké", ciel: ["#6c3483", "#d2b4de"] },
  { id: "gemmayze", nom: "Gemmayzé : manoushé & falafel", ciel: ["#e67e22", "#fad7a0"] },
  { id: "marmkhael", nom: "Mar Mikhaël : bars & églises", ciel: ["#1a1a40", "#5b2c6f"] },
  { id: "sassine", nom: "Place Sassine", ciel: ["#f1948a", "#fdedec"] },
  { id: "abc", nom: "ABC Achrafieh", ciel: ["#af7ac5", "#ebdef0"] },
  { id: "teta", nom: "Chez Téta", ciel: ["#f9e79f", "#fef9e7"] },
];

// Largeur par défaut = ZONE_LARGEUR ; x0 = position cumulée de chaque zone
ZONES.forEach((z) => (z.largeur = z.largeur || ZONE_LARGEUR));

let cumul = 0;

ZONES.forEach((z) => {
  z.x0 = cumul;
  cumul += z.largeur;
});

const FIN_MONDE = cumul;
const TETA_X = ZONES[ZONES.length - 1].x0 + 800;
