document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("mobileMenuToggle") || document.querySelector(".hamburger");
  const navLinks = document.getElementById("mobile-menu") || document.querySelector(".nav-links");
  const header = document.getElementById("site-header") || document.querySelector("header");

  if (!hamburger || !navLinks) return;

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("expanded", isOpen);
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
  }

  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();
    const currentlyOpen = navLinks.classList.contains("expanded");
    setMenuOpen(!currentlyOpen);
  });

  // Close mobile menu when clicking any navigation link (including in-page anchors)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navLinks.classList.contains("expanded")) {
        setMenuOpen(false);
      }
    });
  });

  // Close when clicking outside the header
  document.addEventListener("click", (event) => {
    if (
      navLinks.classList.contains("expanded") &&
      header &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Close on Escape and restore focus to the toggle button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("expanded")) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });
});
