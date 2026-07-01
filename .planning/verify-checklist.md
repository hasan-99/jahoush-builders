# Local Website — Definition of Done

## Build
- [ ] `npm run typecheck` exits 0.
- [ ] `npm run build` succeeds locally.
- [ ] `npm run dev` serves the site locally with no blocking console errors.

## Design
- [ ] DESIGN.md is followed.
- [ ] OKLCH tokens are used; no raw black/white identity.
- [ ] Distinctive typography is used and Greek text is readable.
- [ ] 8px grid and fluid page padding are respected.
- [ ] Responsive QA covers 375, 768, 1440, and 1920 widths.

## Content
- [ ] Real extracted content only.
- [ ] English and Greek content paths exist.
- [ ] Missing source content is flagged instead of invented.
- [ ] Projects, services, about, and contact content are traceable to extraction files.

## Motion
- [ ] Motion uses shared timing/easing tokens.
- [ ] `prefers-reduced-motion` is respected.
- [ ] Animation does not cause text overlap or layout shift.

## Media
- [ ] Images have useful alt text.
- [ ] Videos are verified and have fallback posters or static alternatives.
- [ ] Heavy media does not block first paint.

## Out of Scope
- No Supabase.
- No Vercel.
- No auth.
- No CMS/admin panel.
