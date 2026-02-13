const STORAGE_KEY = "algo-viz-theme";

export function initTheme(){
  const saved = localStorage.getItem(STORAGE_KEY);
  const theme = saved || "dark";
  applyTheme(theme);
}

export function toggleTheme(){
  const current = document.documentElement.dataset.theme || "dark";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
}

export function applyTheme(theme){
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
}