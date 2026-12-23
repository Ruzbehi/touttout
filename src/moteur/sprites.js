// Chargeur de sprites : SVG rastérisés, PNG, mise à l'échelle nette, dessin avec ancre et calques de parallaxe.

// Pour passer au PNG plus tard : remplacer svg('nom', ...) par png('nom', 'assets/nom.png', w, h)
const ASSETS = {};

// Crée un sprite SVG (rastérisé en 3x, puis réduit proprement à l'affichage)
function svg(nom, w, h, contenu) {
  const img = new Image();
  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 3}" height="${h * 3}">${contenu}</svg>`,
    );
  ASSETS[nom] = { img, w, h };
}

// Sprite image (WebP) : on garde l'original pleine résolution
function png(nom, url, w, h) {
  const img = new Image();
  img.src = url;
  ASSETS[nom] = { img, w, h };
}

// Version pré-réduite par moitiés successives à la taille écran exacte (mise en cache)
const CACHE = {},
  PAD = 2; // PAD : marge transparente en pixels écran, pour des bords lisses en rotation

function versionNette(a, nom, ech) {
  const cw = Math.max(1, Math.round(a.w * ech * RES)),
    ch = Math.max(1, Math.round(a.h * ech * RES));
  const cle = nom + "@" + cw;
  if (CACHE[cle]) return CACHE[cle];
  let src = a.img,
    sw = src.naturalWidth || src.width,
    sh = src.naturalHeight || src.height;
  while (sw / 2 >= cw) {
    // réduction par moitiés
    const n = document.createElement("canvas");
    n.width = Math.round(sw / 2);
    n.height = Math.round(sh / 2);
    const g = n.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(src, 0, 0, n.width, n.height);
    src = n;
    sw = n.width;
    sh = n.height;
  }
  const fin = document.createElement("canvas");
  fin.width = cw + 2 * PAD;
  fin.height = ch + 2 * PAD;
  const g = fin.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(src, PAD, PAD, cw, ch);
  return (CACHE[cle] = fin);
}

// Dessine un sprite (ancre en unités du sprite, miroir = retournement horizontal)
function sprite(nom, x, y, ech = 1, angle = 0, ancreX = 0, ancreY = 0, miroir = false) {
  const a = ASSETS[nom];
  if (!a || !a.img.complete || !(a.img.naturalWidth || a.img.width)) return;
  const v = versionNette(a, nom, ech);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(miroir ? -1 : 1, 1);
  ctx.drawImage(
    v,
    -ancreX * ech - PAD / RES,
    -ancreY * ech - PAD / RES,
    v.width / RES,
    v.height / RES,
  );
  ctx.restore();
}

// Calque de parallaxe : k = 1 suit le monde, k < 1 défile plus lentement (plus loin)
function couche(k, dessiner) {
  ctx.save();
  ctx.translate(cam * (1 - k), 0);
  dessiner();
  ctx.restore();
}
