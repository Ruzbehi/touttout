// Quartier 4 : Raouché, Luna Park, phare de Manara et Corniche (la mer reste toujours en fond).

// Position (dans un plan de parallaxe k) d'un objet qui apparaît à l'écran en x = sx quand le joueur est à la distance xr du début de la zone
const placerPlan = (k, xr, sx = 560) => sx + k * (xr - 384);

// Promenade pavée de la Corniche, avec sa bande centrale plus sombre
function dessinerPromenade(x0, L) {
  const t = SOL_Y - 34;
  rect(x0, t, L, SOL_Y - t, "#d3cdbd");
  for (let sx = x0; sx < x0 + L; sx += 60) rect(sx, t, 1, SOL_Y - t, "rgba(0,0,0,0.08)");
  rect(x0, t + 17, L, 1, "rgba(0,0,0,0.08)");
  rect(x0, SOL_Y - 14, L, 5, "#bdb6a4");
  rect(x0, t, L, 3, "#ebe6d6");
}

// Raouché, Luna Park, phare de Manara puis Corniche (réglé pour L = 4200) : la mer reste toujours en fond
function dessinerCorniche(x0, L) {
  if (typeof ASSETS === "undefined") return; // sprites non chargés
  const t = SOL_Y - 34,
    H = CORN_HORIZON,
    visible = (x, w) => x + w > cam && x < cam + LARGEUR;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, L, SOL_Y);
  ctx.clip(); // pas de débordement sur les zones voisines

  // Ciel : nuages, lueur du couchant et soleil bas
  bande("nuage", 0.1, 50);
  bande("nuage", 0.2, 115);
  const lueur = ctx.createLinearGradient(0, H - 150, 0, H);
  lueur.addColorStop(0, "rgba(255,150,70,0)");
  lueur.addColorStop(1, "rgba(255,160,80,0.5)");
  ctx.fillStyle = lueur;
  ctx.fillRect(x0, H - 150, L, 150);
  const soleil = (o) => o + placerPlan(0.15, 650, 640);
  plan(x0, 0.15, (o) => {
    const sx = soleil(o),
      halo = ctx.createRadialGradient(sx, H - 34, 10, sx, H - 34, 150);
    halo.addColorStop(0, "rgba(255,225,150,0.9)");
    halo.addColorStop(1, "rgba(255,160,80,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(sx - 150, H - 190, 300, 190);
    ctx.fillStyle = "#fff4c2";
    ctx.beginPath();
    ctx.arc(sx, H - 34, 28, 0, 7);
    ctx.fill();
  });

  // Mer : dégradé, reflets du soleil, étincelles
  const mer = ctx.createLinearGradient(0, H, 0, t);
  mer.addColorStop(0, "#2a68a8");
  mer.addColorStop(0.5, "#2f8cbc");
  mer.addColorStop(1, "#45b7c4");
  ctx.fillStyle = mer;
  ctx.fillRect(x0, H, L, t - H);
  rect(x0, H - 1, L, 2, "rgba(255,230,190,0.6)");
  plan(x0, 0.15, (o) => {
    const sx = soleil(o);
    for (let j = 0; j < 14; j++) {
      const w = 70 - j * 3 + Math.sin(temps * 2 + j) * 6;
      rect(sx - w / 2, H + 4 + j * 13, w, 3, `rgba(255,214,140,${0.5 - j * 0.03})`);
    }
  });
  etincelles(0.3, 70, H + 6, t - 50, 0.6);
  NAGEURS.forEach((n) => dessinerNageur(n, x0));

  // Raouché : bateaux à moteur, puis les deux rochers (avec arche) et la volée d'oiseaux
  plan(x0, 0.6, (o) => BATEAUX.forEach((b) => dessinerBateau(b, o)));
  plan(x0, 0.55, (o) => {
    const grand = o + placerPlan(0.55, 650, 330) - 140,
      fin = o + placerPlan(0.55, 650, 650) - 47;
    [
      [grand + 140, 150],
      [fin + 47, 70],
    ].forEach(([cx, rx]) => {
      ctx.fillStyle = "rgba(10,50,80,0.3)";
      ctx.beginPath();
      ctx.ellipse(cx, 386, rx, 9, 0, 0, 7);
      ctx.fill();
    });
    poser("rocheRaouche", grand, 384, 0.7);
    poser("rocheRaouche2", fin, 384, 0.72);
    ctx.strokeStyle = `rgba(255,255,255,${0.5 + 0.25 * Math.sin(temps * 2)})`;
    ctx.lineWidth = 2;
    [
      [grand + 140, 140],
      [fin + 47, 52],
    ].forEach(([cx, rx]) => {
      ctx.beginPath();
      ctx.ellipse(cx, 381, rx, 6, 0, 0, 7);
      ctx.stroke();
    });
    dessinerOiseaux(o + placerPlan(0.55, 650, 380), 175);
  });
  brume(0.1);

  // Bord de mer : rochers avec écume, puis garde-corps blanc
  for (let dx = 0; dx < L; dx += 400)
    if (visible(x0 + dx, 400)) poser("rochers", x0 + dx, t + 4, 1);
  for (let dx = 0; dx < L; dx += 120) if (visible(x0 + dx, 120)) poser("gardeCorps", x0 + dx, t, 1);

  // Luna Park (0.75) : arche, grande roue, bâtiment, stands et chaises volantes
  plan(x0, 0.75, (o) => {
    const roue = o + placerPlan(0.75, 1650);
    poser("archeLuna", o + placerPlan(0.75, 1130) - 200, t, 1);
    dessinerGrandeRoue(roue, t - 175, 125, t, temps * 0.12);
    poser("lunaBatiment", roue - 330, t, 1);
    poser("standBallons", roue + 190, t, 0.9);
    dessinerChaises(roue + 380, t, 150, temps * 1.1);
    poser("standPopcorn", roue + 560, t, 0.9);
  });

  // Phare de Manara (0.85)
  plan(x0, 0.85, (o) => poser("phareManara", o + placerPlan(0.85, 2400) - 52, t, 0.8));
  brume(0.05);

  // Palmiers (0.92) : rares à Raouché, plus serrés le long de la Corniche
  plan(x0, 0.92, (o) => {
    for (let xr = 200, i = 0; xr < L; i++) {
      const dx = placerPlan(0.92, xr, 480),
        sx = dx - 0.92 * (cam - x0),
        haut = i % 3 !== 1;
      if (sx > -150 && sx < LARGEUR + 20)
        poser(haut ? "washingtonia" : "palmier", o + dx, t, haut ? 0.8 + (i % 2) * 0.15 : 0.75);
      xr += (xr < 1050 ? 320 : xr < 2000 ? 250 : 140) + ((i * 37) % 60);
    }
  });

  // Promenade, lampadaires, bancs, balles et population
  dessinerPromenade(x0, L);
  for (let xr = 250; xr < L; xr += 380)
    if (visible(x0 + xr, 60)) poser("lampeCorniche", x0 + xr, t + 10, 0.9);
  [2950, 3500, 3900].forEach((xr) => poser("banc", x0 + xr, t + 14, 0.8));
  [3100, 2300].forEach((xr) => poser("poubelle", x0 + xr, t + 14, 1));
  BALLES_ENFANTS.forEach((b) => dessinerBalle(b, x0));
  FOULE_CORNICHE.forEach((p) => dessinerPassant(p, x0));
  ctx.restore();
}

DECORS.corniche = dessinerCorniche;
