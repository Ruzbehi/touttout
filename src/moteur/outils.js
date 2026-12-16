// Outils de dessin partagés : aléatoire déterministe, rectangles et textes, parallaxe, brume, pose de sprites.

// Générateur pseudo-aléatoire déterministe (niveau identique à chaque partie)
function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fonction pseudo-aléatoire sans état, pour des étincelles stables d'une image à l'autre
const hachage = (i) => Math.abs(Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1;

// Arrondit à un pixel écran (et non à un pixel de jeu) : bords nets sans à-coups de 1 px de jeu
const aligner = (v) => Math.round(v * RES) / RES;

function rect(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}

function texte(t, x, y, taille = 16, c = "#fff", align = "left") {
  ctx.font = `bold ${taille}px sans-serif`;
  ctx.fillStyle = c;
  ctx.textAlign = align;
  ctx.fillText(t, x, y);
}

// Bande de parallaxe répétée sur tout l'écran (k < 1 : plus lent que le monde)
function bande(nom, k, y) {
  const a = ASSETS[nom];
  if (!a) return;
  for (let sx = -((cam * k) % a.w); sx < LARGEUR; sx += a.w) sprite(nom, cam + sx, y);
}

// Plan de parallaxe : défile à k × la vitesse de la caméra ; fn reçoit l'origine x du plan
function plan(x0, k, fn) {
  couche(k, () => fn(x0 * k));
}

// Voile de brume entre deux plans, pour accentuer la profondeur
function brume(alpha) {
  rect(cam, 0, LARGEUR, SOL_Y, `rgba(215,222,224,${alpha})`);
}

// Pose un sprite dont le bas touche la ligne y (nom, x gauche, y du sol)
function poser(nom, x, y, ech = 1) {
  sprite(nom, x, y - ASSETS[nom].h * ech, ech);
}

// Aligne des sprites bout à bout à partir de dx, pieds sur y ; renvoie la position de fin
function rangee(o, noms, dx, y, ech, ecart = 6) {
  noms.forEach((n) => {
    poser(n, o + dx, y, ech);
    dx += ASSETS[n].w * ech + ecart;
  });
  return dx;
}
