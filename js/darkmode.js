/* Light/dark theme toggle with preference persistence */
(() => {
  const themeButton = document.getElementById("theme-toggle");
  const body = document.body;
  if (!themeButton) return;

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("alazar-portfolio-theme"); } catch (_) {}
  if (savedTheme === "dark") body.classList.add("dark-mode");

  const updateIcon = () => {
    const icon = themeButton.querySelector("i");
    if (!icon) return;
    const isDark = body.classList.contains("dark-mode");
    icon.classList.toggle("fa-sun", isDark);
    icon.classList.toggle("fa-moon", !isDark);
    themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeButton.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
  };
  updateIcon();

  themeButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    try {
      localStorage.setItem(
        "alazar-portfolio-theme",
        body.classList.contains("dark-mode") ? "dark" : "light"
      );
    } catch (_) {}
    updateIcon();
  });
})();
