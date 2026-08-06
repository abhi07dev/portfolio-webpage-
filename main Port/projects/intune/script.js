const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// reveal sections as they scroll into view
const sections = document.querySelectorAll('.section');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i * 90);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

sections.forEach(s => io.observe(s));

// app window tilts toward cursor, play button toggles the "now playing" state
const appWindow = document.getElementById('appWindow');

if (!reduceMotion && appWindow) {
  const visual = appWindow.parentElement;
  visual.addEventListener('mousemove', (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    appWindow.style.transform = `rotateY(${x * 14}deg) rotateX(${y * -12}deg)`;
  });
  visual.addEventListener('mouseleave', () => {
    appWindow.style.transform = 'rotateY(0) rotateX(0)';
  });
}

const play = document.querySelector('.ctl.play');
if (play) {
  play.addEventListener('click', () => {
    play.textContent = play.textContent === '▶' ? '⏸' : '▶';
  });
}
