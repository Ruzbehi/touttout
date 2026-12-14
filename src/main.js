// Boucle principale.

let dernier = 0;

function boucle(t) {
  const dt = Math.min((t - dernier) / 1000, 0.05); // plafonné pour éviter les sauts après un onglet inactif
  dernier = t;
  update(dt);
  draw();
  requestAnimationFrame(boucle);
}

requestAnimationFrame((t) => {
  dernier = t;
  boucle(t);
});
