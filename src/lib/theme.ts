import { useSyncExternalStore } from "react";

export type ThemePref = "auto" | "light" | "dark";
export type Theme = "light" | "dark";

const KEY = "theme";
const HOUR = new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Ho_Chi_Minh" });

/** Auto theme: dark from 18:00 to 06:00 Ho Chi Minh City time. Keep in sync with the inline script in index.html. */
const resolve = (pref: ThemePref): Theme => {
  if (pref !== "auto") return pref;
  const h = Number(HOUR.format(new Date()));
  return h >= 18 || h < 6 ? "dark" : "light";
};

function readPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "auto";
  } catch {
    return "auto";
  }
}

let state = { pref: readPref(), theme: "light" as Theme };
state.theme = resolve(state.pref);
const listeners = new Set<() => void>();

function commit(pref: ThemePref) {
  const theme = resolve(pref);
  if (pref !== state.pref || theme !== state.theme) {
    state = { pref, theme };
    listeners.forEach((l) => l());
  }
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#151c18" : "#f5eee1");
}

commit(state.pref);
// auto mode follows the HCMC clock while the page stays open
setInterval(() => commit(state.pref), 60_000);

export function setThemePref(pref: ThemePref) {
  try {
    if (pref === "auto") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch { /* private mode: keep it for this session only */ }
  commit(pref);
}

export const NEXT_PREF: Record<ThemePref, ThemePref> = { auto: "light", light: "dark", dark: "auto" };

export function useTheme() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => state,
  );
}
