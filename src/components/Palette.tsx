import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { companies, lab, skills, work } from "../data";
import { SECTIONS } from "../lib/sections";
import { Icon } from "../lib/icons";

type Item = { kind: string; label: string; hint: string; to: string; terms?: string };

const INDEX: Item[] = [
  ...SECTIONS.map((s) => ({ kind: "Section", label: s.label, hint: "", to: `/${s.id}` })),
  ...companies.map((c) => ({ kind: "Company", label: c.name, hint: c.roles.map((r) => r.title).join(" · "), to: `/experience/${c.id}`, terms: c.roles.flatMap((r) => r.stack).join(" ") })),
  ...work.map((w) => ({ kind: "Work", label: w.name, hint: w.company, to: `/work/${w.id}`, terms: w.stack.join(" ") })),
  ...lab.map((p) => ({ kind: "Lab", label: p.name, hint: String(p.year), to: `/lab/${p.id}`, terms: p.stack.join(" ") })),
  ...[...new Set(skills.flatMap((g) => g.items))].map((s) => ({ kind: "Skill", label: s, hint: "roles that used it", to: `/experience?tech=${encodeURIComponent(s.replace("ReactJS", "React"))}` })),
];

const Ctx = createContext<() => void>(() => {});
export const useOpenPalette = () => useContext(Ctx);

export function PaletteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  return (
    <Ctx.Provider value={() => setOpen(true)}>
      {children}
      {open && <Palette onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const navigate = useNavigate();
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = overflow; };
  }, []);

  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (t ? INDEX.filter((i) => `${i.label} ${i.terms ?? ""} ${i.kind}`.toLowerCase().includes(t)) : INDEX.slice(0, 8)).slice(0, 12);
  }, [q]);

  const pick = (i: number) => { const it = items[i]; if (!it) return; onClose(); navigate(it.to); };

  useEffect(() => { listRef.current?.children[sel]?.scrollIntoView({ block: "nearest" }); }, [sel]);

  return (
    <dialog ref={dialogRef} className="palette" aria-label="Search portfolio"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pal-box">
        <div className="pal-in">
          <Icon name="search" />
          <input autoFocus value={q} placeholder="Search companies, projects, skills…" autoComplete="off"
            aria-label="Search companies, projects and skills" role="combobox" aria-autocomplete="list"
            aria-expanded={items.length > 0} aria-controls={items.length ? "portfolio-search-results" : undefined}
            aria-activedescendant={items.length ? `portfolio-search-option-${sel}` : undefined}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") pick(sel);
              else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                if (items.length) setSel((s) => (s + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
              }
            }} />
          <button type="button" className="pal-close" onClick={onClose} title="Close search (Esc)" aria-label="Close search">Close</button>
        </div>
        {items.length ? (
          <ul className="pal-list" role="listbox" id="portfolio-search-results" aria-label="Search results" ref={listRef}>
            {items.map((it, i) => (
              <li key={it.kind + it.label} id={`portfolio-search-option-${i}`} role="option" aria-selected={i === sel} className={i === sel ? "sel" : ""}
                onMouseEnter={() => setSel(i)} onClick={() => pick(i)}>
                <span className="kind">{it.kind}</span><span className="pal-label">{it.label}</span>{it.hint && <small>{it.hint}</small>}
              </li>
            ))}
          </ul>
        ) : <p className="pal-empty" role="status">No match for “{q}”. Try a company, project or skill.</p>}
      </div>
    </dialog>
  );
}
