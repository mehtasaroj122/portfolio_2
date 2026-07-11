"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";

type Theme = "dark" | "light" | "system";

const themes: Theme[] = ["dark", "light", "system"];
const themeChangeEvent = "portfolio-theme-change";

function getStoredTheme(): Theme {
  if (typeof window === "undefined") {
    return "system";
  }

  const stored = window.localStorage.getItem("theme") as Theme | null;
  return stored && themes.includes(stored) ? stored : "system";
}

function subscribeToThemeChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(themeChangeEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeChangeEvent, callback);
  };
}

function applyThemePreference(nextTheme: Theme) {
  const root = document.documentElement;
  if (nextTheme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", nextTheme);
  }
  window.localStorage.setItem("theme", nextTheme);
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToThemeChanges, getStoredTheme, (): Theme => "system");

  useEffect(() => {
    const storedTheme = getStoredTheme();
    if (storedTheme === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", storedTheme);
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  function cycleTheme() {
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
    applyThemePreference(nextTheme);
  }

  const Icon = theme === "light" ? Sun : theme === "system" ? Monitor : Moon;
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition hover:border-accent/60 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      aria-label={`Theme: ${theme}. Switch theme`}
      title={`Theme: ${theme}`}
    >
      <motion.span
        key={theme}
        initial={reduceMotion ? false : { opacity: 0, rotate: -16, scale: 0.85 }}
        animate={reduceMotion ? undefined : { opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        <Icon aria-hidden="true" size={18} />
      </motion.span>
    </button>
  );
}
