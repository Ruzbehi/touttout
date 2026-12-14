// Entrées : un seul bouton de saut (Espace, ↑, clic ou tap), démarrage de la partie, son.

const TOUCHES_SAUT = ["Space", "ArrowUp", "KeyW"];
const sources = new Set(); // touches et pointeurs actuellement enfoncés

// Appui sur le bouton : démarre/relance la partie, ou demande un saut
function appuyer(source) {
  sources.add(source);
  appui.enfonce = true;
  demarrerAudio();
  if (etat === "titre" || ((etat === "perdu" || etat === "gagne") && temps - finT > DELAI_REJOUER))
    nouvellePartie();
  else if (etat === "jeu") appui.demande = TAMPON_SAUT;
}

function relacher(source) {
  sources.delete(source);
  appui.enfonce = sources.size > 0;
}

addEventListener("keydown", (e) => {
  if (TOUCHES_SAUT.includes(e.code)) e.preventDefault();
  if (e.code === "KeyM") basculerMuet();
  if (e.repeat) return;
  if (TOUCHES_SAUT.includes(e.code) || e.code === "Enter") appuyer(e.code);
});

addEventListener("keyup", (e) => relacher(e.code));

// Le coin haut droit du HUD (bouton son) ne déclenche pas de saut
function surBoutonSon(e) {
  const r = cv.getBoundingClientRect();
  return (
    ((e.clientX - r.left) / r.width) * LARGEUR > LARGEUR - 110 &&
    ((e.clientY - r.top) / r.height) * HAUTEUR < 44
  );
}

cv.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (surBoutonSon(e)) {
    demarrerAudio();
    basculerMuet();
    return;
  }
  cv.setPointerCapture(e.pointerId);
  appuyer("pointeur" + e.pointerId);
});

["pointerup", "pointercancel"].forEach((t) =>
  cv.addEventListener(t, (e) => relacher("pointeur" + e.pointerId)),
);

addEventListener("blur", () => {
  sources.clear();
  appui.enfonce = false;
});
