# Khoa Le — Portfolio ("KhoaOS")

**Live:** https://lnanhkhoa.github.io/

A macOS-style portfolio: menu bar, sidebar, glass app window, and a live, explorable Three.js room as the desktop wallpaper.

![KhoaOS desktop: sidebar and the 3D room](docs/screenshot.webp)

**Stack:** React 19 · React Router 7 (hash routes) · TypeScript · Vite 6 · Three.js · Bun

## Quick start

```sh
bun install
bun run dev        # http://localhost:4173 (also reachable on LAN)
bun run typecheck  # tsc --noEmit
bun run build      # typecheck + production build → dist/
bun run preview    # serve dist/
bun run deploy     # build, then publish dist/ to the gh-pages branch
```

## Deploy (GitHub Pages)

The repo is `lnanhkhoa/lnanhkhoa.github.io`. Pages serves the **`gh-pages`** branch (root); `main` holds the source.

```sh
git add -A && git commit -m "…" && git push   # source → main
bun run deploy                                 # build → gh-pages (adds .nojekyll)
```

`bun run deploy` uses the [`gh-pages`](https://github.com/tschaub/gh-pages) package. Hash routes (`#/work/…`) plus `base: "./"` in `vite.config.ts` mean no 404 fallback is needed, and the build also works under a project path (`user.github.io/<repo>/`).

## Routes

| Route | View |
|---|---|
| `#/overview` | Home (default; unknown routes land here) |
| `#/desktop` | Window hidden, 3D room interactive (desktop only; mobile redirects to Overview) |
| `#/experience/:id?` | Career timeline and company detail |
| `#/work/:id?` | Featured work |
| `#/lab/:id?` | Side projects: `nobita`, `cities`, `theta`, `phatdat` |
| `#/skills` · `#/about` · `#/contact` | Single pages |

## Project layout

```text
src/
  App.tsx               routes, window chrome, desktop/window/zoom state
  data.ts               all content: profile, companies, work, lab, skills
  components/
    Chrome.tsx          menu bar, sidebar, mobile tab bar
    Palette.tsx         ⌘K / Ctrl+K search (native <dialog>)
    DioramaStage.tsx    3D layer, station labels, controls, no-WebGL fallback
  views/                Overview, Experience, Work, Pages (Lab, Skills, About, Contact)
  lib/                  sections/nav config, icons, hooks, formatters
  three/
    diorama.js          engine: camera, orbit/zoom, time of day, picking, render loop
    dio/kit.js          palette, cached geometry/material helpers, canvas-text decals
    dio/scene.js        platform, glass walls, bookshelf, lab shelf, whiteboard, nook, door
    dio/hero.js         desk with two monitors, character, cat
  styles/app.css
public/
  assets/               images (avatar, company logos, lab screenshots, fallback still)
  *.pdf                 resume (linked from data.ts as an absolute site URL)
  archive/landing/      previous landing-page version
```

## Editing content

Everything shown on the site comes from `src/data.ts`; the sidebar, ⌘K search and Overview read from it, and sidebar counts update on their own.

- **Company logos:** `public/assets/companies/`. The official logos come from viact.ai, groovetechnology.com, gigacover.com and bitis.com.vn. Freelance work uses a code icon.
- **Project logos:** `public/assets/projects/`, set per project as `logo` in `work`. They come from each product's site (GHome HR favicon, MarketBase+ mark, viAct and Gigacover icons) and Moorr's App Store icon; set `logoBleed` for full-bleed app icons. Biti's Loyalty reuses the Biti's company logo.
- **Logo size:** logos show at 52 px at most, so save them as WebP that fits in 104×104 (2× for retina), e.g. `magick in.png -resize '104x104>' -strip -quality 90 out.webp`. All logos are preloaded once the browser is idle (`src/main.tsx`).
- **Lab screenshots:** `public/assets/lab/`. The Nobita images come from its repo's `docs/screenshots/`. The Cities, Theta and Phát Đạt images are captures of their public sites. Theta is described as a front-end prototype only.
- **Resume:** replace the PDF in `public/` and keep `profile.links.resume` pointing to its file name.

## Interface

- **Menu bar:** it has KhoaOS (about and CV), Go (sections), View (show desktop, zoom or restore), Contact, Search and a clock for HCMC. Menus work with Tab, the arrow keys, Escape and an outside click.
- **Sidebar:** the Desktop entry opens the room. Below it are the sections, then links to GitHub, LinkedIn and the resume. Clicking the profile card switches between the desktop and the portfolio.
- **Window:** the red and yellow buttons, or a click on the empty desktop, hide the window. The green button zooms it.
- **Mobile:** there is a bottom tab bar instead of the sidebar and menu bar. Overview shows the room as an interactive card at the top.

## 3D room

- **Procedural:** the room is built in code, with no model files. Book spines, cards and monitor screens are canvas textures.
- **Stations:** six objects open sections: desk → Work, bookshelf → Experience, whiteboard → Skills, lab shelf → Lab, reading nook → About, front door → Contact. Clicking the cat makes it hop.
- **Controls:**
  - Drag to orbit; use the wheel or pinch to zoom.
  - The toolbar has rotate, −, +, and Reset.
  - With the canvas focused: arrow keys rotate, `+`/`−` zoom, `0` or `Home` resets.
  - Dragging never opens a section. The camera stays in front of the two glass walls, and zoom is limited.
- **Time of day:** dawn, day, dusk or night, based on the visitor's local clock.
- **Performance:**
  - The pixel ratio is capped at 2 (1.5 on touch devices). Idle animation and shadows update at 30 fps.
  - The scene stops rendering when the tab is hidden, the room is off screen on mobile, or `prefers-reduced-motion` is set.
  - `three` is split into its own chunk and loads lazily with the room.
- **No WebGL:** the room falls back to `public/assets/diorama-fallback.jpg`. Its station links still work. The label positions are set by `FALLBACK` in `DioramaStage.tsx`.
