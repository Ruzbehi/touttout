// Audio : oud synthétique (maqam Hijaz) et effets sonores.

let audio = null,
  maitre = null,
  muet = false,
  prochaineNote = 0,
  indexNote = 0;

const MAQAM_HIJAZ = [146.83, 155.56, 185.0, 196.0, 220.0, 233.08, 261.63, 293.66]; // Ré mi♭ fa♯ sol la si♭ do ré
const PULSE = 0.26; // secondes par temps

// [degré dans le maqam, durée en temps]
const MELODIE = [
  [0, 1],
  [1, 1],
  [2, 2],
  [1, 1],
  [0, 1],
  [1, 2],
  [2, 1],
  [3, 1],
  [4, 2],
  [3, 1],
  [2, 1],
  [1, 1],
  [2, 1],
  [1, 1],
  [0, 3],
  [4, 1],
  [5, 1],
  [6, 2],
  [5, 1],
  [4, 1],
  [3, 2],
  [2, 1],
  [3, 1],
  [4, 1],
  [3, 1],
  [2, 1],
  [1, 1],
  [0, 3],
];

// Démarre le contexte audio (nécessite un geste utilisateur)
function demarrerAudio() {
  if (audio) {
    audio.resume();
    return;
  }
  audio = new (window.AudioContext || window.webkitAudioContext)();
  maitre = audio.createGain();
  maitre.gain.value = muet ? 0 : 0.5;
  maitre.connect(audio.destination);
  prochaineNote = audio.currentTime + 0.1;
  setInterval(planifierMusique, 100);
}

function basculerMuet() {
  muet = !muet;
  if (maitre) maitre.gain.value = muet ? 0 : 0.5;
}

// Planifie les notes à l'avance pour un rythme stable
function planifierMusique() {
  while (prochaineNote < audio.currentTime + 0.3) {
    const [deg, d] = MELODIE[indexNote % MELODIE.length];
    if (indexNote % MELODIE.length === 0) jouerOud(73.42, prochaineNote, 4); // bourdon grave
    jouerOud(MAQAM_HIJAZ[deg], prochaineNote, d * PULSE);
    prochaineNote += d * PULSE;
    indexNote++;
  }
}

// Corde pincée : deux oscillateurs + filtre passe-bas qui se ferme
function jouerOud(freq, t, duree) {
  const f = audio.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.setValueAtTime(2200, t);
  f.frequency.exponentialRampToValueAtTime(400, t + duree * 1.5);
  const g = audio.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.28, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + duree * 1.8);
  [
    ["sawtooth", 0],
    ["triangle", 4],
  ].forEach(([type, detune]) => {
    const o = audio.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(f);
    o.start(t);
    o.stop(t + duree * 1.8 + 0.05);
  });
  f.connect(g);
  g.connect(maitre);
}

// Effets sonores courts
function bip(freq, type, duree) {
  if (!audio || muet) return;
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime;
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.15, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duree);
  o.connect(g);
  g.connect(maitre);
  o.start(t);
  o.stop(t + duree);
}
