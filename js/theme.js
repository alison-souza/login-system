const body = document.body;

function loadTheme() {
  const theme = localStorage.getItem("theme") || "dark";
  body.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = body.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  body.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

loadTheme();
