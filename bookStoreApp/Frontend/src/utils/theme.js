export const getStoredTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  return localStorage.getItem("theme") || "light";
};

export const applyTheme = (theme) => {
  if (typeof document === "undefined") {
    return;
  }

  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
};
