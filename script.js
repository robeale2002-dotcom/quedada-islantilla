/**
 * ISLANTILLA WEEKEND — interacciones progresivas y accesibles.
 * Los datos editables (fecha, dirección, teléfono y WhatsApp) están marcados
 * con comentarios dentro de index.html para encontrarlos rápidamente.
 */

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("[data-menu]");
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

function closeMenu({ returnFocus = false } = {}) {
  if (!menuButton || !menu) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector(".sr-only").textContent = "Abrir menú";
  menu.classList.remove("open");
  document.body.classList.remove("menu-open");
  if (returnFocus) menuButton.focus();
}

function openMenu() {
  if (!menuButton || !menu) return;
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.querySelector(".sr-only").textContent = "Cerrar menú";
  menu.classList.add("open");
  document.body.classList.add("menu-open");
  menu.querySelector("a")?.focus();
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  isOpen ? closeMenu() : openMenu();
});

navLinks.forEach((link) => link.addEventListener("click", () => closeMenu()));

document.addEventListener("click", (event) => {
  if (!menu?.classList.contains("open")) return;
  if (!menu.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu?.classList.contains("open")) {
    closeMenu({ returnFocus: true });
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 900) closeMenu();
});

function updateHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Destaca en el menú la sección visible sin interferir con la navegación normal.
const observedSections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleEntry) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${visibleEntry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-30% 0px -55%", threshold: [0.05, 0.35, 0.65] });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

// Mantiene actualizado automáticamente el año del pie de página.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
