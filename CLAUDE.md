# astryx_ai_labs

Project using **Astryx** (`@astryxdesign/*`), Meta's open-source design system. React + StyleX, 150+ components. CLI: `npx astryx` (browse/pull components, `doctor`, `init`, `build`). Theme wired: `@astryxdesign/theme-neutral` (see `package.json` → `astryx.theme`).

## Astryx + Next.js gotcha (`pages/` vs `app/`)

`astryx init`'s starter **template installs into a `pages/` folder** (Next.js's older **Pages Router**). Modern Next.js projects use the **`app/` folder** (**App Router**). Next.js **cannot have `app/` and `pages/` serving the same routes** — having both throws a build error.

**Avoid it:** during `astryx init`, name the template `app` (not `pages`). **If it already landed in `pages/`:** move it into `app/` — rename each route file to `page.tsx` inside its own folder, and add `"use client"` at the top of any component using hooks/interactivity.

**Not on Next.js?** Plain Vite/React (or anything non-Next) has no `pages`-vs-`app` concept — this gotcha does not apply.
