"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit
    }
  };

  return (
    <button type="button" className="toggle" onClick={toggle}>
      <span className="to-dark">☾ dark</span>
      <span className="to-light">☀ light</span>
    </button>
  );
}
