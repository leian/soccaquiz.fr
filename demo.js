'use strict';
// Quiz de présentation uniquement. Aucun moteur, réseau ou stockage.
const $ = id => document.getElementById(id);
const QUESTIONS = [
  { texte: 'Touche le noyau de la cellule.', zone: true, bonne: 'noyau',
    ok: 'Bonne réponse ! Le noyau est la grande zone ronde.',
    ko: 'Pas tout à fait : le noyau est la grande zone ronde, entourée en vert.' },
  { texte: 'Que fournissent les mitochondries, en orange, à la cellule ?', bonne: 'energie',
    choix: [['paroi', 'Une paroi rigide'], ['energie', 'De l’énergie'], ['lumiere', 'De la lumière']],
    ok: 'Bonne réponse ! Les mitochondries produisent l’énergie utilisable par la cellule.',
    ko: 'La bonne réponse est l’énergie : les mitochondries la rendent utilisable par la cellule.' },
  { texte: 'Vrai ou faux ? La membrane entoure la cellule.', bonne: 'vrai',
    choix: [['vrai', 'Vrai'], ['faux', 'Faux']],
    ok: 'Bonne réponse ! La membrane délimite la cellule et contrôle les échanges.',
    ko: 'C’est vrai : la membrane délimite la cellule et contrôle les échanges.' },
];
// Registre (AGENTS.md d'UNIVERSALQUIZ) : l'essai s'adresse à un élève, donc tutoiement ; la page autour vouvoie le parent.
// Titres du bilan selon le nombre de réussites : encourageants, mais fidèles au score.
const TITRES = [
  ['On reprend ensemble ?', 'Pas encore, on réessaie !', 'On apprend en rejouant !'],
  ['C’est un début !', 'Une de trouvée, on continue !', 'Premier pas réussi !', 'Ça commence à venir !',
    'Tu tiens une réponse !', 'Encore un petit effort !', 'On s’entraîne encore ?', 'On retente les autres ?'],
  ['Plus qu’une à revoir !', 'Tu y es presque !', 'Encore une et c’est gagné !'],
  ['Bravo, tout est réussi !'],
];
const zones = [...$('cell').querySelectorAll('[data-zone]')];
const reussies = new Set();
let serie = [], position = 0, repondu = false, dernierTitre = '';

function afficherQuestion() {
  const q = QUESTIONS[serie[position]];
  repondu = false;
  $('demo-final').hidden = true;
  $('demo-play').hidden = false;
  $('demo-step').textContent = `Question ${position + 1} / ${serie.length}`;
  $('demo-bar').style.width = `${position / serie.length * 100}%`;
  $('demo-titre').textContent = q.texte;
  for (const z of zones) {
    z.classList.remove('correct', 'wrong');
    if (q.zone) { z.setAttribute('role', 'button'); z.setAttribute('tabindex', '0'); }
    else { z.setAttribute('role', 'img'); z.removeAttribute('tabindex'); }
  }
  $('answers').hidden = !!q.zone;
  $('answers').replaceChildren(...(q.choix || []).map(([cle, texte]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.choice = cle;
    b.textContent = texte;
    b.addEventListener('click', () => repondre(cle));
    return b;
  }));
  $('demo-result').hidden = false;
  $('feedback').textContent = q.zone ? 'Touche la bonne zone sur le schéma.' : 'Choisis une réponse.';
  $('next').hidden = true;
  $('next').textContent = position + 1 < serie.length ? 'Question suivante' : 'Voir mon résultat';
}

function repondre(cle) {
  if (repondu) return;
  repondu = true;
  $('mascot-bravo').loading = $('mascot-courage').loading = 'eager'; // chargées dès la première réponse
  const numero = serie[position], q = QUESTIONS[numero], juste = cle === q.bonne;
  if (juste) reussies.add(numero);
  for (const el of q.zone ? zones : $('answers').children) {
    const valeur = q.zone ? el.dataset.zone : el.dataset.choice;
    if (valeur === q.bonne) el.classList.add('correct');
    else if (valeur === cle) el.classList.add('wrong');
    if (q.zone) { el.setAttribute('role', 'img'); el.removeAttribute('tabindex'); }
    else el.disabled = true;
  }
  $('demo-bar').style.width = `${(position + 1) / serie.length * 100}%`;
  $('feedback').textContent = juste ? q.ok : q.ko;
  $('next').hidden = false;
  $('next').focus({ preventScroll: true });
}

function afficherBilan() {
  const total = QUESTIONS.length, rates = total - reussies.size, parfait = !rates;
  $('demo-play').hidden = true;
  $('demo-final').hidden = false;
  $('demo-step').textContent = 'Quiz terminé';
  const titres = TITRES[reussies.size].filter(t => t !== dernierTitre || parfait); // jamais deux fois de suite le même
  $('final-title').textContent = dernierTitre = titres[Math.floor(Math.random() * titres.length)];
  $('final-text').textContent = `${reussies.size} / ${total} — ` + (parfait ? 'tu connais la cellule.' : rates > 1 ? `${rates} questions à rejouer.` : 'une question à rejouer.');
  $('mascot-bravo').hidden = !parfait;
  $('mascot-courage').hidden = parfait;
  $('review').replaceChildren(...QUESTIONS.map((q, i) => {
    const li = document.createElement('li'), etat = document.createElement('strong'), texte = document.createElement('span');
    li.className = reussies.has(i) ? 'done' : 'todo';
    etat.textContent = reussies.has(i) ? '✓ Réussie' : '↻ À rejouer';
    texte.textContent = q.texte;
    li.append(etat, texte);
    return li;
  }));
  $('replay').textContent = parfait ? 'Recommencer le quiz' : rates > 1 ? `Rejouer les ${rates} questions ratées` : 'Rejouer la question ratée';
  $('restart').hidden = parfait || rates === total;
}

function animerBilan() {
  const parfait = reussies.size === QUESTIONS.length;
  const mascotte = $(parfait ? 'mascot-bravo' : 'mascot-courage'), effet = parfait ? 'bravo-joue' : 'encourage';
  mascotte.classList.remove(effet);
  void mascotte.offsetWidth; // relance l'animation
  mascotte.classList.add(effet);
  const couleurs = ['#b3001b', '#e5ad4a', '#196d41', '#6d92d8', '#9570c8'];
  $('confetti').replaceChildren(...Array.from({ length: parfait ? 44 : 0 }, (_, i) => {
    const c = document.createElement('i');
    c.style.left = `${Math.random() * 100}%`;
    c.style.background = couleurs[i % couleurs.length];
    c.style.animationDelay = `${Math.random() * .9}s`;
    return c;
  }));
}

function jouer(numeros, focus = true) {
  serie = numeros;
  position = 0;
  afficherQuestion();
  if (focus) $('demo-titre').focus({ preventScroll: true });
}

// Hauteur constante : la page ne bouge pas d'une question à l'autre ni au bilan.
function fixerHauteur() {
  const scene = $('demo-stage'), dejaVues = [...reussies];
  const etat = { serie, position };
  if (repondu || position || !$('demo-final').hidden) { scene.style.minHeight = '0px'; return; } // partie en cours : hauteur libre
  scene.style.minHeight = '0px';
  let max = 0;
  serie = QUESTIONS.map((_, i) => i);
  for (position = 0; position < QUESTIONS.length; position++) {
    afficherQuestion();
    for (const message of [QUESTIONS[position].ok, QUESTIONS[position].ko]) {
      $('feedback').textContent = message;
      max = Math.max(max, scene.offsetHeight);
    }
  }
  reussies.clear();
  afficherBilan();
  for (const titre of TITRES.flat()) {
    $('final-title').textContent = titre;
    max = Math.max(max, scene.offsetHeight);
  }
  dernierTitre = '';
  dejaVues.forEach(i => reussies.add(i));
  ({ serie, position } = etat);
  afficherQuestion();
  scene.style.minHeight = `${max}px`;
}

for (const z of zones) {
  z.addEventListener('click', () => { if (z.hasAttribute('tabindex')) repondre(z.dataset.zone); });
  z.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && z.hasAttribute('tabindex')) { e.preventDefault(); repondre(z.dataset.zone); }
  });
}
$('next').addEventListener('click', () => {
  if (++position < serie.length) {
    afficherQuestion();
    $('demo-titre').focus({ preventScroll: true });
  } else {
    afficherBilan();
    animerBilan();
    $('final-title').focus({ preventScroll: true });
  }
});
$('replay').addEventListener('click', () => {
  const rates = QUESTIONS.map((_, i) => i).filter(i => !reussies.has(i));
  if (!rates.length) reussies.clear();
  jouer(rates.length ? rates : QUESTIONS.map((_, i) => i));
});
$('restart').addEventListener('click', () => { reussies.clear(); jouer(QUESTIONS.map((_, i) => i)); });

jouer(QUESTIONS.map((_, i) => i), false);
fixerHauteur();
let largeur = innerWidth;
addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; fixerHauteur(); } });
