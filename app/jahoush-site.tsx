"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";
import type { Localized } from "@/app/projects/project-data";
import { assetPath } from "@/lib/site-paths";

type Locale = "en" | "el";

const copy = {
  nav: {
    about: { en: "About", el: "Σχετικά" },
    projects: { en: "Projects", el: "Έργα" },
    services: { en: "Services", el: "Υπηρεσίες" },
    blog: { en: "Blog", el: "Blog" },
    contact: { en: "Contact", el: "Επικοινωνία" },
  },
  hero: {
    eyebrow: { en: "Construction and development in Cyprus", el: "Κατασκευές και αναπτύξεις στην Κύπρο" },
    title: { en: "Jahoush Builders", el: "Jahoush Builders" },
    lead: {
      en: "Engineered homes, developments, and landmark construction work delivered across Cyprus since 2011.",
      el: "Κατοικίες, αναπτύξεις και κατασκευαστικά έργα στην Κύπρο με τεχνική ακρίβεια από το 2011.",
    },
    cta: { en: "View projects", el: "Δείτε έργα" },
    secondary: { en: "Contact the team", el: "Επικοινωνία" },
  },
  about: {
    label: { en: "Company", el: "Εταιρεία" },
    title: {
      en: "Engineering discipline. Delivery control. Long-term trust.",
      el: "Τεχνική ακρίβεια. Έλεγχος παράδοσης. Εμπιστοσύνη.",
    },
    body: {
      en: "J.B. Jahoush Builders LTD is a general construction company founded in 2011 by Alexis Evad Jahoush, Civil Engineer. The company has undertaken multidisciplinary projects across Cyprus and continues to move toward larger A-Class projects.",
      el: "Η J.B. Jahoush Builders LTD είναι γενική κατασκευαστική εταιρεία που ιδρύθηκε το 2011 από τον πολιτικό μηχανικό Alexis Evad Jahoush. Η εταιρεία έχει αναλάβει πολυδιάστατα έργα στην Κύπρο και εξελίσσεται προς μεγαλύτερα έργα A-Class.",
    },
  },
  contact: {
    label: { en: "Start a conversation", el: "Ξεκινήστε επικοινωνία" },
    title: { en: "Talk to the team.", el: "Μιλήστε με την ομάδα." },
  },
};

const scrollStatements = [
  {
    en: "Every line is controlled.",
    el: "Κάθε γραμμή ελέγχεται.",
  },
  {
    en: "Real sites. Real delivery.",
    el: "Πραγματικά έργα. Πραγματική παράδοση.",
  },
  {
    en: "Built from brief to handover.",
    el: "Χτισμένο από brief έως παράδοση.",
  },
  {
    en: "Cyprus work with site discipline.",
    el: "Έργα Κύπρου με πειθαρχία εργοταξίου.",
  },
] satisfies Localized[];

function t(value: Localized, locale: Locale) {
  return value[locale];
}

export default function JahoushSite() {
  const [locale, setLocale] = useState<Locale>("en");
  const statementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = statementRef.current;
    if (!section) return;

    let frame = 0;
    const updateActiveStatement = () => {
      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(0.999, Math.max(0, (window.scrollY - sectionTop) / scrollableDistance));
      const next = Math.min(scrollStatements.length - 1, Math.floor(progress * scrollStatements.length));
      if (section.dataset.activeStatement === String(next)) return;

      section.dataset.activeStatement = String(next);
      section.querySelectorAll<HTMLElement>("[data-scroll-statement]").forEach((statement, index) => {
        statement.classList.toggle("is-active", index === next);
        statement.classList.toggle("is-before", index < next);
        statement.classList.toggle("is-after", index > next);
        statement.setAttribute("aria-hidden", index === next ? "false" : "true");
      });
      section.querySelectorAll<HTMLElement>("[data-scroll-progress]").forEach((dot, index) => {
        dot.classList.toggle("is-active", index === next);
      });
    };
    const queueUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveStatement);
    };

    updateActiveStatement();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return (
    <main className={`site-shell locale-${locale}`}>
      <div className="site-construction-motion" aria-hidden="true">
        <span className="construction-beam beam-primary" />
        <span className="construction-beam beam-secondary" />
        <span className="construction-beam beam-tertiary" />
        <span className="construction-beam beam-quaternary" />
        <span className="construction-hook" />
        <span className="construction-slab slab-one" />
        <span className="construction-slab slab-two" />
        <span className="construction-slab slab-three" />
        <span className="construction-slab slab-four" />
        <span className="construction-node node-one" />
        <span className="construction-node node-two" />
        <span className="construction-node node-three" />
      </div>
      <SiteHeader home locale={locale} onLocaleChange={setLocale} />

      <section id="top" className="hero-section">
        <Image
          className="hero-backdrop"
          src={assetPath("/source-assets/eleftheria-night-panorama.jpeg")}
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-scrim" />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-content hero-title-only reveal">
          <div className="hero-title-frame">
            <span className="hero-corner top-left" />
            <span className="hero-corner top-right" />
            <span className="hero-corner bottom-left" />
            <span className="hero-corner bottom-right" />
            <p className="hero-kicker">{t(copy.hero.eyebrow, locale)}</p>
            <div className="hero-vapour-title" aria-label={t(copy.hero.title, locale)}>
              <VaporizeTextCycle
                texts={["Jahoush Builders"]}
                font={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontSize: "154px",
                  fontWeight: 500,
                }}
                color="rgb(248, 244, 231)"
                spread={4.6}
                density={4.5}
                animation={{
                  vaporizeDuration: 2.2,
                  fadeInDuration: 0.72,
                  waitDuration: 1.15,
                }}
                direction="left-to-right"
                alignment="center"
                tag={Tag.H1}
                loop
              />
            </div>
            <p className="hero-deck">{t(copy.hero.lead, locale)}</p>
            <div className="hero-quick-actions" aria-label="Primary actions">
              <Link href="/projects">{t(copy.hero.cta, locale)}</Link>
              <Link href="/contact">{t(copy.hero.secondary, locale)}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-summary section" aria-label="Jahoush Builders company summary">
        <div className="hero-summary-media reveal">
          <Image
            src={assetPath("/source-assets/asteroid-sunset-tower.png")}
            alt="Jahoush Builders construction site in progress"
            width={1162}
            height={1354}
          />
          <div className="summary-media-caption">
            <span>{locale === "en" ? "Live construction archive" : "Αρχείο εργοταξίου"}</span>
            <b>{locale === "en" ? "Cyprus delivery" : "Παράδοση στην Κύπρο"}</b>
          </div>
        </div>
        <div className="hero-summary-copy reveal">
          <p className="eyebrow">{t(copy.hero.eyebrow, locale)}</p>
          <p className="hero-lead">{t(copy.hero.lead, locale)}</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects">
              {t(copy.hero.cta, locale)}
            </Link>
            <Link className="button ghost" href="/contact">
              {t(copy.hero.secondary, locale)}
            </Link>
          </div>
          <div className="hero-summary-stats reveal delay-1">
            <div>
              <span>{locale === "en" ? "Years of experience" : "Χρόνια εμπειρίας"}</span>
              <strong>14+</strong>
            </div>
            <div>
              <span>{locale === "en" ? "Construction projects" : "Κατασκευαστικά έργα"}</span>
              <strong>310</strong>
            </div>
            <div>
              <span>{locale === "en" ? "Development projects" : "Έργα ανάπτυξης"}</span>
              <strong>28</strong>
            </div>
            <div>
              <span>{locale === "en" ? "Staff" : "Προσωπικό"}</span>
              <strong>76</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="power-strip" aria-label="Design statement">
        <div className="marquee-row">
          {(locale === "en"
            ? [
                "Construction",
                "Development",
                "Nicosia",
                "28 Development Projects",
                "Real Projects",
                "Jahoush Builders",
                "310 Construction Projects",
                "Site Control",
                "Delivery Discipline",
                "Construction",
                "Development",
                "Nicosia",
                "28 Development Projects",
                "Real Projects",
                "Jahoush Builders",
                "310 Construction Projects",
                "Site Control",
                "Delivery Discipline",
              ]
            : [
                "Κατασκευές",
                "Αναπτύξεις",
                "Λευκωσία",
                "28 Έργα Ανάπτυξης",
                "Πραγματικά Έργα",
                "Jahoush Builders",
                "310 Κατασκευαστικά Έργα",
                "Έλεγχος Εργοταξίου",
                "Πειθαρχία Παράδοσης",
                "Κατασκευές",
                "Αναπτύξεις",
                "Λευκωσία",
                "28 Έργα Ανάπτυξης",
                "Πραγματικά Έργα",
                "Jahoush Builders",
                "310 Κατασκευαστικά Έργα",
                "Έλεγχος Εργοταξίου",
                "Πειθαρχία Παράδοσης",
              ]
          ).map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </section>

      <section ref={statementRef} className="scroll-statement-section" aria-label="Construction delivery statements">
        <div className="scroll-statement-sticky">
          <div className="scroll-statement-copy">
            <p className="eyebrow">{locale === "en" ? "Controlled delivery" : "Ελεγχόμενη παράδοση"}</p>
            <div className="scroll-statement-lines">
              {scrollStatements.map((statement, index) => (
                <h2
                  className={index === 0 ? "is-active" : "is-after"}
                  data-scroll-statement
                  aria-hidden={index !== 0}
                  key={statement.en}
                >
                  {t(statement, locale)}
                </h2>
              ))}
            </div>
            <div className="scroll-statement-progress" aria-hidden="true">
              {scrollStatements.map((statement, index) => (
                <span className={index === 0 ? "is-active" : ""} data-scroll-progress key={`${statement.en}-dot`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section about-grid">
        <div className="section-copy reveal">
          <p className="eyebrow">{t(copy.about.label, locale)}</p>
          <h2>{t(copy.about.title, locale)}</h2>
          <p>{t(copy.about.body, locale)}</p>
          <div className="about-method" aria-label={locale === "en" ? "Delivery method" : "Μέθοδος παράδοσης"}>
            <div className="about-method-heading">
              <span>{locale === "en" ? "Delivery method" : "Μέθοδος παράδοσης"}</span>
              <b>{locale === "en" ? "Built under control" : "Χτίζεται με έλεγχο"}</b>
            </div>
            <div className="about-method-list">
              <span>
                <i>{locale === "en" ? "Brief" : "Μελέτη"}</i>
                <b>{locale === "en" ? "Technical alignment" : "Τεχνική ευθυγράμμιση"}</b>
                <small>{locale === "en" ? "Scope, drawings, and authority requirements are locked before site momentum." : "Το αντικείμενο, τα σχέδια και οι απαιτήσεις αρχών κλειδώνουν πριν την εργοταξιακή κίνηση."}</small>
              </span>
              <span>
                <i>{locale === "en" ? "Site" : "Εργοτάξιο"}</i>
                <b>{locale === "en" ? "Daily coordination" : "Καθημερινός συντονισμός"}</b>
                <small>{locale === "en" ? "Teams, subcontractors, and materials move through one controlled delivery rhythm." : "Ομάδες, υπεργολάβοι και υλικά κινούνται σε έναν ελεγχόμενο ρυθμό παράδοσης."}</small>
              </span>
              <span>
                <i>{locale === "en" ? "Cost" : "Κόστος"}</i>
                <b>{locale === "en" ? "Procurement clarity" : "Καθαρή προμήθεια"}</b>
                <small>{locale === "en" ? "Decisions are tracked early so quality choices do not become late surprises." : "Οι αποφάσεις παρακολουθούνται νωρίς ώστε οι επιλογές ποιότητας να μη γίνονται καθυστερημένες εκπλήξεις."}</small>
              </span>
              <span>
                <i>{locale === "en" ? "Close" : "Παράδοση"}</i>
                <b>{locale === "en" ? "Handover discipline" : "Πειθαρχία παράδοσης"}</b>
                <small>{locale === "en" ? "Finishes, checks, and client readiness are treated as part of the build." : "Τα τελειώματα, οι έλεγχοι και η ετοιμότητα πελάτη θεωρούνται μέρος της κατασκευής."}</small>
              </span>
            </div>
          </div>
        </div>
        <div className="about-media reveal delay-1">
          <Image className="about-media-main" src={assetPath("/source-assets/projects/eleftheria-square-led.jpg")} alt="Completed city-scale public realm project in Cyprus" width={1881} height={2048} loading="eager" />
          <div className="about-media-note">
            <b>{locale === "en" ? "Cyprus-built" : "Χτισμένο στην Κύπρο"}</b>
            <span>{locale === "en" ? "Residential, commercial, and development work shaped around controlled delivery." : "Οικιστικά, εμπορικά και αναπτυξιακά έργα με ελεγχόμενη παράδοση."}</span>
          </div>
        </div>
      </section>

      <section className="media-feature section">
        <div className="media-reel reveal">
          <video className="archive-video" autoPlay muted loop playsInline controls preload="metadata">
            <source src={assetPath("/source-assets/jb-video.mp4")} type="video/mp4" />
          </video>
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
    </main>
  );
}
