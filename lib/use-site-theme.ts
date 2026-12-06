"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "v2-theme";

/**
 * Light/dark choice for the v2 and v3 pages, shared so a visitor's pick follows
 * them from the scrolling home to the rail pages and back.
 */
export function useSiteTheme() {
  const [dark, setDark] = useState(true);

  // Read once on mount. Reading during render instead would desync the server
  // HTML from the client's stored preference and blow up hydration.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setDark(saved === "dark");
  }, []);

  // The site hard-sets `dark` on <html>, so a wrapper class can only ever ADD
  // dark — never remove it. Drive the root class directly while a themed page
  // is mounted and restore whatever was there on the way out, so the other
  // pages (dark-only by brand) are unaffected.
  useEffect(() => {
    const root = document.documentElement;
    const had = root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    return () => { root.classList.toggle("dark", had); };
  }, [dark]);

  const toggleTheme = () => {
    setDark((d) => {
      window.localStorage.setItem(STORAGE_KEY, d ? "light" : "dark");
      return !d;
    });
  };

  return { dark, toggleTheme };
}
