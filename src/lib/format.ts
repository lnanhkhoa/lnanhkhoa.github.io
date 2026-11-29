import { companies } from "../data";

export type YM = number[]; // [year, month]

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const today = new Date();
export const NOW: YM = [today.getFullYear(), today.getMonth() + 1];

export const ym = ([y, m]: YM) => y + (m - 1) / 12;
export const fmt = (d: YM | null) => (d ? `${MON[d[1] - 1]} ${d[0]}` : "Present");

export function dur(a: YM, b: YM | null) {
  const end = b ?? NOW;
  const m = (end[0] - a[0]) * 12 + (end[1] - a[1]) + 1;
  const y = Math.floor(m / 12), r = m % 12;
  return y ? `${y} yr${y > 1 ? "s" : ""}${r ? ` ${r} mo` : ""}` : `${m} mo`;
}

/** Companies whose role stacks contain any of the given technologies. */
export const usedAt = (match: string[]) =>
  companies.filter((c) => c.roles.some((r) => r.stack.some((s) => match.includes(s))));

export const stackHas = (stack: string[], tech: string) => {
  const t = tech.trim().toLowerCase();
  return !!t && stack.some((s) => s.toLowerCase().includes(t));
};

export function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Hello, night owl" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}
