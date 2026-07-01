# Jahoush Builders Redesign — Project

## Summary
Build a local-only, premium bilingual redesign of the Jahoush Builders website using the extracted source content from `https://jahoushbuilders.com/`.

## Client
Jahoush Builders / local redesign project.

## Core Value
Turn the existing WordPress content, project media, and company story into a modern, carefully spaced, animated English/Greek website that makes the company feel established, precise, and high-end.

## Stack
- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Static/local content only
- No Supabase
- No Vercel requirement

## Source Data
Primary extracted source: `C:\Users\hasan\Projects\Hasan-apps\extractions\jahoushbuilders-20260701-201105`

Current known extracted inventory:
- 66 HTML pages
- 66 text extracts
- 13 REST/sitemap/API files
- 2319 image files
- 3 video files
- 70 code assets
- 1 font file

## Active Requirements
- Use real extracted content and assets.
- Provide English and Greek content paths.
- Create a content model for projects, services, company facts, contact details, and media.
- Build a premium visual system with disciplined spacing and responsive layout.
- Include animation and micro-interactions without hurting accessibility.
- Keep the project runnable locally.

## Out of Scope
- Supabase
- Auth
- Vercel deployment
- CMS/admin panel
- Invented content

## Decisions
| Decision | Status | Notes |
| --- | --- | --- |
| Local-only static site | Accepted | User explicitly requested no Vercel or Supabase. |
| Bilingual English/Greek | Accepted | Both languages are product requirements, not a later add-on. |
| Extracted content as source of truth | Accepted | Missing data must be flagged, not fabricated. |
