// Clavier : touches enfoncées, démarrage de la partie, son.

addEventListener("keydown", (e) => {
  touches[e.code] = true;
  if (["Space", "ArrowLeft", "ArrowRight", "ArrowUp"].includes(e.code)) e.preventDefault();
  if (e.code === "KeyM") basculerMuet();
  if ((e.code === "Enter" || e.code === "Space") && etat !== "jeu") {
    demarrerAudio();
    nouvellePartie();
  }
});

addEventListener("keyup", (e) => (touches[e.code] = false));
