# MicAngel Global Inc website

Next.js (App Router) on Node.js. Quote requests are saved in Supabase.

## Run
    npm install
    cp .env.example .env.local   # then fill it in
    npm run dev

Checks: `npm test`, `npm run lint`, `npm run build`.

## Supabase
1. Create a project.
2. Run `supabase/migrations/20261207000000_quote_requests.sql` in the SQL editor.
3. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (Settings > API keys, `sb_secret_...`).

Requests appear in Table Editor > `quote_requests`. **No email is sent when one arrives**, so someone must check the table.

## Deploy
Import the repo into Vercel (or any Node host: `npm run build && npm start`) and set the three variables from `.env.example`.

## Before launch
- Confirm the company name spelling and email in `lib/site.js`.
- Add opening hours (`app/contact/page.js`) and a data retention period (`app/privacy/page.js`).

## Scroll video in the home hero
The hero shows a drawn dot globe until these files exist in `public/hero/`, then switches to a video that moves with scrolling:

| File | Needed | What |
|---|---|---|
| `wide.mp4` | yes | 16:9 clip |
| `poster.jpg` | yes | shared inner-page artwork and fallback homepage still |
| `poster-start.jpg` | no | first frame of `wide.mp4`, shown before scrolling and as the still for reduced-motion and data-saver visitors |
| `tall.mp4`, `poster-tall.jpg` | no | portrait clip and its matching first frame |

Encode with frequent keyframes so scrubbing is smooth, no audio, then rebuild:

    ffmpeg -i flow-wide.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 27 -preset slow -g 6 -pix_fmt yuv420p -movflags +faststart public/hero/wide.mp4
    ffmpeg -i public/hero/wide.mp4 -frames:v 1 -q:v 4 public/hero/poster-start.jpg
    ffmpeg -i flow-tall.mp4 -an -vf "scale=1080:-2,fps=30" -c:v libx264 -crf 27 -preset slow -g 6 -pix_fmt yuv420p -movflags +faststart public/hero/tall.mp4
    ffmpeg -i public/hero/tall.mp4 -frames:v 1 -q:v 4 public/hero/poster-tall.jpg

Aim for under about 3 MB per video; raise `-crf` to shrink it.

The truck, ship, plane, water and cloud layers are in `public/media/`; their scroll motion is CSS in `app/globals.css`. How the page compares with the reference layout is recorded in `docs/parity.md`.

The globe and footer map dots come from public-domain Natural Earth land data (via world-atlas).
