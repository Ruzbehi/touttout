// Logique de jeu : saut, défilement automatique, collisions, vies, zone courante.

// Position d'un ennemi qui avance vers la gauche à la vitesse v : il croise le joueur au point de rendez-vous o.x
// jx : position du héros (interpolée pour le rendu, réelle pour les collisions)
function xMobile(o, v, jx) {
  return o.x + ((o.x - jx) * v) / VITESSE_JOUEUR;
}

const xAvion = (a, jx = joueur.x) => xMobile(a, VITESSE_AVION, jx);
const xVoiture = (v, jx = joueur.x) => xMobile(v, v.v, jx);

const calculerCam = (x) => Math.max(0, Math.min(FIN_MONDE - LARGEUR, x - LARGEUR * 0.25));

// Un seul bouton : appui bref = petit saut, appui prolongé = saut plus haut et plus long
function gererSaut(dt) {
  const j = joueur;
  if (appui.demande > 0) appui.demande -= dt;
  if (appui.demande > 0 && j.auSol) {
    j.vy = -FORCE_SAUT;
    j.auSol = false;
    j.tAir = 0;
    j.maintien = 0;
    appui.demande = 0;
    bip(520, "square", 0.1);
  }
  if (j.auSol) return;
  j.maintien += dt;
  const gravite =
    appui.enfonce && j.vy < 0 && j.maintien < DUREE_MAX_MAINTIEN
      ? GRAVITE * FACTEUR_MAINTIEN
      : GRAVITE;
  j.vy += gravite * dt;
}

function deplacerJoueur(dt) {
  const j = joueur,
    sol = SOL_Y - j.h;
  j.x = Math.min(FIN_MONDE - j.w, j.x + VITESSE_JOUEUR * dt);
  j.y += j.vy * dt;
  if (j.y >= sol) {
    if (!j.auSol) {
      j.tSol = 0;
      j.tCourse = 0;
    }
    j.y = sol;
    j.vy = 0;
    j.auSol = true;
  }
  if (j.auSol) {
    j.tSol += dt;
    if (j.tSol >= HERO_DUREE_RECEPTION) j.tCourse += dt;
  } else j.tAir += dt;
}

function chevauche(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function perdreCharbon() {
  if (joueur.invincible > 0 || joueur.invincibleCafe > 0) return;
  joueur.charbons--;
  joueur.invincible = DUREE_INVINCIBLE;
  bip(110, "sawtooth", 0.3);
  if (joueur.charbons <= 0) {
    etat = "perdu";
    finT = temps;
  }
}

function checkCollisions() {
  const j = joueur,
    hb = { x: j.x + 4, y: j.y + 4, w: j.w - 8, h: j.h - 4 }; // hitbox clémente
  for (const b of bonus)
    if (!b.pris && Math.abs(b.x - (j.x + j.w / 2)) < 24 && Math.abs(b.y - (j.y + j.h / 2)) < 34) {
      b.pris = true;
      if (b.type === "cafe") {
        j.invincibleCafe = DUREE_CAFE;
        bip(880, "triangle", 0.15);
      } else {
        j.charbons = Math.min(CHARBONS_INIT, j.charbons + 1);
        bip(1175, "triangle", 0.25);
      }
    }
  for (const v of voitures)
    if (chevauche(hb, { x: xVoiture(v), y: SOL_Y - v.h, w: v.w, h: v.h })) perdreCharbon();
  for (const b of blocus)
    if (chevauche(hb, { x: b.x, y: SOL_Y - b.h, w: b.w, h: b.h })) perdreCharbon();
  for (const a of avions)
    if (chevauche(hb, { x: xAvion(a) - AVION_VOL_W * 0.4, y: a.y, w: AVION_VOL_W * 0.8, h: AVION_VOL_H }))
      perdreCharbon();
  if (etat === "jeu" && j.x > TETA_X - 50) {
    etat = "gagne";
    finT = temps;
    score += joueur.charbons * 50;
    joueur.invincible = joueur.invincibleCafe = 0; // plus de clignotement ni de halo sur l'écran d'arrivée
    bip(660, "triangle", 0.6);
  }
}

// Arrivé chez Téta en plein saut : le héros finit de retomber
function atterrir(dt) {
  const j = joueur,
    sol = SOL_Y - j.h;
  if (j.auSol) return void (j.tSol += dt);
  j.vy += GRAVITE * dt;
  j.y = Math.min(sol, j.y + j.vy * dt);
  if (j.y === sol) {
    j.vy = 0;
    j.auSol = true;
    j.tSol = 0;
    j.tCourse = 0;
  }
}

function update(dt) {
  temps += dt;
  if (etat === "gagne") return atterrir(dt);
  if (etat !== "jeu") return;
  gererSaut(dt);
  deplacerJoueur(dt);
  score = Math.max(0, Math.floor((joueur.x - 100) / PX_PAR_METRE));
  checkCollisions();
  if (joueur.invincible > 0) joueur.invincible -= dt;
  if (joueur.invincibleCafe > 0) joueur.invincibleCafe -= dt;
  cam = calculerCam(joueur.x);
}

function zoneCourante() {
  const x = joueur ? joueur.x : 0,
    i = ZONES.findIndex((z) => x < z.x0 + z.largeur);
  return i < 0 ? ZONES.length - 1 : i;
}

// Nom affiché dans le HUD : celui de la section (si la zone en a) ou de la zone
function nomZoneCourante() {
  const z = ZONES[zoneCourante()],
    s = z.sections && z.sections.find((s) => joueur.x < z.x0 + s.fin);
  return s ? s.nom : z.nom;
}
