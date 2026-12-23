// Entrées : un seul bouton de saut (Espace, ↑, clic ou tap), démarrage de la partie, son.

const TOUCHES_SAUT = ["Space", "ArrowUp", "KeyW"];
const sources = new Set(); // touches et pointeurs actuellement enfoncés

// Appui sur le bouton : démarre/relance la partie, ou demande un saut
function appuyer(source) {
  sources.add(source);
  appui.enfonce = true;
  demarrerAudio();
  if (etat === "titre" || ((etat === "perdu" || etat === "gagne") && temps - finT > DELAI_REJOUER))
    nouvellePartie();
  else if (etat === "jeu") appui.demande = TAMPON_SAUT;
}

function relacher(source) {
  sources.delete(source);
  appui.enfonce = sources.size > 0;
}

const boutonSon = document.getElementById("bouton-son");
const boutonPlein = document.getElementById("bouton-plein");

function basculerSon() {
  demarrerAudio();
  basculerMuet();
  boutonSon.classList.toggle("muet", muet);
  boutonSon.setAttribute("aria-pressed", muet);
}

addEventListener("keydown", (e) => {
  if (e.code === "KeyM" && !e.repeat) basculerSon();
  if (e.target.closest?.("button")) return; // Espace / Entrée actionnent alors le bouton
  if (TOUCHES_SAUT.includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  if (TOUCHES_SAUT.includes(e.code) || e.code === "Enter") appuyer(e.code);
});

addEventListener("keyup", (e) => relacher(e.code));

cv.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  cv.setPointerCapture(e.pointerId);
  appuyer("pointeur" + e.pointerId);
});

["pointerup", "pointercancel"].forEach((t) =>
  cv.addEventListener(t, (e) => relacher("pointeur" + e.pointerId)),
);

addEventListener("blur", () => {
  sources.clear();
  appui.enfonce = false;
});

// Appui long sur mobile : annuler le toucher empêche la sélection, la loupe, le menu et la vibration qui les accompagne
document.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
addEventListener("contextmenu", (e) => e.preventDefault());

// Plein écran. Safari sur iPhone n'a pas l'API : seul un lancement depuis l'écran d'accueil le permet
const racine = document.documentElement;
const demanderPlein = racine.requestFullscreen || racine.webkitRequestFullscreen;
const enPlein = () => document.fullscreenElement || document.webkitFullscreenElement;
const depuisAccueil =
  navigator.standalone || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
let pleinAuto = true; // au premier toucher du jeu seulement : ensuite le joueur décide avec le bouton

function entrerPlein() {
  if (!demanderPlein || depuisAccueil || enPlein()) return;
  Promise.resolve(demanderPlein.call(racine))
    .then(() => screen.orientation?.lock?.("landscape"))
    .catch(() => {}); // refus du navigateur, ou orientation non verrouillable
}

function basculerPlein() {
  pleinAuto = false;
  if (enPlein()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else if (demanderPlein) entrerPlein();
  else alert("Pour jouer en plein écran : Partager, puis « Sur l'écran d'accueil ».");
}

// Au doigt, les navigateurs n'autorisent le son et le plein écran qu'au relâchement
cv.addEventListener("pointerup", (e) => {
  if (e.pointerType === "mouse") return;
  demarrerAudio();
  if (pleinAuto) entrerPlein();
  pleinAuto = false;
});

// pointerup et non click : touchstart étant annulé, le doigt ne produit pas de clic
function surAppui(bouton, action) {
  bouton.addEventListener("pointerdown", (e) => e.preventDefault()); // ne prend pas le focus clavier
  bouton.addEventListener("pointerup", (e) => e.button === 0 && action());
  bouton.addEventListener("click", (e) => e.detail === 0 && action()); // activation au clavier
}

surAppui(boutonSon, basculerSon);
surAppui(boutonPlein, basculerPlein);
boutonPlein.hidden = depuisAccueil || !matchMedia("(pointer: coarse)").matches;
