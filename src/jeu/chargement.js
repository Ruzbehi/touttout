// Chargement initial : attend toutes les images, puis dessine une fois le monde entier et les éléments de jeu
// pour que chaque sprite soit mis à l'échelle avant la première partie (plus rien n'est créé ni ne manque en jeu).

const ESSAIS_IMAGE = 3; // en cas d'échec réseau ; au-delà on joue sans l'image plutôt que de rester bloqué
const BUDGET_PRECHAUFFAGE = 30; // ms de dessin entre deux rafraîchissements de la barre
const PART_IMAGES = 0.6; // part de la barre consacrée au téléchargement, le reste à la préparation des quartiers

let progres = 0; // 0..1

function attendreImage(img) {
  return new Promise((fini) => {
    let essais = 1;
    const verifier = () => {
      if (img.naturalWidth) return fini();
      if (essais++ >= ESSAIS_IMAGE) return fini();
      img.onload = img.onerror = verifier;
      img.src = img.src; // relance le téléchargement
    };
    if (img.complete) verifier();
    else img.onload = img.onerror = verifier;
  });
}

function dessinerChargement() {
  ctx.setTransform(RES, 0, 0, RES, 0, 0);
  rect(0, 0, LARGEUR, HAUTEUR, "#1a1a40");
  texte("BEYROUTH JUMP", LARGEUR / 2, 220, 48, "#fff", "center");
  rect(LARGEUR / 2 - 200, 280, 400, 14, "#444");
  rect(LARGEUR / 2 - 200, 280, 400 * progres, 14, "#ffd54f");
  texte(`Chargement… ${Math.floor(progres * 100)} %`, LARGEUR / 2, 330, 18, "#ffe9a8", "center");
}

async function charger() {
  const noms = Object.keys(ASSETS),
    fichiers = noms.filter((n) => !ASSETS[n].img.src.startsWith("data:")); // les SVG sont embarqués
  let recus = 0;
  await Promise.all(
    noms.map(async (n) => {
      await attendreImage(ASSETS[n].img);
      if (fichiers.includes(n)) progres = (PART_IMAGES * ++recus) / fichiers.length;
    }),
  );

  const etapes = [() => fichiers.forEach((n) => sprite(n, 0, SOL_Y))]; // héros, véhicules, blocus, bonus
  const vues = [];
  for (let x = 0; x < FIN_MONDE; x += LARGEUR / 2) vues.push(x);
  // bords d'apparition et de disparition de chaque zone : certains lointains ne sont visibles que là
  ZONES.forEach((z) => vues.push(z.x0 - LARGEUR + 1, z.x0 + z.largeur - 1));
  vues
    .sort((a, b) => a - b)
    .forEach((x) =>
      etapes.push(() => {
        cam = Math.max(0, Math.min(x, FIN_MONDE - LARGEUR));
        ctx.translate(-cam, 0);
        dessinerMonde();
      }),
    );

  let debut = performance.now();
  for (let i = 0; i < etapes.length; i++) {
    ctx.save();
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    etapes[i]();
    ctx.restore();
    progres = PART_IMAGES + ((1 - PART_IMAGES) * (i + 1)) / etapes.length;
    if (performance.now() - debut > BUDGET_PRECHAUFFAGE) {
      dessinerChargement(); // recouvre le dessin de préparation avant l'affichage
      await new Promise(requestAnimationFrame);
      debut = performance.now();
    }
  }
  cam = 0;
  etat = "titre";
}
