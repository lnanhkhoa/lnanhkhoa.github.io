import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data";
import { SECTIONS, TABS, ext } from "../lib/sections";
import { GitHubIcon, Icon, LinkedInIcon } from "../lib/icons";
import { useClock } from "../lib/hooks";
import { NEXT_PREF, setThemePref, useTheme } from "../lib/theme";
import { useOpenPalette } from "./Palette";

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? "on" : "");

const PREF_LABEL = { auto: "Auto (HCMC time)", light: "Light", dark: "Dark" } as const;

/** Cycles Auto → Light → Dark. Auto follows the clock in Ho Chi Minh City. */
export function ThemeToggle({ className }: { className: string }) {
  const { pref, theme } = useTheme();
  const label = `Theme: ${PREF_LABEL[pref]}${pref === "auto" ? `, ${theme} now` : ""}. Switch to ${PREF_LABEL[NEXT_PREF[pref]]}`;
  return (
    <button type="button" className={className} onClick={() => setThemePref(NEXT_PREF[pref])} aria-label={label} title={label}>
      <Icon name={pref === "auto" ? "contrast" : pref === "dark" ? "moon" : "sun"} />
    </button>
  );
}

export function MenuBar({ zoom, desktop, onToggleZoom }: { zoom: boolean; desktop: boolean; onToggleZoom: () => void }) {
  const now = useClock();
  const openPalette = useOpenPalette();
  const [open, setOpen] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const leave = (event: FocusEvent) => {
      if (!document.getElementById(`system-menu-${open}`)?.contains(event.target as Node)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      document.getElementById(`menu-trigger-${open}`)?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", leave);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", leave);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const menus = [
    { id: "khoaos", label: "KhoaOS", content: <>
      <Link to="/about"><Icon name="user" />About this portfolio</Link>
      <a href={profile.links.resume} {...ext}><Icon name="file" />Resume.pdf<span className="menu-hint">↗</span></a>
    </> },
    { id: "go", label: "Go", content: SECTIONS.map((section) => (
      <NavLink key={section.id} to={`/${section.id}`} className={navClass}>
        <Icon name={section.icon} />{section.label}
      </NavLink>
    )) },
    { id: "view", label: "View", content: <>
      <Link to={desktop ? "/overview" : "/desktop"}><Icon name="monitor" />{desktop ? "Show Portfolio" : "Show Desktop"}</Link>
      <button type="button" onClick={onToggleZoom}><Icon name="layers" />{zoom ? "Restore Window" : "Zoom Window"}</button>
    </> },
    { id: "contact", label: "Contact", content: <>
      <a href={`mailto:${profile.email}`}><Icon name="mail" />Email Khoa<span className="menu-hint">↗</span></a>
      <a href={profile.links.linkedin} {...ext}><LinkedInIcon />LinkedIn<span className="menu-hint">↗</span></a>
      <a href={profile.links.github} {...ext}><GitHubIcon />GitHub<span className="menu-hint">↗</span></a>
    </> },
  ];

  return (
    <header className="menubar" ref={barRef}>
      <nav className="l" aria-label="Portfolio menu">
        <svg className="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15Z" style={{ fill: "var(--green)" }} /><path d="M6 18 15 9" stroke="#e3ad45" strokeWidth="1.8" strokeLinecap="round" /></svg>
        {menus.map((menu) => (
          <div className="system-menu" id={`system-menu-${menu.id}`} key={menu.id}>
            <button type="button" id={`menu-trigger-${menu.id}`} className={`menu-trigger${menu.id === "khoaos" ? " brand" : ""}`}
              aria-expanded={open === menu.id} aria-controls={`menu-panel-${menu.id}`}
              onClick={() => setOpen(open === menu.id ? null : menu.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                setOpen(menu.id);
                requestAnimationFrame(() => document.querySelector<HTMLElement>(`#menu-panel-${menu.id} a, #menu-panel-${menu.id} button`)?.focus());
              }}>
              {menu.label}
            </button>
            <div className="menu-popup" id={`menu-panel-${menu.id}`} hidden={open !== menu.id} aria-labelledby={`menu-trigger-${menu.id}`}
              onClick={(event) => {
                if (!(event.target as Element).closest("a, button")) return;
                document.getElementById(`menu-trigger-${menu.id}`)?.focus();
                setOpen(null);
              }}
              onKeyDown={(event) => {
                if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a, button"));
                const index = items.indexOf(document.activeElement as HTMLElement);
                const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
                  : (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
                items[next]?.focus();
              }}>
              {menu.content}
            </div>
          </div>
        ))}
      </nav>
      <div className="r">
        <ThemeToggle className="menu-search menu-theme" />
        <button type="button" className="menu-search" onClick={openPalette} aria-label="Search portfolio" aria-keyshortcuts="Meta+K Control+K">
          <Icon name="search" /><span>Search</span><kbd>⌘K</kbd>
        </button>
        <span className="menu-status"><span className="dot-live" aria-hidden="true" />Open to work</span>
        <time dateTime={now.toISOString()}>
          {now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Ho_Chi_Minh" })}&nbsp;&nbsp;
          {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" })}
        </time>
      </div>
    </header>
  );
}

export function Sidebar() {
  const desktop = useLocation().pathname.startsWith("/desktop");
  return (
    <aside className="side">
      <Link className="me" to={desktop ? "/overview" : "/desktop"} aria-label={desktop ? `${profile.name} — back to portfolio` : `${profile.name} — view 3D diorama`} title={desktop ? "Back to portfolio" : "View 3D diorama"}>
        <span className="ava"><img src="assets/avatar-khoa.webp" alt="" /></span>
        <span className="me-copy"><b>{profile.name}</b><span>{profile.short}</span></span>
      </Link>
      <nav className="nav" aria-label="Sections">
        <NavLink to="/desktop" className={navClass} title="Desktop — 3D room">
          <Icon name="monitor" /><span>Desktop</span><span className="n">3D</span>
        </NavLink>
        {SECTIONS.map((s) => (
          <NavLink key={s.id} to={`/${s.id}`} className={navClass} title={s.label}>
            <Icon name={s.icon} /><span>{s.label}</span>{s.n !== undefined && <span className="n">{s.n}</span>}
          </NavLink>
        ))}
        <span className="cap">Elsewhere</span>
        <a href={profile.links.github} {...ext} title="GitHub"><GitHubIcon /><span>GitHub</span><span className="n">↗</span></a>
        <a href={profile.links.linkedin} {...ext} title="LinkedIn"><LinkedInIcon /><span>LinkedIn</span><span className="n">↗</span></a>
        <a href={profile.links.resume} {...ext} title="Resume (PDF)"><Icon name="file" /><span>Resume.pdf</span><span className="n">↓</span></a>
      </nav>
      <div className="status" title="Open to work">
        <span className="dot" /><div><b>Open to work</b><span>Remote · Hybrid HCMC</span></div>
      </div>
    </aside>
  );
}

export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Sections">
      {TABS.map((t) => <NavLink key={t.id} to={`/${t.id}`} className={navClass}><Icon name={t.icon} />{t.label}</NavLink>)}
    </nav>
  );
}
