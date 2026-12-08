# Md Adnan Khan, portfolio

Next.js 15 (static export) + TypeScript + three.js. Three screens:

1. **Intro**: MotionSites "Digital Director" layout, your cut-out portrait in the middle with your name huge behind it.
2. **Work**: MotionSites "Video Ribbon" scroll. Eight cards (5 live sites + 3 backend projects) spiral past, then six land in a grid. Click a card to open it.
3. **Closing**: experience and contact.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint && npm run typecheck
```

## Edit

- Text, links, experience: `app/content.ts`
- Ribbon videos: `public/work/*.mp4` (1280x805 or any 16:10-ish clip). The order is set in `app/content.ts`.
- Hero portrait (cut-out, transparent): `public/person.webp` and `public/person-640.webp` (mobile)

## Deploy

`npm run build` writes static files to `out/`. Upload it to Vercel, Netlify or Cloudflare Pages.
# adnan-portfolio
