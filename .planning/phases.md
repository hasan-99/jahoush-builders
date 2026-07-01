# Local Landing Page — Seed Phase Plan

Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4. Local-only. No database, no auth, no Vercel.

## Phase 1: Foundation & Design System
Goal: The site renders locally with tokens, typography, layout shell, bilingual route model, and base motion primitives.

Success criteria:
1. `npm run dev` renders locally.
2. `npm run typecheck` passes.
3. Design tokens are live in CSS.
4. Header, footer, language switch, and responsive page shell exist.

## Phase 2: Hero & Core Sections
Goal: Build the homepage hero and primary company/project sections with real extracted copy and media.

Success criteria:
1. Hero communicates Jahoush Builders in one glance.
2. Sections use real extracted copy and media.
3. English and Greek content structures exist.
4. Layout remains stable at mobile and desktop widths.

## Phase 3: Projects, Services, and Contact
Goal: Build projects index, project detail pages, services, about, and contact.

Success criteria:
1. All primary routes render locally.
2. Project cards and details use real extracted media.
3. Contact information matches extracted source data.
4. Missing source content is flagged, not invented.

## Phase 4: Polish & Local QA
Goal: Production-quality local site with animation, responsive QA, accessibility basics, and runbook.

Success criteria:
1. `npm run build` succeeds.
2. Responsive QA passes at 375, 768, 1440, and 1920 widths.
3. Motion respects `prefers-reduced-motion`.
4. Local runbook explains start/build/content update steps.
