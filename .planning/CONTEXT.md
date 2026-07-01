# Jahoush Builders Redesign — Domain Glossary

## Language

### Source Site
The current public Jahoush Builders WordPress website used as the extraction source.
**Avoid:** old site, legacy site unless discussing migration risk.

### Extracted Content
The local HTML, text, REST JSON, images, videos, and assets pulled from the Source Site.
**Avoid:** mock data, sample data, lorem ipsum.

### Project
A real Jahoush Builders construction or development entry, such as Damas Tower, Karimco 38, or Garden View 36.
**Avoid:** case study unless the redesigned page specifically frames it as an editorial story.

### Service
A Jahoush Builders business capability: construction, property development, rentals, or re-sales.
**Avoid:** feature, offering, module.

### Bilingual Content
English and Greek content presented as equal first-class website content.
**Avoid:** translation later, secondary language.

### Motion System
The defined animation rules for page transitions, scroll reveals, media hover states, and reduced-motion fallbacks.
**Avoid:** random animation, decorative movement.

### Local Build
The local Next.js development/build workflow used to verify the site without deployment.
**Avoid:** production deploy, Vercel preview.

## Relationships
- Source Site produces Extracted Content.
- Extracted Content becomes structured Website Content.
- Website Content powers Pages.
- Projects and Services are primary page types.
- Bilingual Content applies to navigation, page headings, body copy, CTAs, labels, and metadata.
- Motion System applies to every interactive and scroll-based visual transition.

## Flagged Ambiguities

### "All data"
Means public website data available through crawl, sitemap, REST API, page HTML, and downloadable public assets. It does not include private WordPress admin data.

### "Videos"
Currently 3 local video files are present in the latest extraction folder. Milestone 1 must verify whether they are usable site media or theme/plugin assets.
