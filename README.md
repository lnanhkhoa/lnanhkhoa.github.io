# Khoa Le — Portfolio ("KhoaOS")

macOS-style portfolio: left sidebar, glass app window, and a live Three.js diorama as the desktop wallpaper.
React 19 + Vite + TypeScript, managed with Bun.

```sh
bun install
bun run dev        # http://localhost:4173 (also on LAN)
bun run build      # typecheck + production build → dist/
bun run preview    # serve dist/
bun run deploy     # build, then push dist/ to the gh-pages branch
```

Deploy: the project must be a git repo with an `origin` remote on GitHub. `bun run deploy` builds and publishes `dist/` (plus `.nojekyll`) to the `gh-pages` branch via the [`gh-pages`](https://github.com/tschaub/gh-pages) package. First time only: on GitHub, Settings → Pages → Source "Deploy from a branch", branch `gh-pages` / `(root)`. Hash routes and `base: "./"` make the build work at both `user.github.io` and `user.github.io/<repo>/`.

- Content lives in `src/data.ts` (single source for every section).
- Experience badges use official logos stored in `public/assets/companies/`: viAct from [viact.ai](https://www.viact.ai/), Groove from [groovetechnology.com](https://groovetechnology.com/), Gigacover from [gigacover.com](https://gigacover.com/), and Biti's from [bitis.com.vn](https://bitis.com.vn/) (header SVG). Freelancer uses a laptop/code icon, not a company logo.
- Views: `src/views/`; shell (sidebar, menu bar, tab bar, ⌘K palette, diorama layer): `src/components/`.
- Desktop menu bar: KhoaOS (about/CV), Go (sections), View (desktop and zoom/restore), Contact, and Search (the existing ⌘K / Ctrl+K palette). Menus support Tab, arrow keys, Escape, and outside-click dismissal; the sidebar profile links home. Mobile keeps its existing bottom navigation.
- 3D scene: `src/three/diorama.js` (engine: camera, time of day, picking, render loop) builds the room from `src/three/dio/`: `kit.js` (palette, cached geometry/material helpers, canvas-text decals), `scene.js` (concrete platform, steel-framed glass walls, bookshelf, lab shelf, whiteboard, reading nook, front door) and `hero.js` (desk with two monitors, character, cat). Procedural, no model files; book spines, cards and the monitor screens are canvas textures. If WebGL is unavailable the app falls back to `public/assets/diorama-fallback.jpg` (a still of the same room; its label anchors are `FALLBACK` in `DioramaStage.tsx`).
- Room controls: drag to orbit, wheel or pinch to zoom, or use the rotate/−/+/Reset toolbar. Focus the canvas for arrow-key rotation, +/− zoom and 0/Home reset. The camera stays in the open quadrant in front of the two glass walls; zoom is bounded, resize preserves the current view, and dragging/pinching never opens a section. Clicking the cat makes it hop. Window mode keeps the room non-interactive; the no-WebGL fallback retains station links without camera controls.
- Rendering: pixel ratio is capped at 2 (1.5 on touch devices); idle motion (typing, floating cards, steam, cat) runs at 30 fps with shadow updates at the same rate. The static wallpaper renders on demand; hidden tabs, offscreen mobile scenes and `prefers-reduced-motion` park the loop. Time of day (dawn/day/dusk/night) follows the local clock.
- Routes use the URL hash (`#/experience/groove`), so `dist/` deploys to GitHub Pages as-is (`base: "./"`).
- Lab case studies live at `#/lab/:id` (`nobita`, `cities`, `theta`, `phatdat`), with internal links from the gallery, Overview and search. Content, feature lists and build notes live in `src/data.ts`; unknown project IDs return to the gallery.
- Each Lab case study includes the challenge, implementation decisions, result, project status and source links. Screenshots are stored locally in `public/assets/lab/`: Nobita images come from its repository's `docs/screenshots/`; Cities, Theta and Phát Đạt images are captures of their public websites. Hero and gallery images use real screenshots. Theta is explicitly described as a front-end prototype, not a production authentication or streaming service.
- Responsive UI: Experience/Work details and Contact stack at compact tablet widths; the technology filter remains available on mobile, and the skill matrix scrolls within its own labelled region. Search uses a native modal dialog for focus containment, Escape dismissal and focus restoration. Gallery hover preserves rounded corners; keyboard focus remains visible.
- The previous landing-page version is kept at `public/archive/landing/`.
