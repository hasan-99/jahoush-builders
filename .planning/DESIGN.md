# Design Direction — Jahoush Builders Redesign

## 1. Direction Commit
- **Aesthetic direction:** luxury industrial.
- **Color strategy:** Committed.
- **Scene sentence:** A property buyer reviews premium Cyprus development projects on a large desktop display in a bright office, then checks details again on mobile before calling.
- **Differentiation:** The site feels like an architectural portfolio with the clarity of a sales tool.

## 2. Color
Use OKLCH tokens only. No raw black or white.

Core palette:
- `--paper`: `oklch(0.985 0.006 92)`
- `--ink`: `oklch(0.205 0.018 85)`
- `--muted`: `oklch(0.53 0.025 82)`
- `--line`: `oklch(0.84 0.018 88)`
- `--gold`: `oklch(0.69 0.13 82)`
- `--copper`: `oklch(0.58 0.14 48)`
- `--stone`: `oklch(0.73 0.025 105)`
- `--steel`: `oklch(0.45 0.035 235)`
- `--deep`: `oklch(0.18 0.025 88)`

## 3. Typography
- Display: `Cormorant Garamond` or `Canela`-like high-contrast serif.
- Body: `Satoshi` or `General Sans` style.
- Greek text must be tested for accents, line-height, and uppercase readability.
- Avoid Inter, Roboto, Arial, Helvetica, and generic system-first visual identity.

## 4. Spacing
- Base grid: 8px.
- Page padding: `clamp(20px, 4vw, 72px)`.
- Section rhythm: 96px desktop, 64px tablet, 48px mobile.
- Cards: max 8px radius; no card-inside-card layouts.
- Hero must leave a hint of the next section visible on desktop and mobile.

## 5. Components
- Navigation: bilingual toggle, project category links, compact contact CTA.
- Hero: full-bleed real project image/video with readable overlay and strong first-viewport brand signal.
- Project index: filterable visual grid with stable card dimensions.
- Project detail: media gallery, stats, project narrative, availability/specification tables.
- Services: concise service entries with real extracted copy.
- Contact: phone, email, address, hours, and map/link treatment.

## 6. Depth
Use subtle OKLCH-tinted shadows:
- Level 1: soft lift for media hover.
- Level 2: sticky nav and language switcher.
- Level 3: modal/lightbox only if implemented.

## 7. Motion
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Scroll reveals: restrained fade/translate for headings, media, and metrics.
- Hover: image scale within fixed frame, gold line reveal, button icon motion.
- Page transitions: local route-level fades only if they do not delay interaction.
- Respect `prefers-reduced-motion`.
- No bounce animations.

## 8. Iconography
Use one icon family only: lucide-react if icons are needed.

## 9. Responsive
Mobile-first. Required QA widths: 375, 768, 1440, 1920.

## 10. Anti-Pattern Checklist
- No lorem ipsum.
- No generic stock imagery.
- No purple/blue SaaS gradient look.
- No dark overlays that make project images hard to inspect.
- No text overlap at any viewport.
- No negative letter-spacing.
- No font-size based on viewport width.
- No raw hex colors in JSX.
