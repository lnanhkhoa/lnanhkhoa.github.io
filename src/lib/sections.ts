import { companies, lab, work } from "../data";
import type { DioramaId } from "../three/diorama";
import type { IconName } from "./icons";

export type ViewId = "desktop" | "overview" | "experience" | "work" | "lab" | "skills" | "about" | "contact";

export const SECTIONS: { id: ViewId; label: string; icon: IconName; n?: string | number }[] = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "experience", label: "Experience", icon: "briefcase", n: companies.length },
  { id: "work", label: "Featured work", icon: "layers", n: work.length },
  { id: "lab", label: "The lab", icon: "flask", n: lab.length },
  { id: "skills", label: "Skills", icon: "keyboard" },
  { id: "about", label: "About me", icon: "user" },
  { id: "contact", label: "Contact", icon: "mail" },
];
export const TITLES = { ...Object.fromEntries(SECTIONS.map((s) => [s.id, s.label])), desktop: "Desktop" } as Record<ViewId, string>;

export const TABS: { id: ViewId; label: string; icon: IconName }[] = [
  { id: "overview", label: "Home", icon: "grid" },
  { id: "experience", label: "Career", icon: "briefcase" },
  { id: "work", label: "Work", icon: "layers" },
  { id: "lab", label: "Lab", icon: "flask" },
  { id: "contact", label: "Contact", icon: "mail" },
];

/** Clickable diorama stations → section they open (tint = label dot colour). */
export const OBJECTS: Record<DioramaId, { label: string; sub: string; icon: IconName; tint: string; go: ViewId }> = {
  work: { label: "Desk 01", sub: "Featured work", icon: "layers", tint: "#2f4b7c", go: "work" },
  experience: { label: "Bookshelf", sub: `Experience · ${companies.length} companies`, icon: "briefcase", tint: "#2c5541", go: "experience" },
  skills: { label: "Whiteboard", sub: "Skills & stack", icon: "keyboard", tint: "#e3ad45", go: "skills" },
  lab: { label: "The Lab", sub: `${lab.length} side projects`, icon: "flask", tint: "#6f7748", go: "lab" },
  about: { label: "Reading nook", sub: "About me", icon: "user", tint: "#8f5633", go: "about" },
  contact: { label: "Front door", sub: "Contact · say hi", icon: "mail", tint: "#c0502a", go: "contact" },
};

export const ext = { target: "_blank", rel: "noopener" } as const;
