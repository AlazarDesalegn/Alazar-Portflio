/* Accessible project category filter */
(() => {
  const buttons = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project-card")];
  if (!buttons.length || !projects.length) return;

  buttons.forEach(button => {
    button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
    button.addEventListener("click", () => {
      buttons.forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      const filter = button.dataset.filter || "all";
      projects.forEach(project => {
        const matches = filter === "all" || project.dataset.category === filter;
        project.hidden = !matches;
        project.setAttribute("aria-hidden", String(!matches));
      });
    });
  });
})();
