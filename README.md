# Jahoush Builders Website

Premium construction company website for **J.B. Jahoush Builders LTD**, a Cyprus-based construction, development, rentals, and re-sales company serving residential, commercial, and development clients.

**Live site:** https://hasan-99.github.io/jahoush-builders/  
**Repository:** https://github.com/hasan-99/jahoush-builders

## Project Type

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI Runtime | React 19 |
| Language | TypeScript |
| Styling | Global CSS, Tailwind CSS toolchain, custom design tokens |
| Animation | CSS motion, canvas text animation, GSAP-powered first-load loader |
| QA | Playwright |
| Output | Static export for GitHub Pages |
| Deployment | GitHub Pages from `gh-pages` branch |

## Page Screenshots

### Home

![Jahoush Builders home page](docs/readme/home.png)

### Services

![Jahoush Builders services page](docs/readme/services.png)

### Projects

![Jahoush Builders projects page](docs/readme/projects.png)

### Contact

![Jahoush Builders contact page](docs/readme/contact.png)

## Company Information

J.B. Jahoush Builders LTD is a general construction company founded in 2011 by Alexis Evad Jahoush, Civil Engineer. The company has undertaken multidisciplinary projects across Cyprus and continues to move toward larger A-Class projects.

The website positions the company around controlled delivery: clear project briefs, engineering discipline, site coordination, procurement control, quality checks, and direct communication from first enquiry to handover.

### Company Proof Points

| Metric | Value |
| --- | --- |
| Years of experience | 14+ |
| Construction projects | 310 |
| Development projects | 28 |
| Staff | 76 |
| Service area | Cyprus |
| Office base | D1. Arch. Makarios III Ave., Pallouriotissa, Nicosia |

## Services

### Construction

General construction for residential and commercial projects, with site coordination, engineering control, subcontractor alignment, material movement, quality checks, and handover discipline.

### Property Development

Development work shaped around location, feasibility, construction method, long-term value, buyer expectations, budget route, and controlled delivery from brief to completion.

### Rentals and Re-sales

A practical route for prospects who need availability, pricing, specifications, viewing support, and direct company guidance before making the next decision.

### Additional Service Themes

- Residential construction
- Commercial construction
- Renovations
- Interior fit-out
- Project management
- Availability and brochure requests
- Buyer qualification and viewing route

## Website Routes

| Route | Purpose |
| --- | --- |
| `/` | Main brand homepage with hero, stats, company story, animation, and footer |
| `/services` | Dedicated services page with construction capability, 3D preview section, process flow, and consultation CTA |
| `/projects` | Project portfolio with status, location, price, area, and project cards |
| `/projects/[slug]` | Project detail pages for Karimco 40, Damas tower, Eleftherias Square Nicosia, and The Asteroid |
| `/blog` | Construction journal index |
| `/blog/[slug]` | Article detail pages |
| `/contact` | Consultation form, office details, social links, map route, and enquiry guidance |
| `/sitemap.xml` | Search engine sitemap |
| `/robots.txt` | Static robots file |

## Site Flow

```mermaid
flowchart LR
  A[Visitor lands on Home] --> B[Reviews company proof]
  B --> C{Intent}
  C -->|Needs a build| D[Services]
  C -->|Wants availability| E[Projects]
  C -->|Needs guidance| F[Blog]
  D --> G[Contact Form]
  E --> G
  F --> G
  G --> H[Office routes enquiry]
```

## Service Delivery Model

```mermaid
flowchart TD
  A[First message] --> B[Project location]
  B --> C[Project type]
  C --> D[Scope of work]
  D --> E[Timeline]
  E --> F[Budget range if available]
  F --> G[Office review]
  G --> H[Next useful action]
```

## Folder Structure

```text
.
├── app/
│   ├── blog/
│   │   ├── [slug]/page.tsx
│   │   ├── blog-data.ts
│   │   └── page.tsx
│   ├── contact/
│   │   ├── contact-page-client.tsx
│   │   └── page.tsx
│   ├── projects/
│   │   ├── [slug]/page.tsx
│   │   ├── page.tsx
│   │   └── project-data.ts
│   ├── services/page.tsx
│   ├── jahoush-site.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── site-loader.tsx
│   ├── service-model-viewer.tsx
│   └── ui/
├── lib/
│   └── site-paths.ts
├── public/
│   └── source-assets/
├── docs/
│   └── readme/
├── .github/
│   └── workflows/pages.yml
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Architecture Notes

```mermaid
flowchart TB
  A[Next.js App Router] --> B[Static Export]
  B --> C[GitHub Pages]
  A --> D[Route Pages]
  D --> E[Shared Header]
  D --> F[Shared Footer]
  D --> G[Project Data]
  D --> H[Blog Data]
  D --> I[Public Assets]
  I --> J[GitHub Pages base path helper]
```

The app is configured for static hosting. `lib/site-paths.ts` centralizes asset path handling so images, video, icons, metadata, and route assets work under the GitHub Pages base path.

## Project Data

Project cards and detail pages are driven from `app/projects/project-data.ts`.

Featured projects include:

- Karimco 40
- Damas tower
- Eleftherias Square Nicosia
- The Asteroid

Each project can include:

- Slug
- Name
- Category
- Location
- Status
- Price
- Area
- Segment
- Main image
- Gallery images
- Description
- Specification rows

## Blog Content

Article data is managed in `app/blog/blog-data.ts`. The current journal covers construction partner selection, energy direction, residential coordination, development brochures, urban projects, materials, controlled handover, Nicosia development trends, and off-plan buyer questions.

## Contact and Business Details

| Item | Value |
| --- | --- |
| Office | +357 22003575 |
| Mobile | +357 99254691 |
| Email | info@jahoushbuilders.com |
| Address | D1. Arch. Makarios III Ave., Pallouriotissa, Nicosia |
| Business hours | Monday - Friday, 08:00 - 16:00 |
| Weekend/public holidays | By appointment |
| Facebook | https://www.facebook.com/JBJahoushBuilders/ |
| Instagram | https://www.instagram.com/jahoushbuilders/ |

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Static Export and GitHub Pages

The production site is exported as static files for GitHub Pages.

```bash
$env:GITHUB_ACTIONS="true"
$env:NEXT_PUBLIC_SITE_URL="https://hasan-99.github.io/jahoush-builders"
npm run build
```

The generated output is published from the `gh-pages` branch.

## Deployment URL

```text
https://hasan-99.github.io/jahoush-builders/
```
