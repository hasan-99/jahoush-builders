"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";

type Locale = "en" | "el";

type Localized = Record<Locale, string>;

type Project = {
  name: string;
  area: Localized;
  status: Localized;
  price: string;
  image: string;
  detail: Localized;
  meta: string[];
};

const copy = {
  nav: {
    about: { en: "About", el: "Σχετικά" },
    projects: { en: "Projects", el: "Έργα" },
    services: { en: "Services", el: "Υπηρεσίες" },
    contact: { en: "Contact", el: "Επικοινωνία" },
  },
  hero: {
    eyebrow: { en: "Construction and development in Cyprus", el: "Κατασκευές και αναπτύξεις στην Κύπρο" },
    title: { en: "Jahoush Builders", el: "Jahoush Builders" },
    lead: {
      en: "A refined local redesign for a construction company founded in 2011, built from the extracted project archive, service pages, media, and contact data.",
      el: "Ένας προσεγμένος τοπικός ανασχεδιασμός για κατασκευαστική εταιρεία που ιδρύθηκε το 2011, βασισμένος στο εξαγμένο αρχείο έργων, υπηρεσιών, πολυμέσων και στοιχείων επικοινωνίας.",
    },
    cta: { en: "View projects", el: "Δείτε έργα" },
    secondary: { en: "Contact the team", el: "Επικοινωνία" },
  },
  about: {
    label: { en: "Company", el: "Εταιρεία" },
    title: {
      en: "Built around engineering discipline, delivery control, and long-term trust.",
      el: "Με βάση την τεχνική ακρίβεια, τον έλεγχο παράδοσης και τη μακροχρόνια εμπιστοσύνη.",
    },
    body: {
      en: "J.B. Jahoush Builders LTD is a general construction company founded in 2011 by Alexis Evad Jahoush, Civil Engineer. The company has undertaken multidisciplinary projects across Cyprus and continues to move toward larger A-Class projects.",
      el: "Η J.B. Jahoush Builders LTD είναι γενική κατασκευαστική εταιρεία που ιδρύθηκε το 2011 από τον πολιτικό μηχανικό Alexis Evad Jahoush. Η εταιρεία έχει αναλάβει πολυδιάστατα έργα στην Κύπρο και εξελίσσεται προς μεγαλύτερα έργα A-Class.",
    },
  },
  projects: {
    label: { en: "Selected projects", el: "Επιλεγμένα έργα" },
    title: { en: "Residential and development work with real extracted media.", el: "Οικιστικά και αναπτυξιακά έργα με πραγματικό εξαγμένο υλικό." },
  },
  services: {
    label: { en: "Services", el: "Υπηρεσίες" },
    title: { en: "Construction capability presented with less noise and more authority.", el: "Κατασκευαστική δυνατότητα με λιγότερο θόρυβο και περισσότερη αξιοπιστία." },
  },
  contact: {
    label: { en: "Start a conversation", el: "Ξεκινήστε επικοινωνία" },
    title: { en: "Request availability, specifications, or a project consultation.", el: "Ζητήστε διαθεσιμότητα, προδιαγραφές ή συμβουλή για έργο." },
  },
};

const projects: Project[] = [
  {
    name: "Garden View 36",
    area: { en: "Geri, Nicosia", el: "Γέρι, Λευκωσία" },
    status: { en: "Under construction", el: "Υπό κατασκευή" },
    price: "From EUR 125,000 + VAT",
    image: "/source-assets/garden-view-brochure.jpg",
    detail: {
      en: "A modern residential complex in a quiet developing location with thoughtful layouts, bright living spaces, covered parking, storage rooms, and A+ energy direction.",
      el: "Σύγχρονο οικιστικό συγκρότημα σε ήσυχη αναπτυσσόμενη περιοχή, με λειτουργικές διαρρυθμίσεις, φωτεινούς χώρους, καλυμμένους χώρους στάθμευσης, αποθήκες και ενεργειακή κατεύθυνση A+.",
    },
    meta: ["50 m2", "A+", "2027"],
  },
  {
    name: "Karimco 38",
    area: { en: "Dali, Nicosia", el: "Δάλι, Λευκωσία" },
    status: { en: "Under construction", el: "Υπό κατασκευή" },
    price: "From EUR 295,000 + VAT",
    image: "/source-assets/karimco-brochure.jpg",
    detail: {
      en: "Two luxury houses in a quiet strategic location near schools, shopping centers, restaurants, and main roads.",
      el: "Δύο πολυτελείς κατοικίες σε ήσυχη στρατηγική τοποθεσία κοντά σε σχολεία, εμπορικά κέντρα, εστιατόρια και κύριους δρόμους.",
    },
    meta: ["153 m2", "3 bed", "A+"],
  },
  {
    name: "Damas Tower",
    area: { en: "Kaimakli, Nicosia", el: "Καϊμακλί, Λευκωσία" },
    status: { en: "Available", el: "Διαθέσιμο" },
    price: "From EUR 180,000 + VAT",
    image: "/source-assets/hero-project.jpeg",
    detail: {
      en: "A Pallouriotissa apartment complex combining modern design, quality materials, spacious layouts, covered terraces, and covered parking.",
      el: "Συγκρότημα διαμερισμάτων στην Παλλουριώτισσα με σύγχρονο σχεδιασμό, ποιοτικά υλικά, ευρύχωρες διαρρυθμίσεις, καλυμμένες βεράντες και στάθμευση.",
    },
    meta: ["65 m2", "A+", "2026"],
  },
  {
    name: "Eleftheria Square",
    area: { en: "Nicosia", el: "Λευκωσία" },
    status: { en: "Delivered media archive", el: "Αρχείο έργου" },
    price: "Project archive",
    image: "/source-assets/eleftheria-square.jpg",
    detail: {
      en: "A visual project archive used to bring scale, materiality, and city context into the redesigned portfolio.",
      el: "Οπτικό αρχείο έργου που φέρνει κλίμακα, υλικότητα και αστικό περιβάλλον στο νέο portfolio.",
    },
    meta: ["Urban", "LED", "Archive"],
  },
];

const services = [
  {
    title: { en: "Construction", el: "Κατασκευές" },
    text: {
      en: "General contracting, site coordination, engineering control, and quality execution across multidisciplinary construction work.",
      el: "Γενική εργοληψία, συντονισμός εργοταξίου, τεχνικός έλεγχος και ποιοτική εκτέλεση πολυδιάστατων κατασκευαστικών έργων.",
    },
  },
  {
    title: { en: "Property Development", el: "Ανάπτυξη Ακινήτων" },
    text: {
      en: "Residential and mixed-use development shaped around location, durability, energy performance, and long-term value.",
      el: "Οικιστικές και μικτές αναπτύξεις με έμφαση στην τοποθεσία, αντοχή, ενεργειακή απόδοση και μακροχρόνια αξία.",
    },
  },
  {
    title: { en: "Rentals and Re-sales", el: "Ενοικιάσεις και Μεταπωλήσεις" },
    text: {
      en: "A clear path for prospects who need availability, pricing, specifications, and direct company guidance.",
      el: "Καθαρή διαδρομή για ενδιαφερόμενους που χρειάζονται διαθεσιμότητα, τιμές, προδιαγραφές και άμεση καθοδήγηση.",
    },
  },
];

function t(value: Localized, locale: Locale) {
  return value[locale];
}

export default function JahoushSite() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProjects = useMemo(() => projects, []);
  const activeProject = currentProjects[activeIndex];

  return (
    <main className={`site-shell locale-${locale}`}>
      <header className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Jahoush Builders home">
          <Image src="/source-assets/jb-power-logo.png" alt="" width={158} height={100} priority />
          <span>Jahoush Builders</span>
        </a>
        <nav>
          <a href="#about">{t(copy.nav.about, locale)}</a>
          <a href="#projects">{t(copy.nav.projects, locale)}</a>
          <a href="#services">{t(copy.nav.services, locale)}</a>
          <a href="#contact">{t(copy.nav.contact, locale)}</a>
        </nav>
        <div className="locale-switch" aria-label="Language switcher">
          <button className={locale === "en" ? "active" : ""} onClick={() => setLocale("en")}>
            EN
          </button>
          <button className={locale === "el" ? "active" : ""} onClick={() => setLocale("el")}>
            EL
          </button>
        </div>
      </header>

      <section id="top" className="hero-section">
        <Image
          className="hero-backdrop"
          src="/source-assets/eleftheria-night-panorama.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-scrim" />
        <Image className="hero-logo-mark" src="/source-assets/jb-power-logo.png" alt="" width={805} height={509} priority />
        <div className="blueprint-field" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="site-monogram" aria-hidden="true">JB</div>
        <div className="hero-content reveal">
          <p className="eyebrow">{t(copy.hero.eyebrow, locale)}</p>
          <div className="hero-vapour-title" aria-label={t(copy.hero.title, locale)}>
            <VaporizeTextCycle
              texts={locale === "en" ? ["Jahoush", "Builders", "Cyprus"] : ["Jahoush", "Builders", "Κύπρος"]}
              font={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "154px",
                fontWeight: 500,
              }}
              color="rgb(248, 244, 231)"
              spread={5.5}
              density={6}
              animation={{
                vaporizeDuration: 2.8,
                fadeInDuration: 0.85,
                waitDuration: 1.85,
              }}
              direction="left-to-right"
              alignment="left"
              tag={Tag.H1}
            />
          </div>
          <p className="hero-lead">{t(copy.hero.lead, locale)}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              {t(copy.hero.cta, locale)}
            </a>
            <a className="button ghost" href="#contact">
              {t(copy.hero.secondary, locale)}
            </a>
          </div>
        </div>
        <div className="hero-panel reveal delay-2" aria-label="Company highlights">
          <span>Founded</span>
          <strong>2011</strong>
          <span>Cyprus projects</span>
          <strong>120+</strong>
        </div>
        <aside className="source-vault reveal delay-3" aria-label="Extracted source inventory">
          <span>{locale === "en" ? "Extracted archive" : "Εξαγμένο αρχείο"}</span>
          <b>2319</b>
          <em>{locale === "en" ? "images curated into a cinematic redesign" : "εικόνες για κινηματογραφικό ανασχεδιασμό"}</em>
        </aside>
      </section>

      <section className="power-strip" aria-label="Design statement">
        <div className="marquee-row">
          <span>CONSTRUCTION</span>
          <span>DEVELOPMENT</span>
          <span>NICOSIA</span>
          <span>A-CLASS READY</span>
          <span>REAL PROJECTS</span>
        </div>
        <div className="marquee-row reverse">
          <span>ΚΑΤΑΣΚΕΥΕΣ</span>
          <span>ΑΝΑΠΤΥΞΕΙΣ</span>
          <span>ΛΕΥΚΩΣΙΑ</span>
          <span>ΠΡΑΓΜΑΤΙΚΑ ΕΡΓΑ</span>
          <span>JAHOUSH BUILDERS</span>
        </div>
      </section>

      <section id="about" className="section about-grid">
        <div className="section-copy reveal">
          <p className="eyebrow">{t(copy.about.label, locale)}</p>
          <h2>{t(copy.about.title, locale)}</h2>
          <p>{t(copy.about.body, locale)}</p>
        </div>
        <div className="image-stack reveal delay-1">
          <Image src="/source-assets/construction-site.jpeg" alt="Jahoush Builders construction project exterior" width={1024} height={576} loading="eager" />
          <Image src="/source-assets/team-project.jpeg" alt="Jahoush Builders project work detail" width={1024} height={614} loading="eager" />
        </div>
      </section>

      <section className="section metrics-band" aria-label="Company metrics">
        {[
          ["120+", locale === "en" ? "Construction projects" : "Κατασκευαστικά έργα"],
          ["10+", locale === "en" ? "Development projects" : "Έργα ανάπτυξης"],
          ["29", locale === "en" ? "Staff members" : "Μέλη προσωπικού"],
          ["A+", locale === "en" ? "Energy-led projects" : "Ενεργειακή στόχευση"],
        ].map(([value, label]) => (
          <div className="metric reveal" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section id="projects" className="section">
        <div className="section-heading reveal">
          <p className="eyebrow">{t(copy.projects.label, locale)}</p>
          <h2>{t(copy.projects.title, locale)}</h2>
        </div>
        <div className="project-stage reveal">
          <div className="project-stage-media">
            <Image src={activeProject.image} alt={`${activeProject.name} featured media`} width={1400} height={1000} loading="eager" />
            <span className="stage-index">{String(activeIndex + 1).padStart(2, "0")}</span>
          </div>
          <div className="project-stage-panel">
            <p className="eyebrow">{locale === "en" ? "Live project dossier" : "Φάκελος έργου"}</p>
            <h3>{activeProject.name}</h3>
            <p>{t(activeProject.detail, locale)}</p>
            <div className="stage-specs">
              <span>{t(activeProject.area, locale)}</span>
              <span>{t(activeProject.status, locale)}</span>
              <span>{activeProject.price}</span>
            </div>
            <div className="stage-selector" aria-label="Featured project selector">
              {currentProjects.map((project, index) => (
                <button
                  className={index === activeIndex ? "active" : ""}
                  key={project.name}
                  onClick={() => setActiveIndex(index)}
                >
                  {project.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="project-grid">
          {currentProjects.map((project, index) => (
            <article className="project-card reveal" style={{ animationDelay: `${index * 80}ms` }} key={project.name}>
              <div className="project-media">
                <Image src={project.image} alt={`${project.name} project media`} width={900} height={1100} loading="eager" />
              </div>
              <div className="project-body">
                <div>
                  <span className="status">{t(project.status, locale)}</span>
                  <h3>{project.name}</h3>
                  <p className="area">{t(project.area, locale)}</p>
                </div>
                <p>{t(project.detail, locale)}</p>
                <div className="project-footer">
                  <span>{project.price}</span>
                  <div>
                    {project.meta.map((item) => (
                      <b key={item}>{item}</b>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="section-heading reveal">
          <p className="eyebrow">{t(copy.services.label, locale)}</p>
          <h2>{t(copy.services.title, locale)}</h2>
        </div>
        <div className="capability-board reveal">
          {[
            ["Site control", "92%"],
            ["Engineering coordination", "88%"],
            ["Finish quality", "94%"],
            ["Delivery discipline", "90%"],
          ].map(([label, value]) => (
            <div className="capability" key={label}>
              <span>{label}</span>
              <b>{value}</b>
              <i style={{ "--fill": value } as CSSProperties} />
            </div>
          ))}
        </div>
        <div className="services-list">
          {services.map((service, index) => (
            <article className="service-row reveal" key={service.title.en}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{t(service.title, locale)}</h3>
              <p>{t(service.text, locale)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="media-feature section">
        <div className="media-reel reveal">
          <video className="archive-video" autoPlay muted loop playsInline controls poster="/source-assets/asteroid-awards.jpg">
            <source src="/source-assets/jb-video.mp4" type="video/mp4" />
          </video>
          <Image
            className="media-still"
            src="/source-assets/asteroid-awards.jpg"
            alt="The Asteroid project awards visual"
            width={900}
            height={620}
            loading="eager"
          />
          <span>{locale === "en" ? "Motion archive / project film" : "Αρχείο κίνησης / βίντεο έργου"}</span>
        </div>
        <div className="media-copy reveal">
          <p className="eyebrow">{locale === "en" ? "Media archive" : "Αρχείο πολυμέσων"}</p>
          <h2>{locale === "en" ? "Project motion carries the redesign." : "Η κίνηση των έργων οδηγεί τον ανασχεδιασμό."}</h2>
          <p>
            {locale === "en"
              ? "The local build uses a curated public asset set from the extraction instead of stock photography, with the video archive placed as a cinematic proof point after the project index."
              : "Η τοπική έκδοση χρησιμοποιεί επιλεγμένο υλικό από την εξαγωγή αντί για stock φωτογραφίες, με το βίντεο αρχείο ως κινηματογραφική απόδειξη μετά το portfolio έργων."}
          </p>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-card reveal">
          <div className="contact-orbit" aria-hidden="true" />
          <p className="eyebrow">{t(copy.contact.label, locale)}</p>
          <h2>{t(copy.contact.title, locale)}</h2>
          <div className="contact-grid">
            <a href="tel:+35722003575">+357 22003575</a>
            <a href="tel:+35799254691">+357 99254691</a>
            <a href="mailto:info@jahoushbuilders.com">info@jahoushbuilders.com</a>
            <span>D1. Arch. Makarios III Ave., Pallouriotissa, Nicosia</span>
            <span>08:00 - 16:00</span>
          </div>
        </div>
      </section>
    </main>
  );
}
