
const THEME_STORAGE_KEY = "goodside-client-portal-theme";
const FONT_SIZE_STORAGE_KEY = "goodside-font-size";

const themeButtons = document.querySelectorAll("[data-theme-toggle]");
const fontSizeButtons = document.querySelectorAll("[data-font-size]");

// THEME SETTINGS
function applySiteTheme(theme) {
  const isDark = theme === "dark";

  document.body.dataset.theme = isDark ? "dark" : "light";

  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute(
      "aria-label",
      `Switch to ${isDark ? "light" : "dark"} theme`
    );
    button.textContent = isDark ? "Light theme" : "Dark theme";
  });
}

// Start with the original Goodside light theme
applySiteTheme("light");
localStorage.setItem(THEME_STORAGE_KEY, "light");

// Allow visitors to switch themes
themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme =
      document.body.dataset.theme === "dark" ? "light" : "dark";

    localStorage.setItem(THEME_STORAGE_KEY, theme);
    applySiteTheme(theme);
  });
});

// TEXT SIZE SETTINGS
const FONT_SIZES = [14, 16, 18, 20, 22];
const DEFAULT_FONT_SIZE = 16;

function applyFontSize(size) {
  document.documentElement.style.fontSize = `${size}px`;

  fontSizeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(
        (button.dataset.fontSize === "reset" && size === DEFAULT_FONT_SIZE) ||
        (button.dataset.fontSize === "decrease" && size === 14) ||
        (button.dataset.fontSize === "increase" && size === 22)
      )
    );
  });
}

// Load saved text size
let savedFontSize = Number(
  localStorage.getItem(FONT_SIZE_STORAGE_KEY)
);

if (!FONT_SIZES.includes(savedFontSize)) {
  savedFontSize = DEFAULT_FONT_SIZE;
}

applyFontSize(savedFontSize);

// Text size button actions
fontSizeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currentSize =
      Number(localStorage.getItem(FONT_SIZE_STORAGE_KEY)) ||
      DEFAULT_FONT_SIZE;

    let newSize = currentSize;

    if (button.dataset.fontSize === "increase") {
      newSize = Math.min(currentSize + 2, 22);
    } else if (button.dataset.fontSize === "decrease") {
      newSize = Math.max(currentSize - 2, 14);
    } else if (button.dataset.fontSize === "reset") {
      newSize = DEFAULT_FONT_SIZE;
    }

    localStorage.setItem(FONT_SIZE_STORAGE_KEY, String(newSize));
    applyFontSize(newSize);
  });
});
