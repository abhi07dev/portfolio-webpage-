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

// graffiti letters bounce in with a stagger when the title is visible
const title = document.getElementById('title');
if (!reduceMotion && title) {
  const letters = title.querySelectorAll('span');
  letters.forEach((letter, i) => {
    letter.style.animation = `pop 0.5s ease ${i * 0.06}s both`;
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes pop {
      from { transform: translateY(18px) rotate(4deg); opacity: 0; }
      to { transform: translateY(0) rotate(0); opacity: 1; }
    }`;
  document.head.appendChild(style);
}
