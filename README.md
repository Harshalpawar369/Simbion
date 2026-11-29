# Simbian Concept Landing Page

An unofficial concept redesign of the Simbian website. It has a cursor-scrubbed video hero, a glass About section with a scroll text-pull effect, a horizontal-scroll customer cards section, and a footer.

Not affiliated with Simbian.

**Built with:** React, TypeScript, Vite, Tailwind CSS, Framer Motion

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/Harshalpawar369/Simbion.git
cd Simbion
npm install
npm run dev
```

Open the address printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build locally
```

## Environment variable (optional)

Create a `.env` file so SEO links use your real domain:

```
VITE_SITE_URL=https://your-domain.com
```

## Deploy to Vercel

1. Push the repo to GitHub.
2. In Vercel, choose **Add New Project** and import `Simbion`.
3. Keep the detected settings (Framework: Vite, Build: `npm run build`, Output: `dist`).
4. Add `VITE_SITE_URL` under Environment Variables, then deploy.

## Project structure

```
src/
  App.tsx
  components/
    Navbar.tsx    Hero.tsx    About.tsx
    Why.tsx       Cards.tsx   Footer.tsx
    ScrubVideo.tsx            Seo.tsx
public/
  assets/         background video
```

## Notes

- The background video must exist at the path set in `ScrubVideo.tsx` (inside `public/`). Keep it under GitHub's 100 MB file limit and compress it for faster loading.
- Add a 1200×630 `public/og-image.png` for link previews.