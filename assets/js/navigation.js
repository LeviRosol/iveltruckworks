const siteMenu = document.querySelector(".site-menu");
const menuToggle = siteMenu.querySelector(".site-menu-toggle");
const menuLinks = document.getElementById(menuToggle.getAttribute("aria-controls"));
const mobileMenu = window.matchMedia("(max-width: 820px)");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
}

siteMenu.dataset.collapsible = "";

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

document.addEventListener("click", (event) => {
  if (!siteMenu.contains(event.target) || menuLinks.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.matches && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

mobileMenu.addEventListener("change", () => setMenuOpen(false));
