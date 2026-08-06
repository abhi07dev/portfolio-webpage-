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

// poster tilts toward the cursor and the bars react to scroll
const poster = document.getElementById('poster');

if (!reduceMotion && poster) {
  const visual = poster.parentElement;
  visual.addEventListener('mousemove', (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    poster.style.transform = `rotateY(${x * 12}deg) rotateX(${y * -10}deg)`;
  });
  visual.addEventListener('mouseleave', () => {
    poster.style.transform = 'rotateY(0) rotateX(0)';
  });
}
