/* ── Cursor ── */
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
document.querySelectorAll("a,button").forEach((el) => {
  el.addEventListener(
    "mouseenter",
    () => (cursor.style.background = "#ff00aa"),
  );
  el.addEventListener(
    "mouseleave",
    () => (cursor.style.background = "#00ff88"),
  );
});

/* ── Stats automáticos ── */

// Proyectos: cuenta las cards renderizadas
const totalProyectos = document.querySelectorAll(".project-card").length;

// Experiencia: desde tu fecha de inicio
const inicio = new Date('2023-08-01');
const ahora = new Date();
const experiencia = (ahora.getFullYear() - inicio.getFullYear()) * 12 + (ahora.getMonth() - inicio.getMonth());

/* ── Counter animation ── */
function animCount(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const suffix = target >= 100 ? "+" : "";
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start >= target) clearInterval(timer);
  }, 16);
}

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animCount(document.getElementById("c1"), totalProyectos, 1500);
        animCount(document.getElementById("c2"), experiencia, 1200);
        animCount(document.getElementById("c3"), 12, 1400);
        animCount(document.getElementById("c4"), 847, 2000);
        obs.disconnect();
      }
    });
  },
  { threshold: 0.3 },
);

obs.observe(document.getElementById("c1"));

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute("href"));
    if (t) t.scrollIntoView({ behavior: "smooth" });
  });
});
