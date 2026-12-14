// Logique de jeu : entrées, déplacements, collisions, vies, zone courante.

function gererEntrees() {
  const g = touches.ArrowLeft || touches.KeyA,
    d = touches.ArrowRight || touches.KeyD;
  joueur.vx = ((d ? 1 : 0) - (g ? 1 : 0)) * VITESSE_JOUEUR;
  if (joueur.vx) joueur.dir = Math.sign(joueur.vx);
  if ((touches.Space || touches.ArrowUp) && joueur.auSol) {
    joueur.vy = -FORCE_SAUT;
    joueur.auSol = false;
    bip(520, "square", 0.1);
  }
}

// Déplacement + collisions AABB séparées par axe
function deplacerJoueur(dt) {
  const j = joueur;
  j.vy += GRAVITE * dt;
  j.x += j.vx * dt;
  j.x = Math.max(0, Math.min(FIN_MONDE - j.w, j.x));
  for (const p of plateformes)
    if (chevauche(j, p)) {
      if (j.vx > 0) j.x = p.x - j.w;
      else if (j.vx < 0) j.x = p.x + p.w;
    }
  j.y += j.vy * dt;
  j.auSol = false;
  for (const p of plateformes)
    if (chevauche(j, p)) {
      if (j.vy > 0) {
        j.y = p.y - j.h;
        j.auSol = true;
      } else j.y = p.y + p.h;
      j.vy = 0;
    }
}

function chevauche(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function deplacerEnnemis(dt) {
  for (const v of voitures) {
    v.x += v.dir * v.v * dt;
    if (v.x < v.min) {
      v.x = v.min;
      v.dir = 1;
    }
    if (v.x + v.w > v.max) {
      v.x = v.max - v.w;
      v.dir = -1;
    }
  }
  for (const b of blocus) {
    b.t += dt;
    if (b.t > DELAI_FEU_ARTIFICE) {
      // tir d'une fusée
      b.t = 0;
      feux.push({
        x: b.x + b.w / 2,
        y: SOL_Y - b.h,
        vx: (Math.random() - 0.5) * 260,
        vy: -520,
        vie: 1.3,
        w: 12,
        h: 12,
      });
      bip(200, "sawtooth", 0.15);
    }
  }
  for (const f of feux) {
    f.vy += GRAVITE * 0.35 * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.vie -= dt;
  }
  feux = feux.filter((f) => f.vie > 0);
}

function perdreCharbon(sourceX) {
  if (joueur.invincible > 0) return;
  joueur.charbons--;
  joueur.invincible = DUREE_INVINCIBLE;
  joueur.vy = -450;
  joueur.x += joueur.x < sourceX ? -50 : 50;
  bip(110, "sawtooth", 0.3);
  if (joueur.charbons <= 0) etat = "perdu";
}

function checkCollisions() {
  const j = joueur,
    hb = { x: j.x + 4, y: j.y + 4, w: j.w - 8, h: j.h - 4 }; // hitbox clémente
  for (const c of cafes)
    if (!c.pris && Math.abs(c.x - (j.x + j.w / 2)) < 24 && Math.abs(c.y - (j.y + j.h / 2)) < 34) {
      c.pris = true;
      score += POINTS_CAFE;
      bip(880, "triangle", 0.15);
    }
  for (const v of voitures)
    if (chevauche(hb, { x: v.x, y: SOL_Y - v.h, w: v.w, h: v.h })) perdreCharbon(v.x + v.w / 2);
  for (const b of blocus)
    if (chevauche(hb, { x: b.x, y: SOL_Y - b.h - 10, w: b.w, h: b.h + 10 }))
      perdreCharbon(b.x + b.w / 2);
  for (const f of feux)
    if (chevauche(hb, f)) {
      f.vie = 0;
      perdreCharbon(f.x);
    }
  if (j.x > TETA_X - 50) {
    etat = "gagne";
    score += joueur.charbons * 50;
    bip(660, "triangle", 0.6);
  }
}

function update(dt) {
  temps += dt;
  if (etat !== "jeu") return;
  gererEntrees();
  deplacerJoueur(dt);
  deplacerEnnemis(dt);
  checkCollisions();
  if (joueur.invincible > 0) joueur.invincible -= dt;
  cam = Math.max(0, Math.min(FIN_MONDE - LARGEUR, joueur.x - LARGEUR * 0.4));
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
