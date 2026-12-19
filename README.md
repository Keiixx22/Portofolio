# Keii — Portfolio

A one-page personal portfolio built with Vite and React. It includes an animated
hero, a dimensional CSS monogram, project showcases, experience, contact links,
and light and dark themes. Originally based on the [Nim](https://github.com/ibelick/nim)
template by [@ibelick](https://github.com/ibelick).

## Stack

- [Vite](https://vite.dev) + React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (`motion/react`) for the animations
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) for
  scroll-linked section motion
- [Lucide](https://lucide.dev) icons

The project includes the Motion AI Kit's Codex skill and MCP configuration in
`.agents/skills/` and `.codex/config.toml`. It supports the animation development
workflow; the site itself uses Motion and GSAP at runtime.

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Editing content

All editable data lives in [`src/data.js`](./src/data.js):

- `PROJECTS` — project name, description, project `link`, optional `repo` source
  link, and screenshot `image`. Screenshots live in `public/projects/`.
- `WORK_EXPERIENCE` — role, company, years and link
- `SOCIAL_LINKS` — connect section links
- `EMAIL` — contact address

`DISPLAY_NAME` sets the name and initials used on the page. The browser title
and description are in [`index.html`](./index.html).

Project cards render a placeholder when `image` is empty. Drop a screenshot
path (or a URL) into `image` to replace it.

## Structure

```
src/
├─ App.jsx                  page layout and animated 3D hero
├─ data.js                  editable site content
├─ index.css                Tailwind entry + theme + base styles
├─ components/
│  ├─ header.jsx
│  ├─ footer.jsx            footer
│  ├─ project-card.jsx      animated project showcase card
│  ├─ theme-provider.jsx    small Vite-friendly theme context
│  └─ ui/                   motion primitives (text effect, magnetic, ...)
├─ hooks/useClickOutside.js
└─ lib/
   ├─ theme.js              theme context + useTheme hook
   └─ utils.js              cn() helper
```

## Notes

- Dark mode is class-based. The inline script in `index.html` applies the
  stored theme before first paint to avoid a flash. The header toggle switches
  between light and dark; dark is used initially.
- The MDX blog from the original template is intentionally left out; this is a
  single-page portfolio.
