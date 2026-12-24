'use strict';
// Quiz de présentation uniquement. Aucun moteur, réseau ou stockage.
const $ = id => document.getElementById(id);
const QUIZ = {
  cellule: { sujet: 'Sciences · La cellule', schema: 'cell', bravo: 'tu connais la cellule.', questions: [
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
  ] },
  anglais: { sujet: 'Anglais · Le ballon', schema: 'schema-anglais', bravo: 'ton oreille est au point.', questions: [
    { texte: 'Écoute, puis touche le bon dessin.', zone: true, bonne: 'under', dire: 'The ball is under the table.',
      ok: 'Bonne réponse ! « Under » veut dire « sous » : le ballon est sous la table.',
      ko: 'La phrase était « The ball is under the table ». « Under » veut dire « sous » : dessin B.' },
    { texte: 'Complète : « The ball is … the table. »', schema: 'schema-derriere', bonne: 'behind',
      choix: [['on', 'on'], ['behind', 'behind'], ['under', 'under']],
      ok: 'Bonne réponse ! « Behind » veut dire « derrière ».',
      ko: 'La bonne réponse est « behind », derrière. « On » veut dire « sur » et « under », « sous ».' },
    { texte: 'Écoute la question. Que réponds-tu ?', schema: 'schema-ballon', bonne: 'red', dire: 'What colour is the ball?',
      choix: [['table', 'It’s on the table.'], ['yes', 'Yes, it is.'], ['red', 'It’s red.']],
      ok: 'Bonne réponse ! « What colour…? » demande la couleur : le ballon est rouge.',
      ko: 'La question était « What colour is the ball? » : on demande la couleur, donc « It’s red ».' },
  ] },
  france: { sujet: 'Géographie · France', schema: 'schema-france', bravo: 'la France n’a plus de secret pour toi.', questions: [
    { texte: 'Une île est française six mois, puis espagnole six mois. Où est-elle ?', zone: true, bonne: 'bidassoa',
      ok: 'Bonne réponse ! L’île des Faisans, sur un fleuve frontière, change de pays deux fois par an.',
      ko: 'C’est le point C : l’île des Faisans, sur un fleuve entre la France et l’Espagne.' },
    { texte: 'En rouge, la plus longue frontière terrestre de la France. Avec quel pays ?', schema: 'schema-guyane', bonne: 'bresil',
      choix: [['suriname', 'Le Suriname'], ['bresil', 'Le Brésil'], ['argentine', 'L’Argentine']],
      ok: 'Bonne réponse ! La Guyane touche le Brésil sur environ 730 km, plus que la frontière espagnole.',
      ko: 'C’est le Brésil ! La Guyane le touche sur environ 730 km, plus que la frontière espagnole.' },
    { texte: 'Vrai ou faux ? La France a plus de fuseaux horaires que la Russie.', schema: 'schema-monde', bonne: 'vrai',
      choix: [['vrai', 'Vrai'], ['faux', 'Faux']],
      ok: 'Bonne réponse ! Avec ses terres lointaines, la France en compte 12, contre 11 pour la Russie.',
      ko: 'C’est vrai : avec ses terres lointaines, la France en compte 12, contre 11 pour la Russie.' },
  ] },
};
let quiz = QUIZ.cellule, QUESTIONS = quiz.questions;
// Registre (AGENTS.md d'UNIVERSALQUIZ) : l'essai s'adresse à un élève, donc tutoiement ; la page autour vouvoie le parent.
// Titres du bilan selon le nombre de réussites : encourageants, mais fidèles au score.
const TITRES = [
  ['On reprend ensemble ?', 'Pas encore, on réessaie !', 'On apprend en rejouant !'],
  ['C’est un début !', 'Une de trouvée, on continue !', 'Premier pas réussi !', 'Ça commence à venir !',
    'Tu tiens une réponse !', 'Encore un petit effort !', 'On s’entraîne encore ?', 'On retente les autres ?'],
  ['Plus qu’une à revoir !', 'Tu y es presque !', 'Encore une et c’est gagné !'],
  ['Bravo, tout est réussi !'],
];
const zonesDe = q => [...$(q.schema).querySelectorAll('[data-zone]')];
let zones = zonesDe(quiz);
const reussies = new Set();
let serie = [], position = 0, repondu = false, dernierTitre = '';

// Écoute : voix anglaise de l'appareil, de préférence locale ; sans elle, la phrase s'affiche.
const voixDispo = () => 'speechSynthesis' in window ? speechSynthesis.getVoices() : [];
function voixAnglaise() {
  const l = v => v.lang.replace('_', '-').toLowerCase(), en = voixDispo().filter(v => l(v).startsWith('en'));
  return en.find(v => l(v) === 'en-gb' && v.localService) || en.find(v => v.localService) || en[0];
}
const taire = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };
function montrerPhrase() { $('phrase').hidden = false; $('lire').hidden = true; }
function ecouter() {
  taire();
  const voix = voixAnglaise();
  if (!voix) montrerPhrase();
  if (!('speechSynthesis' in window) || (!voix && voixDispo().length)) return; // jamais une voix française pour de l'anglais
  const u = new SpeechSynthesisUtterance(QUESTIONS[serie[position]].dire);
  u.lang = 'en-GB'; u.rate = .85;
  if (voix) u.voice = voix;
  u.onerror = e => { if (!['canceled', 'interrupted'].includes(e.error)) montrerPhrase(); };
  speechSynthesis.speak(u);
}
voixDispo(); // lance le chargement des voix

function choisirQuiz(cle) {
  quiz = QUIZ[cle];
  QUESTIONS = quiz.questions;
  zones = zonesDe(quiz);
  $('demo-sujet').textContent = quiz.sujet;
  for (const b of $('demo-choix').children) b.setAttribute('aria-pressed', b.dataset.quiz === cle);
}

function afficherQuestion() {
  const q = QUESTIONS[serie[position]];
  repondu = false;
  taire();
  for (const s of document.querySelectorAll('.cell')) s.toggleAttribute('hidden', s.id !== (q.schema || quiz.schema)); // chaque question a son image
  $('ecoute').hidden = !q.dire;
  $('phrase').textContent = q.dire || '';
  $('phrase').hidden = true;
  $('lire').hidden = false;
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
  $('feedback').textContent = q.zone ? 'Touche la bonne zone sur l’image.' : 'Choisis une réponse.';
  $('next').hidden = true;
  $('next').textContent = position + 1 < serie.length ? 'Question suivante' : 'Voir mon résultat';
}

function repondre(cle) {
  if (repondu) return;
  repondu = true;
  if (QUESTIONS[serie[position]].dire) montrerPhrase();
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
  $('final-text').textContent = `${reussies.size} / ${total} — ` + (parfait ? quiz.bravo : rates > 1 ? `${rates} questions à rejouer.` : 'une question à rejouer.');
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
  const cleActive = Object.keys(QUIZ).find(cle => QUIZ[cle] === quiz);
  for (const cle of Object.keys(QUIZ)) { // hauteur commune : changer de quiz ne bouge pas la page
    choisirQuiz(cle);
    serie = QUESTIONS.map((_, i) => i);
    for (position = 0; position < QUESTIONS.length; position++) {
      afficherQuestion();
      max = Math.max(max, scene.offsetHeight); // avec « Lire la phrase », avant de l'afficher
      if (QUESTIONS[position].dire) montrerPhrase();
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
  }
  choisirQuiz(cleActive);
  dernierTitre = '';
  dejaVues.forEach(i => reussies.add(i));
  ({ serie, position } = etat);
  afficherQuestion();
  scene.style.minHeight = `${max}px`;
}

for (const z of Object.values(QUIZ).flatMap(zonesDe)) {
  z.addEventListener('click', () => { if (z.hasAttribute('tabindex')) repondre(z.dataset.zone); });
  z.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && z.hasAttribute('tabindex')) { e.preventDefault(); repondre(z.dataset.zone); }
  });
}
$('ecouter').addEventListener('click', ecouter);
$('lire').addEventListener('click', () => { montrerPhrase(); $('ecouter').focus({ preventScroll: true }); });
$('demo-choix').addEventListener('click', e => {
  const b = e.target.closest('[data-quiz]');
  if (!b) return;
  if (b.dataset.quiz === 'france') for (const i of document.querySelectorAll('.cell image:not([href])')) i.setAttribute('href', i.dataset.href); // cartes chargées à la demande
  reussies.clear();
  choisirQuiz(b.dataset.quiz);
  jouer(QUESTIONS.map((_, i) => i), false);
});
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
