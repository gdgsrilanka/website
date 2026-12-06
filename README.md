# GDG Sri Lanka website

The community website for Google Developer Groups Sri Lanka, built with [Next.js](https://nextjs.org) (App Router, TypeScript) and exported as a static site.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev       # http://localhost:3000
```

`npm run build` writes the finished static site to `out/`, ready for Firebase Hosting, GitHub Pages, Netlify or any static host. `npm start` serves that build locally, and `npm run lint` type-checks the project.

## Live events and community membership

The Events section loads active ongoing and upcoming events at runtime from Community Admin's `GET /api/events.json`, so publishing an event does not require rebuilding this static site. Production uses `https://admin.gdgsrilanka.org`; local development uses the `dev-db` Community Admin deployment. Override either with `NEXT_PUBLIC_COMMUNITY_ADMIN_ORIGIN`.

The membership card signs visitors in with Google and sends their Firebase ID token to `POST /api/members/register`. Community Admin verifies the token and records a non-privileged member under `users/{uid}` for admins and organizers to see under **Community people → Members**. Enable Google Authentication and authorize `gdgsrilanka.org`, `www.gdgsrilanka.org`, `localhost`, and any deployment domains in the Firebase console. Deploy Community Admin before this site.

## Where things live

| What | Where |
| --- | --- |
| All page text, events, gallery slots, links | `data/site.ts` |
| Page layout, fonts, light/dark set-up | `app/layout.tsx` |
| Section order | `app/page.tsx` |
| Page sections, one component + CSS module each | `components/` |
| Parallax intro, logo flight | `components/Intro.tsx` |
| Light/dark switch | `components/ThemeToggle.tsx` |
| Live DevFest countdown | `components/Countdown.tsx` |
| Colours for both themes, shared styles | `app/globals.css` |
| Images (scene layers, footer art, GDG icon) | `public/images/` |

### Adding photos

Put the image in `public/images/` (for example `public/images/events/devfest-2025.jpg`), then set its path in `data/site.ts`. For example, set `image: '/images/events/devfest-2025.jpg'` on a past event or a gallery slot. Slots without an image show a labelled placeholder.

Anything in `[brackets]` in `site.ts` is a placeholder waiting for real details.

### Technology logos

The "Technologies we talk about" section lists `technologies` from `data/site.ts`. Each card uses a current full-colour product mark or official wordmark from `public/images/tech/`, displayed on a white logo surface so approved brand colours remain readable in both themes. Product marks without a public wordmark are paired with a plain-text product name. The logos remain trademarks of their owners.

### The intro scene

The opening scene is made of four depth layers, each with a day and a night version, in `public/images/scene/`:

- `sky`: the sky, with extra room at the top so it can drift
- `far`: the distant hills and Adam's Peak
- `land`: the landmarks and the water
- `fore`: the tea bushes in front

Each image is 3344 × 3002 px (2× for sharp screens) and bottom-aligned. As you scroll, each layer drifts at its own speed (`SPEED` in `Intro.tsx`). The official GDG Sri Lanka logo (with "welcome to" above it) sits between the far hills and the landmarks, so it sinks behind them, while the GDG icon glides into the menu bar. The title's position and size come from the stupa spire's position (`SPIRE_ROW`). If you replace the artwork, update `SPIRE_ROW` to match.

### Logos

All logos are the official files from [gdgsrilanka/brand-assets](https://github.com/gdgsrilanka/brand-assets), resized for the web, in `public/images/logos/`. Each has a `-light` version (colour, for light backgrounds) and a `-dark` version (white text, for dark backgrounds), and the page shows the right one for the theme. `components/Logo.tsx` renders them. Its `GDG` constants hold the official mark-to-name proportions of the GDG Sri Lanka lockup, so the intro can fly the mark on its own and still line up exactly. Follow the brand guidelines: never recolour, stretch or redraw a logo, and keep clear space of at least the mark's height around it.

### Light and dark mode

Light mode is the default. A small script in `app/layout.tsx` applies the visitor's saved choice before the first paint, so the page never flashes the wrong theme. Switching themes reveals the new theme as a circle that spreads from the switch you pressed until it fills the screen (about 0.45 s, using the browser's View Transitions). Browsers without View Transitions ease the colours instead. In the intro, the night scene fades in over the day one (or the reverse), and the moon (`night-moon.webp`, its own image in the sky layer) rises from behind the hills when the page goes dark and sets when it goes light. Theme colours are CSS variables in `globals.css`.

## Licence

MIT. See `LICENSE`.
