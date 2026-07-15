export type Localized = {
  en: string;
  el: string;
};

export type ProjectProfile = {
  slug: string;
  name: string;
  category: string;
  location: Localized;
  status: Localized;
  price: string;
  area: string;
  segment: string;
  image: string;
  gallery: string[];
  excerpt: Localized;
  description: string;
  meta: string[];
  specs: {
    label: string;
    value: string;
  }[];
};

export const projects: ProjectProfile[] = [
  {
    slug: "karimco-40",
    name: "Karimco 40",
    category: "Construction",
    location: { en: "Lakatamia", el: "Λακατάμια" },
    status: { en: "Under Construction", el: "Υπό κατασκευή" },
    price: "€410,000 + VAT",
    area: "164 m²",
    segment: "Premium",
    image: "/source-assets/optimized/kalamon-eleon-1000.webp",
    gallery: [
      "/source-assets/optimized/kalamon-eleon-1000.webp",
      "/source-assets/optimized/construction-site-1000.webp",
      "/source-assets/optimized/team-project-1200.webp",
    ],
    excerpt: {
      en: "A premium residential construction project in Lakatamia with clear pricing, generous area, and active site delivery.",
      el: "Premium οικιστικό έργο με καθαρή αρχιτεκτονική, ελεγχόμενη κατασκευή και ήσυχο αστικό περιβάλλον.",
    },
    description:
      "Karimco 40 is presented as an under-construction premium residential project. The dossier focuses on the active site delivery, the residential character, and the practical details buyers expect when reviewing a current Jahoush Builders project.",
    meta: ["164 m²", "Premium", "Under Construction"],
    specs: [
      { label: "Project type", value: "Residential construction" },
      { label: "Market status", value: "Under Construction" },
      { label: "Area", value: "164 m²" },
      { label: "Price", value: "€410,000 + VAT" },
      { label: "Category", value: "Construction" },
      { label: "Office contact", value: "+357 22003575" },
    ],
  },
  {
    slug: "damas-tower",
    name: "Damas tower",
    category: "Construction",
    location: { en: "Kaimakli Nicosia", el: "Καϊμακλί Λευκωσία" },
    status: { en: "Available", el: "Διαθέσιμο" },
    price: "€180,000 + VAT",
    area: "65 m²",
    segment: "Premium",
    image: "/source-assets/optimized/infinity-mansions-1000.webp",
    gallery: [
      "/source-assets/optimized/infinity-mansions-1000.webp",
      "/source-assets/optimized/karimco-brochure-1000.webp",
      "/source-assets/optimized/hero-project-1000.webp",
    ],
    excerpt: {
      en: "An available premium apartment project in Kaimakli Nicosia with compact area, clear pricing, and direct enquiry route.",
      el: "Πωλημένο premium έργο κατοικιών με προσεγμένη οικιστική ταυτότητα και καθαρή προβολή portfolio.",
    },
    description:
      "Damas tower carries the company portfolio's premium residential signal. The detail view frames the project with availability, price clarity, location context, and immediate enquiry options for buyers.",
    meta: ["65 m²", "Premium", "Available"],
    specs: [
      { label: "Project type", value: "Premium apartment" },
      { label: "Market status", value: "Available" },
      { label: "Area", value: "65 m²" },
      { label: "Price", value: "€180,000 + VAT" },
      { label: "Category", value: "Construction" },
      { label: "Office contact", value: "+357 22003575" },
    ],
  },
  {
    slug: "eleftheria-square",
    name: "Eleftherias Square Nicosia",
    category: "Construction",
    location: { en: "Nicosia city centre", el: "Κέντρο Λευκωσίας" },
    status: { en: "Available", el: "Διαθέσιμο" },
    price: "+ VAT",
    area: "City-scale",
    segment: "Urban",
    image: "/source-assets/optimized/eleftheria-square-led-1400.webp",
    gallery: [
      "/source-assets/optimized/eleftheria-square-led-1400.webp",
      "/source-assets/optimized/eleftheria-square-1200.webp",
      "/source-assets/optimized/eleftheria-night-panorama-1600.webp",
    ],
    excerpt: {
      en: "A city-scale Nicosia project archive with landmark presence, night lighting, and high public visibility.",
      el: "Αρχείο έργου σε κλίμακα πόλης στη Λευκωσία, με έντονη παρουσία, νυχτερινό φωτισμό και δημόσια προβολή.",
    },
    description:
      "Eleftherias Square Nicosia is presented as an available premium project entry on the live site. The detail page gives the work room to breathe: a wide hero image, concise commercial status, location context, and a gallery that shows both the square and the night-lit environment.",
    meta: ["Available", "Urban", "Nicosia"],
    specs: [
      { label: "Project type", value: "Urban construction" },
      { label: "Market status", value: "Available" },
      { label: "Location", value: "Nicosia" },
      { label: "Pricing note", value: "+ VAT" },
    ],
  },
  {
    slug: "the-asteroid",
    name: "The Asteroid",
    category: "Construction",
    location: { en: "Nicosia, Cyprus", el: "Λευκωσία, Κύπρος" },
    status: { en: "Available", el: "Διαθέσιμο" },
    price: "+ VAT",
    area: "A-Class",
    segment: "Premium",
    image: "/source-assets/optimized/the-asteroid-awards-1000.webp",
    gallery: [
      "/source-assets/optimized/the-asteroid-awards-1000.webp",
      "/source-assets/optimized/the-asteroid-gallery-04-1000.webp",
      "/source-assets/optimized/the-asteroid-gallery-05-1000.webp",
    ],
    excerpt: {
      en: "An award-facing premium project with strong architectural identity and a gallery-led project dossier.",
      el: "Premium έργο με βραβευμένη παρουσία, ισχυρή αρχιτεκτονική ταυτότητα και gallery-led φάκελο.",
    },
    description:
      "The Asteroid uses the live site's detail pattern: a strong project hero, availability marker, contact route, and supporting gallery. The local redesign turns that into a sharper project dossier with specifications, imagery, and request-information actions visible without friction.",
    meta: ["Available", "Awarded", "Premium"],
    specs: [
      { label: "Project type", value: "Premium development" },
      { label: "Market status", value: "Available" },
      { label: "Category", value: "Construction" },
      { label: "Pricing note", value: "+ VAT" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
