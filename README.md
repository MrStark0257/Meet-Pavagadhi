# Meet Pavagadhi | Portfolio

Personal portfolio of **Meet Pavagadhi**, founder of [Nexveda Technology](https://nexvedatechnology.com/), 3D animator and web developer based in Surat, India.

**Live site:** https://meet-pavagadhi.vercel.app

## What's inside

- **Hero, About, Expertise, Skills**: profile, experience timeline, software toolset and service areas
- **Projects**: live client work (FETC, AuraVoyage, Verdora, Aether, Havenix, Atelier Vesper) with presentation mockups
- **Graphic Design**: folder-style gallery of brand campaigns, posters, social creatives and illustrations with a lightbox
- **Contact**: contact form that sends email through a serverless function, plus Calendly booking

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) and [Framer Motion](https://motion.dev) for animation
- [Nodemailer](https://nodemailer.com) in a Vercel serverless function (`api/send-email.js`)
- Hosted on [Vercel](https://vercel.com) with Analytics and Speed Insights

## Run locally

```bash
npm install
npm run dev      # http://localhost:4000
npm run build    # production build in dist/
npm run lint
```

## Contact form setup

The form posts to `/api/send-email`, which needs these environment variables (in Vercel, or in `.env.local` for `vercel dev`):

| Variable | Description |
|---|---|
| `SMTP_USER` | Gmail address that sends the mail |
| `SMTP_PASS` | Gmail [app password](https://myaccount.google.com/apppasswords) |
| `TO_EMAIL` | Inbox that receives messages (optional) |
| `SMTP_HOST`, `SMTP_PORT` | Only needed for a non-Gmail SMTP server |

Never commit `.env.local`; it is already in `.gitignore`.

## Project structure

```
api/send-email.js        Serverless contact form handler
public/                  Favicon, share preview image, robots.txt, sitemap.xml
src/components/          One component per page section
src/assets/              Project mockups and graphic design work (WebP)
src/utils/               Helpers (pauses off-screen animations for smooth scrolling)
```

---

© Meet Pavagadhi. All rights reserved.
