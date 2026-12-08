// Hero figure carousel. Advances every 6 s; stops when a visitor picks a figure
// or presses Pause, and never auto-advances for people who prefer reduced motion.
const carousel = document.querySelector('.carousel');
const slides = [...carousel.querySelectorAll('.slide')];
const dots = [...carousel.querySelectorAll('.dots button')];
const pause = carousel.querySelector('.pause');
const title = carousel.querySelector('.caption-title');
const text = carousel.querySelector('.caption-text');

let current = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(i) {
  current = i;
  slides.forEach((slide, j) => {
    slide.classList.toggle('is-active', j === i);
    slide.setAttribute('aria-hidden', j !== i);
  });
  dots.forEach((dot, j) => dot.setAttribute('aria-pressed', j === i));
  title.textContent = slides[i].dataset.title;
  text.textContent = slides[i].dataset.caption;
}

function setPlaying(on) {
  playing = on;
  pause.textContent = on ? 'Pause' : 'Play';
}

dots.forEach((dot, i) => dot.addEventListener('click', () => {
  show(i);
  setPlaying(false);
}));
pause.addEventListener('click', () => setPlaying(!playing));
setInterval(() => { if (playing) show((current + 1) % slides.length); }, 6000);

setPlaying(playing);
carousel.querySelector('.carousel-controls').hidden = false;
