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
const BILLET_W = 54,
  BILLET_H = 32; // idem (billet de 1 dollar)
const BLOCUS_W = 100,
  BLOCUS_H = 50; // hitbox du blocus (le sprite du manifestant est plus grand : flammes et fumée au-dessus)
const BLOCUS_SPRITE_W = 120,
  BLOCUS_SPRITE_H = 75.8; // mêmes valeurs que dans png() ; ratio du PNG (532:336)
const BLOCUS_FRAMES = 25,
  BLOCUS_FPS = 20; // animation en boucle : assets/manifestant/frame-001..025.webp
const AVION_VOL_W = 280,
  AVION_VOL_H = 118; // avion MEA ennemi (même ratio que le PNG) : le plus grand ennemi
const AVION_HAUT = 190; // hauteur (au-dessus du sol) du centre de l'avion ET des cafés aériens : il faut sauter haut pour les atteindre
const VITESSE_AVION = 125; // px/s, vers la gauche : au niveau du hummer
const BONUS_HAUT = AVION_HAUT; // hauteur du centre d'un bonus (café, billet), alignée sur l'avion : il faut sauter haut
const ECART_BONUS = [1500, 2700]; // distance entre deux bonus : rares et toujours isolés
const CHANCE_BILLET = 0.25; // part de billets parmi les bonus, le reste étant des cafés
const DEBUT_BONUS = 1500; // premier bonus
const ECART_OBSTACLES = [400, 700]; // distance min/max entre deux ennemis (points de croisement avec le joueur)
const DEBUT_OBSTACLES = 900; // premier ennemi, après un temps d'échauffement
const MARGE_BONUS = 90; // distance min entre un bonus et un ennemi
const MARGE_BONUS_AVION = [300, 420]; // zone sans bonus avant/après le point de croisement d'un avion : il ne doit jamais survoler un bonus à l'écran
const ZONE_LARGEUR = 1400; // largeur d'un quartier
const CHARBONS_INIT = 3; // vies (charbons du narguilé)
const DUREE_INVINCIBLE = 1.5; // secondes après un coup
const PX_PAR_METRE = 20; // le score est la distance parcourue en mètres
const DUREE_CAFE = 5; // secondes d'invincibilité (et de brillance) après un café
// Héros animé : frames assets/hero/frame-NNN.webp (course, 18-20 impulsion, 21-23 en l'air, 24-25 descente, 26-27 réception)
const HERO_FRAMES_COURSE = [0, 1, 2, 3, 4, 5, 6, 7];
const HERO_FRAMES = [...HERO_FRAMES_COURSE, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27],
  HERO_W = 58.2,
  HERO_H = 104; // taille du sprite en px de jeu (ratio 202:360) ; la hitbox est plus petite : le narguilé dépasse
const HERO_HITBOX_W = 36,
  HERO_HITBOX_H = 72;
const HERO_FPS_COURSE = 12; // images par seconde de la boucle de course
const HERO_DUREE_IMPULSION = 0.12; // secondes passées sur les frames 18-20 après le décollage
const HERO_DUREE_RECEPTION = 0.14; // secondes passées sur les frames 26-27 après l'atterrissage
const DELAI_REJOUER = 0.6; // secondes avant qu'un tap relance la partie depuis l'écran de fin

// Véhicules roulants : sprite (assets/<fichier>.webp, nez à droite), taille en px de jeu (= hitbox, ratio de l'image),
// vitesse vers la gauche et marge basse (pixels transparents sous les roues, à augmenter si le véhicule flotte)
// Un véhicule animé a `frames` et `fps` : ses images sont assets/<fichier>/frame-001..NNN.webp (en boucle)
// Tailles : scooter < taxi < van < bus ; vitesses : bus < van < hummer < taxi < scooter
const DEFS_VEHICULES = {
  scooter: { fichier: "scooter", w: 56, h: 57, v: 340, marge: 0 },
  taxi: { fichier: "taxi", w: 130, h: 50, v: 160, marge: 0 },
  hummer: { fichier: "hummer", w: 140, h: 62, v: 125, marge: 0 },
  van: { fichier: "vanette", w: 150, h: 76, v: 100, marge: 0 },
  bus: { fichier: "bus", w: 210, h: 92, v: 70, marge: 0, frames: 30, fps: 12 },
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
  {
    id: "zaytouna",
    nom: "Zaytouna Bay & Wadi Abou Jamil",
    ciel: ["#4a9fe0", "#dcecf7"],
    largeur: 4600,
    sections: [
      { nom: "Hôtel Phoenicia", fin: 1150 },
      { nom: "Zaytouna Bay", fin: 2250 },
      { nom: "Église Mar Elias", fin: 3250 },
      { nom: "Wadi Abou Jamil", fin: 4600 },
    ],
  },
  {
    id: "downtown",
    nom: "Downtown : Haifa, Music Hall & Souk",
    ciel: ["#8ec5ef", "#e2f1fb"],
    largeur: 7500,
    sections: [
      { nom: "Quartier de Haifa Wehbé", fin: 2150 },
      { nom: "Beirut Music Hall", fin: 4150 },
      { nom: "Arcades du Souk", fin: 5000 },
      { nom: "I ♥ Beirut", fin: 5700 },
      { nom: "Boutiques de luxe & cinéma", fin: 7500 },
    ],
  },
  {
    id: "centre",
    nom: "Centre-ville : de l'Étoile aux Martyrs",
    ciel: ["#3f8fe0", "#d8ebf8"],
    largeur: 7600,
    sections: [
      { nom: "Place de l'Étoile", fin: 1300 },
      { nom: "Le Parlement", fin: 2300 },
      { nom: "Saint-Georges orthodoxe", fin: 3200 },
      { nom: "Ruines romaines", fin: 3960 },
      { nom: "An-Nahar : Thawra !", fin: 5100 },
      { nom: "Place des Martyrs", fin: 6200 },
      { nom: "El Amine & Saint-Georges", fin: 7600 },
    ],
  },
  {
    id: "damas",
    nom: "Saifi, rue de Damas & rue Monot",
    ciel: ["#58a3e4", "#e6f1f8"],
    largeur: 9400,
    sections: [
      { nom: "Boulangerie Paul", fin: 1250 },
      { nom: "Saifi Village & Dermapro", fin: 2850 },
      { nom: "Église Saint-Grégoire", fin: 3650 },
      { nom: "L'Œuf, le cinéma éventré", fin: 4250 },
      { nom: "Falafels de la rue de Damas", fin: 4900 },
      { nom: "Cafés, narguilés & tawlé", fin: 6250 },
      { nom: "Falamanki", fin: 7200 },
      { nom: "Maison jaune & Sodeco", fin: 8200 },
      { nom: "Rue Monot", fin: 9400 },
    ],
  },
  {
    id: "achrafieh",
    nom: "Achrafieh : Sassine, ABC & Hanna Mitri",
    ciel: ["#5aa6e6", "#e8f2f8"],
    largeur: 7400,
    sections: [
      { nom: "Place Sassine", fin: 1900 },
      { nom: "ABC Achrafieh", fin: 3300 },
      { nom: "Château Musar", fin: 4400 },
      { nom: "Maison Frida", fin: 5500 },
      { nom: "Glacier Hanna Mitri", fin: 7400 },
    ],
  },
  {
    id: "marmkhael",
    nom: "Mar Mikhaël, la nuit",
    ciel: ["#0b1030", "#43306a"],
    nuit: true,
    largeur: 7900,
    sections: [
      { nom: "Rue d'Arménie", fin: 2180 },
      { nom: "Les escaliers peints", fin: 2800 },
      { nom: "Cafés & fêtards", fin: 4000 },
      { nom: "La station-service", fin: 5300 },
      { nom: "Les derniers bars", fin: 5900 },
      { nom: "Électricité du Liban", fin: 6800 },
      { nom: "Le port & le silo", fin: 7900 },
    ],
  },
  {
    id: "gemmayze",
    nom: "Gemmayzé & Sursock",
    ciel: ["#6fb2e8", "#fbe3c0"],
    largeur: 6800,
    sections: [
      { nom: "Mayrig & les restaurants", fin: 1100 },
      { nom: "Maisons & daraj", fin: 2850 },
      { nom: "Collège du Sacré-Cœur", fin: 3700 },
      { nom: "Maison Sursock", fin: 4280 },
      { nom: "Immeuble Sursock", fin: 4760 },
      { nom: "Musée Sursock", fin: 5600 },
      { nom: "Affaires étrangères", fin: 6800 },
    ],
  },
  {
    id: "teta",
    nom: "Chez Téta",
    ciel: ["#6fb2e8", "#fbe3c0"],
    largeur: 2200,
    sections: [
      { nom: "Immeuble Hochar", fin: 900 },
      { nom: "La maison de Téta", fin: 2200 },
    ],
  },
];

// Largeur par défaut = ZONE_LARGEUR ; x0 = position cumulée de chaque zone
ZONES.forEach((z) => (z.largeur = z.largeur || ZONE_LARGEUR));

let cumul = 0;

ZONES.forEach((z) => {
  z.x0 = cumul;
  cumul += z.largeur;
});

const FIN_MONDE = cumul;
const TETA_X = ZONES[ZONES.length - 1].x0 + 1500; // arrivée : sa fenêtre est un peu plus loin (zones/gemmayze/teta.js)
