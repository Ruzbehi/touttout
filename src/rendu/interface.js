// Interface : HUD, écran titre et écran de fin.

function dessinerHUD() {
  rect(0, 0, LARGEUR, 44, "rgba(0,0,0,0.55)");
  texte(`Score : ${score} m`, 16, 28, 20, "#ffd54f");
  texte("Charbons :", 180, 28, 18, "#fff");
  for (let k = 0; k < CHARBONS_INIT; k++) {
    ctx.fillStyle = k < joueur.charbons ? "#ff5722" : "#444";
    ctx.beginPath();
    ctx.arc(300 + k * 26, 22, 9, 0, 7);
    ctx.fill();
  }
  texte(nomZoneCourante(), LARGEUR / 2 + 60, 28, 18, "#fff");
  if (joueur.invincibleCafe > 0) {
    rect(10, 52, 190, 28, "rgba(0,0,0,0.55)");
    texte(`Invincible : ${joueur.invincibleCafe.toFixed(1)} s`, 20, 72, 18, "#ffe082");
  }
  // Barre de progression vers Téta
  rect(LARGEUR - 170, 18, 140, 8, "#555");
  rect(LARGEUR - 170, 18, 140 * Math.min(1, joueur.x / TETA_X), 8, "#8bc34a");
  texte(muet ? "Son : OFF" : "Son : ON", LARGEUR - 16, 38, 11, "#bbb", "right"); // zone tactile (voir entrees.js)
}

function dessinerTitre() {
  const g = ctx.createLinearGradient(0, 0, 0, HAUTEUR);
  g.addColorStop(0, "#1a1a40");
  g.addColorStop(1, "#c9a227");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, LARGEUR, HAUTEUR);
  texte("BEYROUTH JUMP", LARGEUR / 2, 170, 64, "#fff", "center");
  texte("De l'aéroport jusqu'au taboulé de Téta", LARGEUR / 2, 220, 22, "#ffe9a8", "center");
  texte(
    "Tap / clic / Espace : sauter   |   appui court = petit saut, appui long = grand saut",
    LARGEUR / 2,
    320,
    17,
    "#fff",
    "center",
  );
  texte(
    "Saute par-dessus les véhicules et les manifestants : le score est la distance parcourue",
    LARGEUR / 2,
    350,
    18,
    "#fff",
    "center",
  );
  texte("Attention aux avions MEA : ne saute pas sous eux !", LARGEUR / 2, 378, 18, "#fff", "center");
  texte(
    "En haut : un café = 5 s d'invincibilité, un billet de 1 $ = un charbon en plus",
    LARGEUR / 2,
    406,
    18,
    "#ffe082",
    "center",
  );
  if (Math.floor(temps * 2) % 2)
    texte("Tape ou appuie sur Espace", LARGEUR / 2, 440, 26, "#ffd54f", "center");
}

function dessinerFin() {
  const rejouer = "Tape ou appuie sur Espace pour rejouer";
  if (etat === "gagne") {
    // bandeaux en haut et en bas seulement : Téta reste visible à sa fenêtre
    rect(0, 44, LARGEUR, 88, "rgba(0,0,0,0.65)");
    texte("Sahtein ! Téta est fière de toi", LARGEUR / 2, 84, 34, "#8bc34a", "center");
    texte(`Score final : ${score}`, LARGEUR / 2, 118, 22, "#ffd54f", "center");
    rect(0, HAUTEUR - 46, LARGEUR, 46, "rgba(0,0,0,0.65)");
    texte(rejouer, LARGEUR / 2, HAUTEUR - 17, 20, "#fff", "center");
    return;
  }
  rect(0, 0, LARGEUR, HAUTEUR, "rgba(0,0,0,0.65)");
  texte("Plus de charbons… le narguilé est éteint", LARGEUR / 2, 220, 38, "#ff7043", "center");
  texte(`Score final : ${score}`, LARGEUR / 2, 275, 26, "#ffd54f", "center");
  texte(rejouer, LARGEUR / 2, 340, 20, "#fff", "center");
}
