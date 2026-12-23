// Canvas, résolution interne et état global du jeu.

const cv = document.getElementById("jeu");
const ctx = cv.getContext("2d");

// Résolution interne : 2 = net sur écrans HD. 1,5 sur écran tactile : le cache des sprites tient dans la mémoire
// canvas d'un téléphone (limitée sur iOS) et chaque image coûte moins à dessiner
const RES = matchMedia("(pointer: coarse)").matches ? 1.5 : 2;
cv.width = LARGEUR * RES;
cv.height = HAUTEUR * RES;

let etat = "chargement"; // chargement | titre | jeu | perdu | gagne

let joueur,
  bonus,
  voitures,
  blocus,
  avions,
  cam,
  xRendu = 0, // position du héros interpolée entre deux pas de simulation (rendu uniquement)
  yRendu = 0,
  score,
  finT = 0, // instant de la fin de partie (pour ignorer les taps trop rapides)
  temps = 0;

// Bouton de saut unique (clavier, souris ou doigt) : enfoncé ou non, et appui récent à honorer
const appui = { enfonce: false, demande: 0 };
