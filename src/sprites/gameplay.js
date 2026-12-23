// Sprites des éléments de jeu (images détourées) : tasse de café, billet, véhicules, blocus avec manifestant.
// Le jeu charge les WebP générés depuis les PNG originaux par outils/webp.py.

// Tasse de café libanais (ratio d'origine ≈ 794x902)
png("cafe", "assets/cafe.webp", 26.67, 30);

// Billet de 1 dollar (ratio ≈ 1,68:1)
png("billet", "assets/dollar.webp", 54, 32);

// Scooter, taxi, hummer, vanette, bus (nez à droite) : tailles définies dans DEFS_VEHICULES
Object.entries(DEFS_VEHICULES).forEach(([nom, d]) => {
  if (!d.frames) return png(nom, `assets/${d.fichier}.webp`, d.w, d.h);
  for (let i = 1; i <= d.frames; i++)
    png(nom + i, `assets/${d.fichier}/frame-${String(i).padStart(3, "0")}.webp`, d.w, d.h);
});

// Manifestant animé (flammes, fumée, pancarte) devant un conteneur et des pneus en feu (PNG détouré, ratio ≈ 1,55:1)
for (let i = 1; i <= BLOCUS_FRAMES; i++)
  png("blocus" + i, `assets/manifestant/frame-${String(i).padStart(3, "0")}.webp`, BLOCUS_SPRITE_W, BLOCUS_SPRITE_H);

// Héros : frames (course, saut, vol, descente) de même cadre, pieds en bas du cadre
HERO_FRAMES.forEach((i) =>
  png(
    "hero" + i,
    `assets/hero/frame-${String(i).padStart(3, "0")}.webp`,
    HERO_W,
    HERO_H,
  ),
);
