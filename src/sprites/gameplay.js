// Sprites des éléments de jeu (PNG détourés) : tasse de café, billet, véhicules, blocus avec manifestant.

// Tasse de café libanais (PNG détouré, ratio d'origine ≈ 794x902)
png("cafe", "assets/cafe.png", 26.67, 30);

// Billet de 1 dollar (PNG détouré, ratio ≈ 1,68:1)
png("billet", "assets/dollar.png", 54, 32);

// Scooter, taxi, hummer, vanette, bus (PNG détourés, nez à droite) : tailles définies dans DEFS_VEHICULES
Object.entries(DEFS_VEHICULES).forEach(([nom, d]) => png(nom, `assets/${d.fichier}.png`, d.w, d.h));

// Manifestant statique devant un conteneur et des pneus en feu (PNG détouré, ratio ≈ 1,55:1)
png("blocus", "assets/manifestant.png", 120, 78);

// Héros : frames (course, saut, vol, descente) de même cadre, pieds en bas du cadre
HERO_FRAMES.forEach((i) =>
  png("hero" + i, `assets/hero/frame-${String(i).padStart(3, "0")}.png`, HERO_W, HERO_H),
);
