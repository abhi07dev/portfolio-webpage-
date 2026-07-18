const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navLinks.querySelectorAll('a').forEach(x => x.classList.remove('active'));
  a.classList.add('active');
}));

document.getElementById('resumeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Just replace the link on this button with your own resume PDF address');
});

const stage = document.querySelector('.stage');
const circle = document.getElementById('circleWrap');
const outlineName = document.querySelector('.outline-name');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && stage) {
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    circle.style.transform = `translate(${x * 16}px, ${y * 16}px)`;
    outlineName.style.transform = `translate(${x * -10}px, ${y * -6}px)`;
  });
  stage.addEventListener('mouseleave', () => {
    circle.style.transform = 'translate(0,0)';
    outlineName.style.transform = 'translate(0,0)';
  });
}
