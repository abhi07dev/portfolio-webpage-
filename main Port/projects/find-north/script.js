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

// tab bar glider slides to whichever tab is tapped
const glider = document.getElementById('glider');
const tabs = document.querySelectorAll('.tab-btn');
const bar = document.querySelector('.tab-demo');

function moveGlider(btn) {
  const index = Array.from(tabs).indexOf(btn);
  glider.style.transform = `translateX(${index * 100}%)`;
}

tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    if (!reduceMotion) {
      moveGlider(btn);
    }
  });
});

if (!reduceMotion && bar) {
  moveGlider(document.querySelector('.tab-btn.active'));
}
