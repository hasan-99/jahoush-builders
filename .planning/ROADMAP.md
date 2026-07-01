# Roadmap — Milestone 1

## Milestone 1: Source, Structure, and Design Foundation

### Phase 1: Extraction Audit and Gap Report
Tasks:
- Read the latest extraction folder and produce a stable inventory.
- Confirm real counts for pages, images, videos, docs, and API records.
- Identify duplicate pages, sitemap-only entries, partial downloads, and missing PDFs/docs.
- Write a gap report under `content/extracted`.

Verification:
- Counts are traceable to local files.
- Videos and docs are explicitly marked present/absent.
- No UI build starts from unverified assumptions.

### Phase 2: Content Schema
Tasks:
- Define TypeScript data shapes for projects, services, media, contact details, and bilingual copy.
- Decide slug and route structure for English/Greek.
- Create seed content files from extracted source data.

Verification:
- Schema supports all current project/service pages.
- English and Greek fields are represented.
- Missing copy is marked as `needsSource`, not invented.

### Phase 3: Design System and Shell
Tasks:
- Implement OKLCH CSS variables and typography.
- Build local header, footer, language toggle, and page shell.
- Establish spacing, section rhythm, card rules, and media frame rules.

Verification:
- Local dev server renders the shell.
- Spacing holds at mobile and desktop widths.
- No placeholder design language remains.

### Phase 4: Base Motion Primitives
Tasks:
- Add reusable motion classes/tokens.
- Implement reduced-motion fallback.
- Add simple reveal and hover patterns for later page sections.

Verification:
- Motion does not move layout dimensions.
- Reduced-motion mode disables non-essential movement.
- Components can use shared motion primitives.

## Ready for M2 When
- `npm run typecheck` passes.
- The local shell runs.
- Source content inventory is documented.
- Design tokens are live.
- M2 page build can use structured content instead of raw scraped HTML.
