// Sets the data-theme attribute on <html> before paint to avoid FOUC,
// then wires up any [data-theme-toggle] buttons in the nav.
(function () {
  const root = document.documentElement;

  // 1. apply persisted or system-preferred theme synchronously
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    root.dataset.theme = saved;
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
  }
  // (no value → dark, which is the default)

  // 2. wire toggle after DOM is ready
  function wire() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = root.dataset.theme === "light" ? "dark" : "light";
        if (next === "dark") delete root.dataset.theme;
        else root.dataset.theme = next;
        localStorage.setItem("theme", next);
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();
