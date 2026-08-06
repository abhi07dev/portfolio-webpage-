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

// browser window gently floats
const browser = document.getElementById('browser');
if (!reduceMotion && browser) {
  let t = 0;
  function float() {
    t += 0.01;
    browser.style.transform = `translateY(${Math.sin(t) * 6}px)`;
    requestAnimationFrame(float);
  }
  float();
}
