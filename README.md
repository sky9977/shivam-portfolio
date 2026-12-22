# SHIVAM.DEV — Personal Portfolio

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide icons

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check + production build into dist/
npm run preview    # serve the built site
```

## Fill in your details

| What | Where |
| --- | --- |
| Email, GitHub, LinkedIn | `src/data/profile.ts` (empty values are hidden on the live site and shown as yellow TODOs in `npm run dev`) |
| Hero photo | `src/assets/shivam-portrait.jpg` (replace the file, keep the name) |
| Hackathon dates and photos | `src/data/hackathons.ts` (instructions at the top of the file) |
| Projects | `src/data/projects.ts` — add `githubUrl` only when a public repo exists |
| Skills and learning list | `src/data/skills.ts` |
| Social preview image URL | `index.html` — make `og:image` a full URL once the site has a domain |

## Contact form (Web3Forms)

The form validates input but **cannot send anything until it is connected**; until then it says so honestly.

1. Go to https://web3forms.com, enter the email that should receive messages, and copy the access key they email you.
2. Copy `.env.example` to `.env` and paste the key after `VITE_WEB3FORMS_KEY=`.
3. On Vercel/Netlify, add the same `VITE_WEB3FORMS_KEY` environment variable and redeploy.

## Deadpool theme and the dance break

- Deadpool pictures (cut out from the images supplied) live in `src/assets/deadpool/`.
- The "Bye Bye Bye" dance scene from *Deadpool & Wolverine* loops **muted behind the whole site**
  (`src/components/BackgroundVideo.tsx`; change the clip or the looped part in `src/data/danceBreak.ts`).
  It's clear at the top of the page and darker behind the reading sections. Visitors with reduced motion or
  Data Saver on see a still frame until they press play. The clip is credited in the footer.
- It plays on its own (no controls); the chibi Deadpool dances along. Cards are see-through glass so the video shows in every section.
- Section headings reveal with a red comic swipe (`SlideReveal.tsx`).
- Deadpool, the poster artwork and the clip belong to Marvel/Disney. That's fine for a personal fan-themed
  page, but if you ever get a takedown request, swap the pictures in `src/assets/deadpool/`.

## Structure

```
src/
  components/  Navbar, Hero, HeroScene (3D), About, Education, Skills, Projects, ProjectVisuals,
               Hackathons, Learning, Contact, Footer, BackgroundVideo, DeadpoolMascot, ...
  data/        profile.ts, projects.ts, skills.ts, hackathons.ts, danceBreak.ts, types.ts
  hooks/       useScrollProgress, useActiveSection, useMediaQuery
  lib/         dance.tsx (dance mode state), youtube.ts (YouTube player loader), validate.ts (form rules)
```

Animations respect the visitor's "reduce motion" setting.
