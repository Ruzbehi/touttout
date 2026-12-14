// Registre des décors : chaque fichier de zones/ enregistre sa fonction (x0, L) sous l'id du quartier.
const DECORS = {};

// Dessine le décor propre au quartier (id défini dans ZONES)
function dessinerDecor(id, x0, L) {
  const decor = DECORS[id];
  if (decor) decor(x0, L);
}
