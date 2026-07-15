export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-a-construction-partner-in-cyprus",
    title: "How to choose a construction partner in Cyprus",
    excerpt: "The signals that separate a dependable builder from a risky appointment before a project begins.",
    category: "Construction",
    date: "2026-06-12",
    readTime: "4 min read",
    image: "/source-assets/optimized/construction-site-1000.webp",
    sections: [
      {
        heading: "Start with delivery discipline",
        body: "A strong construction partner is not defined only by the final image. The daily rhythm matters: site coordination, supplier control, engineering decisions, documentation, and the ability to keep work moving without losing quality.",
      },
      {
        heading: "Review real project evidence",
        body: "Ask for completed work, active sites, technical details, and a clear explanation of how the team handled changes. Real projects reveal how a builder manages pressure, materials, sequencing, and communication.",
      },
      {
        heading: "Look for clarity before price",
        body: "A low number without a clear scope can become expensive later. The right partner explains assumptions, exclusions, timelines, and risk areas early so the client understands what is being built and how it will be delivered.",
      },
    ],
  },
  {
    slug: "a-class-energy-buildings-nicosia",
    title: "Why A-class energy direction matters in Nicosia homes",
    excerpt: "Energy performance is not just a label. It shapes comfort, operating cost, and long-term value.",
    category: "Energy",
    date: "2026-06-18",
    readTime: "3 min read",
    image: "/source-assets/optimized/garden-view-brochure-1000.webp",
    sections: [
      {
        heading: "Comfort starts with the envelope",
        body: "Better energy direction begins with the building envelope: insulation, glazing, thermal bridges, orientation, and air control. These choices affect how a home feels every day, especially through Cyprus summers.",
      },
      {
        heading: "Operating cost is part of value",
        body: "A well-planned energy strategy can reduce waste and improve future resale appeal. Buyers increasingly compare not only location and finishes, but also how efficiently a property performs over time.",
      },
      {
        heading: "Plan it early",
        body: "Energy performance is hardest to improve after construction starts. The best outcomes come when engineering, materials, and layout decisions are aligned from the design and procurement stage.",
      },
    ],
  },
  {
    slug: "site-coordination-for-residential-projects",
    title: "Site coordination lessons for residential projects",
    excerpt: "How sequencing, trades, and quality checks keep residential developments moving.",
    category: "Delivery",
    date: "2026-06-24",
    readTime: "5 min read",
    image: "/source-assets/optimized/team-project-1200.webp",
    sections: [
      {
        heading: "The schedule is a living system",
        body: "Residential construction depends on many linked trades. When one activity shifts, the builder must understand the effect on procurement, inspections, access, and follow-on work.",
      },
      {
        heading: "Quality checks should be routine",
        body: "Quality is easier to protect when checks happen throughout the process, not only at handover. Site teams need clear standards for structure, services, waterproofing, finishes, and documentation.",
      },
      {
        heading: "Communication removes friction",
        body: "Clients, consultants, subcontractors, and suppliers all need timely information. A coordinated site reduces uncertainty because responsibilities and next decisions are visible.",
      },
    ],
  },
  {
    slug: "reading-a-new-development-brochure",
    title: "How to read a new development brochure like a professional",
    excerpt: "What buyers should check beyond renders, room names, and headline prices.",
    category: "Buyers",
    date: "2026-07-01",
    readTime: "4 min read",
    image: "/source-assets/optimized/karimco-brochure-1000.webp",
    sections: [
      {
        heading: "Check the practical details",
        body: "A brochure should help you understand the real home: internal areas, covered verandas, parking, storage, orientation, access, and proximity to daily services.",
      },
      {
        heading: "Ask about specification depth",
        body: "Finishes, windows, insulation, mechanical systems, kitchens, bathrooms, and electrical provisions should be described clearly. The more precise the specification, the fewer surprises later.",
      },
      {
        heading: "Understand the timeline",
        body: "Delivery dates should be discussed with context. Buyers should ask what stage the project is in, what approvals are complete, and how progress will be communicated.",
      },
    ],
  },
  {
    slug: "urban-projects-and-public-realm",
    title: "What urban projects teach private developments",
    excerpt: "Public-space thinking can improve arrival, movement, lighting, and everyday experience.",
    category: "Urban Design",
    date: "2026-07-04",
    readTime: "4 min read",
    image: "/source-assets/optimized/eleftheria-square-1200.webp",
    sections: [
      {
        heading: "Arrival matters",
        body: "Urban projects show how first impressions are shaped by movement, visibility, lighting, landscape, and material transitions. Private developments benefit from the same attention.",
      },
      {
        heading: "Movement should feel natural",
        body: "Good design makes circulation easy to understand. Entrances, parking, stairs, lifts, and shared spaces should reduce confusion rather than create it.",
      },
      {
        heading: "Lighting changes perception",
        body: "Night-time lighting can make a project feel safer, more refined, and more usable. It should support architecture and landscape instead of simply illuminating surfaces.",
      },
    ],
  },
  {
    slug: "materials-that-age-well-in-cyprus",
    title: "Materials that age well in Cyprus conditions",
    excerpt: "Durability depends on sun exposure, maintenance, detailing, and honest specification choices.",
    category: "Materials",
    date: "2026-07-06",
    readTime: "5 min read",
    image: "/source-assets/optimized/hero-project-1000.webp",
    sections: [
      {
        heading: "Climate is a design constraint",
        body: "Cyprus buildings face strong sun, heat, dust, seasonal rain, and coastal influences in some locations. Material choices should respect those conditions from the start.",
      },
      {
        heading: "Details protect finishes",
        body: "The best material can fail when detailing is weak. Drainage, edges, fixings, waterproofing, movement joints, and maintenance access all shape long-term performance.",
      },
      {
        heading: "Durability should be visible",
        body: "Clients should be able to understand why a material was chosen. Honest specification connects appearance, cost, maintenance, and expected life.",
      },
    ],
  },
  {
    slug: "from-design-to-handover",
    title: "From design to handover: what a controlled build looks like",
    excerpt: "A practical overview of the phases that turn a concept into a finished building.",
    category: "Process",
    date: "2026-07-05",
    readTime: "5 min read",
    image: "/source-assets/optimized/asteroid-gallery-1000.webp",
    sections: [
      {
        heading: "Preparation sets the project tone",
        body: "Before construction accelerates, the team needs aligned drawings, approvals, procurement priorities, cost clarity, and a realistic programme.",
      },
      {
        heading: "Execution needs constant control",
        body: "During the build, site leadership balances safety, quality, sequencing, cost, and consultant coordination. Control is visible in how quickly issues are identified and resolved.",
      },
      {
        heading: "Handover is not an afterthought",
        body: "A strong handover includes finishing checks, documentation, client guidance, and a clear path for any final items. It is the last proof of delivery discipline.",
      },
    ],
  },
  {
    slug: "nicosia-property-development-trends",
    title: "Nicosia property development trends to watch",
    excerpt: "Location, energy, compact living, and practical amenities are shaping buyer expectations.",
    category: "Development",
    date: "2026-07-06",
    readTime: "4 min read",
    image: "/source-assets/optimized/eleftheria-night-panorama-1600.webp",
    sections: [
      {
        heading: "Convenience remains powerful",
        body: "Buyers continue to value access to schools, work, shops, main roads, and services. Strong locations reduce daily friction and support long-term demand.",
      },
      {
        heading: "Efficient layouts matter",
        body: "Compact does not need to feel compromised. Smart storage, useful verandas, natural light, and clear room proportions can make homes feel generous.",
      },
      {
        heading: "Amenities must be practical",
        body: "Covered parking, storage, energy performance, and building management details can influence buying decisions as much as visual style.",
      },
    ],
  },
  {
    slug: "questions-before-buying-off-plan",
    title: "Questions to ask before buying off-plan",
    excerpt: "A buyer-focused checklist for clarity before committing to a developing project.",
    category: "Guides",
    date: "2026-07-07",
    readTime: "4 min read",
    image: "/source-assets/optimized/asteroid-awards-1000.webp",
    sections: [
      {
        heading: "What exactly is included?",
        body: "Ask for a clear specification and confirm finishes, appliances, parking, storage, common areas, and any optional upgrades. Assumptions should be written down.",
      },
      {
        heading: "What is the approval and construction status?",
        body: "Understand where the project stands: permits, construction progress, expected milestones, and what could affect delivery timing.",
      },
      {
        heading: "How will updates be communicated?",
        body: "A professional developer should explain how buyers receive progress updates, variation information, payment milestones, and handover details.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
