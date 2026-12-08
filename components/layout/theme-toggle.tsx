"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const themeChange = "portfolio-theme-change";

function subscribe(onChange: () => void) {
  function syncTheme(event: StorageEvent) {
    if (event.key !== "portfolio-theme" && event.key !== null) return;
    const theme = event.newValue;
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
    onChange();
  }

  window.addEventListener(themeChange, onChange);
  window.addEventListener("storage", syncTheme);
  return () => {
    window.removeEventListener(themeChange, onChange);
    window.removeEventListener("storage", syncTheme);
  };
}

function darkMode() {
  return document.documentElement.dataset.theme === "dark";
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, darkMode, () => false);

  function toggle() {
    const theme = darkMode() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The current page can still switch theme when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button className="icon-button" type="button" aria-label={dark ? "Use light theme" : "Use dark theme"} onClick={toggle}>
      {dark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
    </button>
  );
}
