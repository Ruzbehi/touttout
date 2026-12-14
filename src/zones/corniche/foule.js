// Population de la Corniche : enfants, promeneurs, joggeurs, pêcheurs.

// Population de la zone, du début (Raouché) à la fin (Corniche) ; dx = distance depuis le début de la zone
const FOULE_CORNICHE = (() => {
  const r = mulberry32(1982),
    f = (o) => figurant(r, o),
    foule = [],
    ballons = ["#e53935", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00"];
  // Raouché : promeneurs et deux pêcheurs
  [220, 410, 640, 930].forEach((dx, i) =>
    foule.push(f({ dx, amp: 40 + r() * 70, vit: 14 + r() * 8, type: i % 5 })),
  );
  [520, 860].forEach((dx) => foule.push(f({ dx, type: 7, dir: 1 })));
  // Luna Park : enfants qui courent, sautent et jouent à la balle, parents qui surveillent
  for (let i = 0; i < 11; i++) {
    const bondit = i % 3 === 0;
    foule.push(
      f({
        type: 5,
        dx: 1110 + i * 82 + r() * 40,
        amp: bondit ? 0 : 25 + r() * 45,
        vit: 26 + r() * 18,
        cad: 9,
        saut: bondit ? 10 + r() * 8 : 0,
        ballon: i % 4 === 1 ? ballons[i % 6] : null,
        dir: i % 2 ? 1 : -1,
      }),
    );
  }
  BALLES_ENFANTS.forEach((b) => {
    foule.push(f({ type: 5, dx: b.x1, dir: 1 }), f({ type: 5, dx: b.x2, dir: -1 }));
  });
  [1250, 1560, 1960].forEach((dx, i) =>
    foule.push(f({ dx, amp: 20 + r() * 30, vit: 12, type: [2, 3, 1][i] })),
  );
  // Manara et Corniche : joggeurs, pêcheurs, promeneurs
  for (let i = 0; i < 8; i++)
    foule.push(
      f({
        type: 6,
        dx: 2100 + i * 260 + r() * 80,
        amp: 150 + r() * 160,
        vit: 60 + r() * 20,
        cad: 12,
        bas: "#1b2631",
      }),
    );
  [2250, 2640, 3000, 3320, 3680, 4020].forEach((dx) => foule.push(f({ dx, type: 7, dir: 1 })));
  for (let i = 0; i < 9; i++)
    foule.push(
      f({ dx: 2080 + i * 235 + r() * 60, amp: 50 + r() * 70, vit: 14 + r() * 10, type: i % 5 }),
    );
  return foule;
})();
