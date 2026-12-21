function playSound(keyCode) {
  const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
  const key = document.querySelector(`.key[data-key="${keyCode}"]`);

  if (!audio || !key) return;

  audio.currentTime = 0;
  audio.play();
  key.classList.add('playing');
}

function removeTransition(event) {
  if (event.propertyName !== 'transform') return;
  event.currentTarget.classList.remove('playing');
}

window.addEventListener('keydown', (event) => {
  playSound(event.keyCode);
});

document.querySelectorAll('.key').forEach((key) => {
  key.addEventListener('click', () => {
    playSound(key.dataset.key);
  });

  key.addEventListener('transitionend', removeTransition);
});
