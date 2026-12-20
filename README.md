# Eklavya Panchani — portfolio

Next.js 15 (App Router) + TypeScript + Tailwind 4, GSAP ScrollTrigger and Lenis.

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Pages
- `/` home: pinned scroll intro, work, about, approach, experience, testimonials, skills, contact form.
- `/work/[slug]` case study per project (problem, what I built, architecture decisions, stack, result, screens).
- `/resume` interactive résumé with sticky section tabs and PDF download.
- `/opengraph-image`, `/twitter-image`, `/apple-icon`, `/icon.svg` are generated share images and icons.

## Contact form → your inbox
The "Let's talk" form posts to `app/api/contact/route.ts`, which emails you through [Resend](https://resend.com).
1. Create a free Resend account and an API key.
2. Set env vars (locally in `.env.local`, on Vercel under Project → Settings → Environment Variables):
   - `RESEND_API_KEY` (required)
   - `CONTACT_TO_EMAIL` (defaults to the site email)
   - `CONTACT_FROM`: until you verify a domain in Resend, keep `Portfolio <onboarding@resend.dev>`;
     it only delivers to the email your Resend account uses. After verifying your domain, use e.g. `Portfolio <hello@yourdomain.com>`.
3. Replies go straight to the visitor (`reply_to` is set to their email).

Without a key the form shows "The form isn't connected yet" and offers your email instead.
Spam protection: hidden honeypot field, validation and a 5-per-10-minutes limit per IP.

Set `NEXT_PUBLIC_SITE_URL` to your live URL so share images get absolute links.

## Where to edit
- **All copy**: `lib/data.ts` (projects and case studies, experience, skills, testimonials, stats, résumé).
- **Photo**: `public/portrait.webp` (transparent cut-out). The share card uses `lib/og/portrait.png`.
- **Résumé PDF**: `public/Eklavya-Panchani-Resume.pdf`.
- **Project screenshots**: drawn mock screens live in `components/Mock.tsx`. To use a real image,
  render `<img src="/shots/x.webp" />` in place of `<Mock />`.
- **Testimonials** in `lib/data.ts` → `notes` are PLACEHOLDERS. Replace before going live.

## Theme
Light and dark. The first visit follows the system setting; the toggle in the header remembers the choice.
Colors are CSS variables at the top of `app/globals.css` (`:root` and `[data-theme="dark"]`).

## Motion
- Load: staggered rise of the hero + portrait blur-in, pulsing "available" badge.
- Pinned scroll intro (`components/Hero.tsx`): portrait flies into a framed card, scan line reveals
  case studies, 3D fan-out with three steps (one card at a time on phones), then stats. "Skip intro" jumps to Work.
- Reveal on scroll, timeline bars grow, nav shrink/active dot/progress line.
- `prefers-reduced-motion: reduce` skips GSAP, Lenis and the pinned intro entirely.
