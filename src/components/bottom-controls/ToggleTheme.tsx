"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@iconify/react";

type Theme = "light" | "dark";
const ANIM_MS = 250;

// Deteksi hydration yang stabil (false di server, true di client) tanpa setState di effect
function useIsHydrated() {
  return useSyncExternalStore(
    () => () => {}, // no-op subscribe
    () => true,     // client snapshot
    () => false     // server snapshot
  );
}

// Baca tema awal yang konsisten dengan script inisialisasi tema (berbasis class .dark di <html>)
const getInitialTheme = (): Theme => {
  if (typeof document === "undefined") return "light"; // SSR placeholder
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

const applyTheme = (t: Theme) => {
  const root = document.documentElement;
  if (t === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  window.localStorage.setItem("theme", t);
};

const ToggleTheme = () => {
  const hydrated = useIsHydrated();

  // Inisialisasi dari DOM (class .dark) agar konsisten dengan themeInitScript
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const timerRef = useRef<number | null>(null);

  // Terapkan tema ke DOM setiap kali state berubah (client only, karena tidak dirender saat SSR)
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Cleanup timer animasi saat unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const animateThemeChange = () => {
    const root = document.documentElement;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    root.classList.add("theme-animating");
    timerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-animating");
      timerRef.current = null;
    }, ANIM_MS + 50);
  };

  const isDark = theme === "dark";

  const toggle = () => {
    animateThemeChange();
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Hindari render saat SSR untuk mencegah hydration mismatch
  if (!hydrated) return null;

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      aria-pressed={isDark}
      onClick={toggle}
      className={[
        "inline-flex items-center justify-center",
        "rounded-full border border-black/5 dark:border-white/10",
        "bg-white/80 dark:bg-zinc-900/70",
        "backdrop-blur-xl shadow-lg ring-1 ring-black/5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500",
        "text-zinc-900 dark:text-white",
      ].join(" ")}
      style={{
        width: "var(--bottom-nav-size, 44px)",
        height: "var(--bottom-nav-size, 44px)",
      }}
    >
      <Icon icon={isDark ? "lucide:sun" : "lucide:moon"} className="text-[18px] sm:text-[20px] md:text-[22px]" />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};

export default ToggleTheme;