function updateClock() {
  const clockElement = document.getElementById("live-clock");
  if (!clockElement) return;

  const now = new Date();
  const options = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
  const dateStr = now.toLocaleDateString("en-MY", options);
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  clockElement.textContent = `${dateStr} | ${timeStr}`;
}

setInterval(updateClock, 1000);
updateClock();

// Light / Dark Theme Toggle with Saved Preference
const themeToggleBtn = document.getElementById("theme-toggle");

function applySavedTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️ Light";
  } else {
    document.body.classList.remove("dark-mode");
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙 Dark";
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    themeToggleBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  });
}

applySavedTheme();
