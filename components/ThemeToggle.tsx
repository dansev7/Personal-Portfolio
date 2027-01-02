"use client";

import { Moon, Sun } from "lucide-react";

const KEY = "portfolio-theme";
const BAR = { dark: "#090b12", light: "#ebedf5" };

// The current theme lives on <html data-theme>, set before first paint by the
// inline script in app/layout.tsx. CSS shows the matching icon, so this
// component needs no state and cannot disagree with the page.
export default function ThemeToggle() {
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Switch between dark and light theme"
      title="Switch theme"
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = next;
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute("content", BAR[next]);
        try {
          localStorage.setItem(KEY, next);
        } catch {}
      }}
    >
      <Sun size={16} className="icon-sun" />
      <Moon size={16} className="icon-moon" />
    </button>
  );
}
