// Canvas, résolution interne et état global du jeu.

const cv = document.getElementById("jeu");
const ctx = cv.getContext("2d");

const RES = 2; // résolution interne : 2 = net sur écrans HD (3 pour Retina/4K)
cv.width = LARGEUR * RES;
cv.height = HAUTEUR * RES;

let etat = "titre"; // titre | jeu | perdu | gagne

let joueur,
  bonus,
  voitures,
  blocus,
  avions,
  cam,
  score,
  finT = 0, // instant de la fin de partie (pour ignorer les taps trop rapides)
  temps = 0;

// Bouton de saut unique (clavier, souris ou doigt) : enfoncé ou non, et appui récent à honorer
const appui = { enfonce: false, demande: 0 };
