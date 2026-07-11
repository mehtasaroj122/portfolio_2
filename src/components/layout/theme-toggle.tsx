"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";

type Theme = "dark" | "light" | "system";

const themes: Theme[] = ["dark", "light", "system"];

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "system";
    }

    const stored = window.localStorage.getItem("theme") as Theme | null;
    return stored && themes.includes(stored) ? stored : "system";
  });

  function applyTheme(nextTheme: Theme) {
    const root = document.documentElement;
    if (nextTheme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", nextTheme);
    }
    window.localStorage.setItem("theme", nextTheme);
  }

  function cycleTheme() {
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  const Icon = theme === "light" ? Sun : theme === "system" ? Monitor : Moon;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition hover:border-accent/60 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      aria-label={`Theme: ${theme}. Switch theme`}
      title={`Theme: ${theme}`}
    >
      <Icon aria-hidden="true" size={18} />
    </button>
  );
}
