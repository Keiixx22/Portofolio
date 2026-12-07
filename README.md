# Pandu — Portfolio

A minimal one-page personal website, ported from the [Nim](https://github.com/ibelick/nim)
template by [@ibelick](https://github.com/ibelick) into Vite + React.

## Stack

- [Vite](https://vite.dev) + React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (`motion/react`) for the animations
- [Lucide](https://lucide.dev) icons

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Editing content

All editable data lives in [`src/data.js`](./src/data.js):

- `PROJECTS` — project name, description, live `link`, optional `repo` source
  link, and media (`image` or `video`). Screenshots live in `public/projects/`.
- `WORK_EXPERIENCE` — role, company, years and link
- `SOCIAL_LINKS` — connect section links
- `EMAIL` — contact address

The name and role in the header are in
[`src/components/header.jsx`](./src/components/header.jsx), and the intro
paragraph is in [`src/App.jsx`](./src/App.jsx).

Project cards render a generated placeholder when neither `image` nor `video`
is set. Drop a screenshot path (or a URL) into `image` to replace it.

## Structure

```
src/
├─ App.jsx                  page layout (intro, projects, experience, connect)
├─ data.js                  editable site content
├─ index.css                Tailwind entry + theme + base styles
├─ components/
│  ├─ header.jsx
│  ├─ footer.jsx            footer + light/dark/system switch
│  ├─ project-card.jsx      project card with morphing dialog
│  ├─ theme-provider.jsx    small Vite-friendly theme context
│  └─ ui/                   motion primitives (text effect, magnetic, ...)
├─ hooks/useClickOutside.js
└─ lib/
   ├─ theme.js              theme context + useTheme hook
   └─ utils.js              cn() helper
```

## Notes

- Dark mode is class-based (`@custom-variant dark` in `src/index.css`). The
  inline script in `index.html` applies the stored theme before first paint to
  avoid a flash.
- The MDX blog from the original template is intentionally left out; this is a
  single-page portfolio.
