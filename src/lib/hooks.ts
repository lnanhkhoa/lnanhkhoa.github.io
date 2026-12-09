import { useEffect, useState, useSyncExternalStore } from "react";

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(query).matches,
  );
}

export const MOBILE = "(max-width: 640px)";

export function useSideInset() {
  const read = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--side-x")) || 0;
  const [v, setV] = useState(read);
  useEffect(() => {
    const on = () => setV(read());
    // WebKit resolves no styles while a stylesheet is still loading, so the first read can be 0: read again on load
    addEventListener("load", on);
    addEventListener("resize", on);
    return () => { removeEventListener("load", on); removeEventListener("resize", on); };
  }, []);
  return v;
}

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30_000); return () => clearInterval(t); }, []);
  return now;
}
