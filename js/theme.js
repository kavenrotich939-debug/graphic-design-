const THEME_STORAGE_KEY = "goodside-client-portal-theme";
const themeButtons = document.querySelectorAll("[data-theme-toggle]");

function applySiteTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    button.textContent = isDark ? "Light theme" : "Dark theme";
  });
}

applySiteTheme(localStorage.getItem(THEME_STORAGE_KEY));

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = document.body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    applySiteTheme(theme);
  });
});
