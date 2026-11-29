import type { ReactNode } from "react";
import { Icon } from "../lib/icons";
import { useOpenPalette } from "../components/Palette";

export function SearchButton({ placeholder = "Search projects, skills, companies…" }: { placeholder?: string }) {
  const open = useOpenPalette();
  return <button className="search" onClick={open}><Icon name="search" />{placeholder}<kbd>⌘K</kbd></button>;
}

export function Head({ title, sub, right = <SearchButton /> }: { title: ReactNode; sub: ReactNode; right?: ReactNode }) {
  return <div className="top"><div><h1>{title}</h1><p>{sub}</p></div>{right}</div>;
}

export const Chips = ({ items, hot }: { items: string[]; hot?: (s: string) => boolean }) => (
  <div className="chips">{items.map((s) => <span key={s} className={`chip${hot?.(s) ? " core" : ""}`}>{s}</span>)}</div>
);
