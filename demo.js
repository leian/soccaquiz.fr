'use strict';
// Une question de présentation uniquement. Aucun moteur, réseau ou stockage.
const group = document.getElementById('answers');
const buttons = [...group.querySelectorAll('button')];
const feedback = document.getElementById('feedback');
const retry = document.getElementById('retry');
group.hidden = false;
feedback.textContent = 'Choisissez une réponse.';
function answer(button) {
  const correct = button.dataset.choice === 'pistil';
  for (const b of buttons) {
    b.disabled = true;
    if (b.dataset.choice === 'pistil') b.classList.add('correct');
  }
  if (!correct) button.classList.add('wrong');
  feedback.textContent = correct
    ? 'Bonne réponse ! Le pollen se dépose sur le stigmate du pistil.'
    : 'La bonne réponse est le pistil : son stigmate reçoit le pollen.';
  retry.hidden = false;
  retry.focus();
}
for (const b of buttons) b.addEventListener('click', () => answer(b));
retry.addEventListener('click', () => {
  for (const b of buttons) { b.disabled = false; b.classList.remove('correct', 'wrong'); }
  feedback.textContent = 'Choisissez une réponse.';
  retry.hidden = true;
  buttons[0].focus();
});
