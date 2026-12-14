// Canvas, résolution interne et état global du jeu.

const cv = document.getElementById("jeu");
const ctx = cv.getContext("2d");

const RES = 2; // résolution interne : 2 = net sur écrans HD (3 pour Retina/4K)
cv.width = LARGEUR * RES;
cv.height = HAUTEUR * RES;

let etat = "titre"; // titre | jeu | perdu | gagne

let joueur,
  plateformes,
  cafes,
  voitures,
  blocus,
  feux,
  cam,
  score,
  temps = 0;

const touches = {};
