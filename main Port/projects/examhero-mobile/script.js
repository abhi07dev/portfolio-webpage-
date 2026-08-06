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

// phone tilts slightly toward the cursor
const stage = document.getElementById('phoneStage');
const phone = document.getElementById('phone');

if (!reduceMotion && stage && phone) {
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    phone.style.transform = `rotateY(${x * 14}deg) rotateX(${y * -12}deg)`;
  });
  stage.addEventListener('mouseleave', () => {
    phone.style.transform = 'rotateY(0) rotateX(0)';
  });
}
