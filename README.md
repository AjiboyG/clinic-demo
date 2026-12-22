# Northgate Dental, Altrincham

Sample clinic website built by [Riel Labs](https://riellabs.ng) as an outreach demo.
Northgate Dental is an example clinic, not a real practice.

Art direction: **Enamel and Cobalt**. Ink, porcelain, cobalt, ice and enamel white.
Syne for display, Instrument Sans for body text.

## Stack

- Vite, React 19, TypeScript
- motion (motion/react) for the hero sequence, slot hold, treatment switch and form states
- Hand-written CSS with custom properties

## Commands

```bash
npm install
npm run dev       # local dev server at /clinic-demo/
npm run build     # typecheck, client build to docs/, prerender to static HTML
npm run preview   # preview the production build
```

## Deploy

The production build is written to `docs/` with base `/clinic-demo/`.
GitHub Pages serves `main` / `docs` at https://ajiboyg.github.io/clinic-demo/.
