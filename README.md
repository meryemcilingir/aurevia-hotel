# AUREVIA — Mediterranean Hotel & Resort (concept demo)

A fictional luxury resort website built as a design demonstration. No real
property, reservations, payments or enquiries exist behind it.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
# production check
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://aurevia.example.com`) before
deploying so Open Graph image URLs are absolute and correct.

## Pages

| Route | Content |
| --- | --- |
| `/` | Pinned, scroll-scrubbed entrance video → lobby, rooms, spa, dining, resort life, booking CTA |
| `/rooms` | Editorial panels for the three room categories |
| `/rooms/[slug]` | Reusable room template (Ocean Suite opens with a scroll-scrubbed walkthrough) |
| `/experiences` | Spa & Wellness (scroll-linked spa video), Indoor Pool, Sun Terrace, Private Experiences, demo enquiry |
| `/dining` | Hero, philosophy, open kitchen, signature cuisine (illustrative menu), gallery, demo enquiry |
| `/gallery` | Filterable asymmetric grid (GSAP Flip) with keyboard/swipe lightbox; `?category=` deep links |
| `/book` | Demo reservation flow with validation, live summary and a DEMO ONLY confirmation |

## Media

All media is mapped in [`lib/media.ts`](lib/media.ts), with each entry naming
its original source file.

- `public/images/`, `public/videos/` — supplied originals, untouched.
- `assets/photos/`, `assets/posters/` — WebP masters imported by `next/image`.
- `public/media/video/` — scroll-scrub copies of each video (every frame a
  keyframe, index at the start, no audio) at 1080p and 720p. The originals
  have a single keyframe, which makes reverse scrubbing stutter.

To regenerate a scrub copy with ffmpeg:

```bash
ffmpeg -i public/videos/entrance.mp4 -an -c:v libx264 -preset slow -crf 23 \
  -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart \
  public/media/video/entrance-scrub-1080.mp4
# 720p: add -vf scale=1280:-2 and use -crf 24
```

## Motion

- `components/motion/usePageMotion.ts` — attribute-driven reveals
  (`data-split`, `data-reveal`, `data-mask`, `data-parallax`, `data-rule`),
  run per route from `app/template.tsx`.
- `lib/video-scrubber.ts` — seek-managed video scrubbing (one seek in flight,
  latest target wins), used by `HomeHero` and `ScrollVideo`.
- `prefers-reduced-motion`: no pinning, no video downloads, still frames and
  fully visible content.
