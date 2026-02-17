const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal-up").forEach((node) => observer.observe(node));

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const heroMetrics = document.querySelectorAll(".hero-metrics article");
window.addEventListener("mousemove", (event) => {
  const ratioX = (event.clientX / window.innerWidth - 0.5) * 8;
  const ratioY = (event.clientY / window.innerHeight - 0.5) * 8;

  heroMetrics.forEach((card, index) => {
    const factor = (index + 1) * 0.15;
    card.style.transform = `translate(${ratioX * factor}px, ${ratioY * factor}px)`;
  });
});
