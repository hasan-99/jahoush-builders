# Jahoush Builders Redesign

Local-only bilingual redesign project for Jahoush Builders, initialized through `/qualia-new`.

## Run

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Constraints

- No Vercel requirement.
- No Supabase.
- No auth.
- Uses extracted local source content from `../extractions/jahoushbuilders-20260701-201105`.
- Planning starts at `/qualia-plan 1`.

## Where Things Live

- `app/page.tsx` — current scaffold homepage.
- `app/globals.css` — imports token CSS.
- `app/styles/tokens.css` — generated local design tokens.
- `.planning/` — Qualia project substrate.
- `content/extracted/` — extraction summary and future normalized inventory.
