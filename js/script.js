/* Shared interactions: navigation, loading, reveal, back-to-top */
(() => {
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  const closeMenu = () => {
    navLinks?.classList.remove("active");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Open navigation menu");
    const icon = menuBtn?.querySelector("i");
    icon?.classList.remove("fa-xmark");
    icon?.classList.add("fa-bars");
  };

  menuBtn?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("active") ?? false;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    if (loader) {
      loader.classList.add("loader-hidden");
      window.setTimeout(() => loader.remove(), 350);
    }
  });

  const revealElements = document.querySelectorAll(
    ".skill-card, .service-card, .about-card, .project-card, .certificate-card, .timeline"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal", "active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("active"));
  }

  const topBtn = document.getElementById("topBtn");
  const updateTopButton = () => {
    if (topBtn) topBtn.style.display = window.scrollY > 450 ? "inline-flex" : "none";
  };
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();

  topBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
