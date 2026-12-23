# Northgate Dental, Altrincham

Sample clinic website built by [Riel Labs](https://riellabs.ng) as an outreach demo.
Northgate Dental is an example clinic, not a real practice.

Art direction: **Calm cinema**. A full-bleed clinic still with a slow Ken Burns zoom,
calm editorial type and a quiet scroll story. Brand palette only: night navy `#021925`,
deep ocean `#0B4F6C`, cerulean `#2A80A4`, white `#FFFFFF` and warm mist `#E8F0F3`.
Instrument Serif for display, Instrument Sans for body text.

## Stack

- Vite, React 19, TypeScript
- motion (motion/react) for the slot hold, the menu, the price picker, the mobile booking bar and the one-time section reveals
- Plain CSS for the hero load sequence and the Ken Burns zoom, so the first screen paints without JavaScript
- Hand-written CSS with custom properties; the page is prerendered to static HTML

## Commands

```bash
npm install
npm run dev       # local dev server at /clinic-demo/
npm run build     # typecheck, client build to docs/, prerender to static HTML
npm run preview   # preview the production build
```

## Photography

All photos are free Unsplash images, converted to WebP and stored in `public/images/`.

- `hero-clinic.webp`: Innova Implants, https://unsplash.com/photos/EyOml1yugrM
- `clinic-room.webp`: Harold Hisona, https://unsplash.com/photos/Bg81yWKZlMg
- `treatment-room.webp`: Katarzyna Zygnerska, https://unsplash.com/photos/44jaETSVX2I
- `t-checkups.webp`: Benyamin Bohlouli, https://unsplash.com/photos/e7MJLM5VGjY
- `t-whitening.webp`: Kamal Hoseinianzade, https://unsplash.com/photos/RCQnbyQsnUg
- `t-crowns.webp`: Harold Hisona, https://unsplash.com/photos/LOgBp87WzIk
- `t-aligners.webp`: Harold Hisona, https://unsplash.com/photos/uTUsnv_UCSQ
- `t-implants.webp`: Katarzyna Zygnerska, https://unsplash.com/photos/eHwRLpfHSKY
- `t-emergency.webp`: Ozkan Guner, https://unsplash.com/photos/rRgjO2Y1g1E
- `smile-avatar.webp`: Ryan H, https://unsplash.com/photos/2T9v9nxMgHw

## Deploy

The production build is written to `docs/` with base `/clinic-demo/`.
GitHub Pages serves `main` / `docs` at https://ajiboyg.github.io/clinic-demo/.
