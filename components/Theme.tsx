"use client";

import { useEffect, useState } from "react";

export function ThemeToggle({ className = "", label = false }: { className?: string; label?: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    window.setTimeout(() => root.classList.remove("theme-switching"), 350);
  };

  return (
    <button className={`theme-toggle ${className}`} onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark}>
      {dark ? (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
          <path d="M20 14.6A8 8 0 0 1 9.4 4a8 8 0 1 0 10.6 10.6Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      )}
      {label && <span>{dark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}

/** Scrolls to the very top quickly, through Lenis when it is running. */
export function scrollToTop() {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(0, { duration: 0.9, easing: (t: number) => 1 - Math.pow(1 - t, 4), force: true });
  else window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (location.hash) history.replaceState(null, "", location.pathname);
}

export function BackToTop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={scrollToTop}>
      {children}
    </button>
  );
}
