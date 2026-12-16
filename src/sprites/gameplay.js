// Sprites des éléments de jeu (PNG détourés) : tasse de café, billet, véhicules, blocus avec manifestant.

// Tasse de café libanais (PNG détouré, ratio d'origine ≈ 794x902)
png("cafe", "assets/cafe.png", 26.67, 30);

// Billet de 1 dollar (PNG détouré, ratio ≈ 1,68:1)
png("billet", "assets/dollar.png", 54, 32);

// Scooter, taxi, hummer, vanette, bus (PNG détourés, nez à droite) : tailles définies dans DEFS_VEHICULES
Object.entries(DEFS_VEHICULES).forEach(([nom, d]) => {
  if (!d.frames) return png(nom, `assets/${d.fichier}.png`, d.w, d.h);
  for (let i = 1; i <= d.frames; i++)
    png(nom + i, `assets/${d.fichier}/frame-${String(i).padStart(3, "0")}.png`, d.w, d.h);
});

// Manifestant animé (flammes, fumée, pancarte) devant un conteneur et des pneus en feu (PNG détouré, ratio ≈ 1,55:1)
for (let i = 1; i <= BLOCUS_FRAMES; i++)
  png("blocus" + i, `assets/manifestant/frame-${String(i).padStart(3, "0")}.png`, BLOCUS_SPRITE_W, BLOCUS_SPRITE_H);

// Héros : frames (course, saut, vol, descente) de même cadre, pieds en bas du cadre
HERO_FRAMES.forEach((i) =>
  png(
    "hero" + i,
    `assets/hero/frame-${String(i).padStart(3, "0")}.png`,
    HERO_W,
    HERO_H,
  ),
);
