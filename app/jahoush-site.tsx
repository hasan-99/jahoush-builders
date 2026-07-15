"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LazyVideo from "@/components/lazy-video";
import SiteHeader from "@/components/site-header";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";
import { Locale, LocalizedText } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";
import { assetPath } from "@/lib/site-paths";

const copy = {
  nav: {
    about: { en: "About", el: "Σχετικά", ar: "من نحن" },
    projects: { en: "Projects", el: "Έργα", ar: "المشاريع" },
    services: { en: "Services", el: "Υπηρεσίες", ar: "الخدمات" },
    blog: { en: "Blog", el: "Blog", ar: "المدونة" },
    contact: { en: "Contact", el: "Επικοινωνία", ar: "تواصل" },
  },
  hero: {
    eyebrow: { en: "Construction and development in Cyprus", el: "Κατασκευές και αναπτύξεις στην Κύπρο", ar: "البناء والتطوير في قبرص" },
    title: { en: "Jahoush Builders", el: "Jahoush Builders", ar: "Jahoush Builders" },
    lead: {
      en: "Engineered homes, developments, and landmark construction work delivered across Cyprus since 2011.",
      el: "Κατοικίες, αναπτύξεις και κατασκευαστικά έργα στην Κύπρο με τεχνική ακρίβεια από το 2011.",
      ar: "منازل وتطويرات وأعمال بناء بارزة تم تنفيذها في قبرص منذ عام 2011.",
    },
    cta: { en: "View available projects", el: "Δείτε διαθέσιμα έργα", ar: "عرض المشاريع المتاحة" },
    secondary: { en: "Book a consultation", el: "Κλείστε συμβουλή", ar: "احجز استشارة" },
  },
  about: {
    label: { en: "Company", el: "Εταιρεία", ar: "الشركة" },
    title: {
      en: "Engineering discipline. Delivery control. Long-term trust.",
      el: "Τεχνική ακρίβεια. Έλεγχος παράδοσης. Εμπιστοσύνη.",
      ar: "انضباط هندسي. تحكم في التسليم. ثقة طويلة الأمد.",
    },
    body: {
      en: "J.B. Jahoush Builders LTD is a general construction company founded in 2011 by Alexis Evad Jahoush, Civil Engineer. The company has undertaken multidisciplinary projects across Cyprus and continues to move toward larger A-Class projects.",
      el: "Η J.B. Jahoush Builders LTD είναι γενική κατασκευαστική εταιρεία που ιδρύθηκε το 2011 από τον πολιτικό μηχανικό Alexis Evad Jahoush. Η εταιρεία έχει αναλάβει πολυδιάστατα έργα στην Κύπρο και εξελίσσεται προς μεγαλύτερα έργα A-Class.",
      ar: "J.B. Jahoush Builders LTD هي شركة مقاولات عامة تأسست عام 2011 على يد المهندس المدني Alexis Evad Jahoush. نفذت الشركة مشاريع متعددة التخصصات في قبرص وتواصل التقدم نحو مشاريع A-Class أكبر.",
    },
  },
  contact: {
    label: { en: "Start a conversation", el: "Ξεκινήστε επικοινωνία", ar: "ابدأ المحادثة" },
    title: { en: "Talk to the team.", el: "Μιλήστε με την ομάδα.", ar: "تحدث مع الفريق." },
  },
};

const scrollStatements = [
  {
    en: "Every line is controlled.",
    el: "Κάθε γραμμή ελέγχεται.",
    ar: "كل خط تحت السيطرة.",
  },
  {
    en: "Real sites. Real delivery.",
    el: "Πραγματικά έργα. Πραγματική παράδοση.",
    ar: "مواقع حقيقية. تسليم حقيقي.",
  },
  {
    en: "Built from brief to handover.",
    el: "Χτισμένο από brief έως παράδοση.",
    ar: "من الموجز إلى التسليم.",
  },
  {
    en: "Cyprus work with site discipline.",
    el: "Έργα Κύπρου με πειθαρχία εργοταξίου.",
    ar: "عمل في قبرص بانضباط الموقع.",
  },
] satisfies LocalizedText[];

function t(value: LocalizedText, locale: Locale) {
  return value[locale];
}

function choose(locale: Locale, value: LocalizedText) {
  return value[locale];
}

const summaryCaption = {
  label: { en: "Live construction archive", el: "Αρχείο εργοταξίου", ar: "أرشيف البناء المباشر" },
  title: { en: "Cyprus delivery", el: "Παράδοση στην Κύπρο", ar: "تسليم في قبرص" },
} satisfies Record<string, LocalizedText>;

const summaryStats = [
  { label: { en: "Years of experience", el: "Χρόνια εμπειρίας", ar: "سنوات الخبرة" }, value: "14+" },
  { label: { en: "Construction projects", el: "Κατασκευαστικά έργα", ar: "مشاريع البناء" }, value: "310" },
  { label: { en: "Development projects", el: "Έργα ανάπτυξης", ar: "مشاريع التطوير" }, value: "28" },
  { label: { en: "Staff", el: "Προσωπικό", ar: "الفريق" }, value: "76" },
] satisfies Array<{ label: LocalizedText; value: string }>;

const trustProof = [
  {
    value: "2011",
    label: { en: "Founded by a civil engineer", el: "Ίδρυση από πολιτικό μηχανικό", ar: "تأسست بواسطة مهندس مدني" },
    body: {
      en: "Engineering decisions sit inside the company, not outside the build.",
      el: "Οι τεχνικές αποφάσεις μένουν μέσα στην εταιρεία, όχι έξω από την κατασκευή.",
      ar: "القرارات الهندسية داخل الشركة وليست خارج عملية البناء.",
    },
  },
  {
    value: "310",
    label: { en: "Construction projects", el: "Κατασκευαστικά έργα", ar: "مشاريع بناء" },
    body: {
      en: "Real delivery history across residential, commercial, and public work.",
      el: "Πραγματική εμπειρία σε οικιστικά, εμπορικά και δημόσια έργα.",
      ar: "خبرة تنفيذ حقيقية في الأعمال السكنية والتجارية والعامة.",
    },
  },
  {
    value: "A",
    label: { en: "Moving toward A-Class projects", el: "Προς έργα A-Class", ar: "نحو مشاريع فئة A" },
    body: {
      en: "The company is positioned for larger, more demanding Cyprus projects.",
      el: "Η εταιρεία κινείται προς μεγαλύτερα και πιο απαιτητικά έργα στην Κύπρο.",
      ar: "الشركة مهيأة لمشاريع أكبر وأكثر طلبا في قبرص.",
    },
  },
] satisfies Array<{ value: string; label: LocalizedText; body: LocalizedText }>;

const whyChoose = [
  {
    title: { en: "Engineering control", el: "Τεχνικός έλεγχος", ar: "تحكم هندسي" },
    body: {
      en: "Scope, drawings, site decisions, and quality checks stay connected.",
      el: "Αντικείμενο, σχέδια, αποφάσεις εργοταξίου και έλεγχοι ποιότητας συνδέονται.",
      ar: "النطاق والمخططات وقرارات الموقع وفحوصات الجودة تبقى مترابطة.",
    },
  },
  {
    title: { en: "Clear communication", el: "Καθαρή επικοινωνία", ar: "تواصل واضح" },
    body: {
      en: "Clients get a direct route for pricing, availability, specifications, and next steps.",
      el: "Οι πελάτες έχουν καθαρή διαδρομή για τιμές, διαθεσιμότητα, προδιαγραφές και επόμενα βήματα.",
      ar: "يحصل العملاء على مسار مباشر للأسعار والتوفر والمواصفات والخطوات التالية.",
    },
  },
  {
    title: { en: "Reliable delivery", el: "Αξιόπιστη παράδοση", ar: "تسليم موثوق" },
    body: {
      en: "The build is managed from brief to handover with practical site discipline.",
      el: "Το έργο διαχειρίζεται από brief έως παράδοση με πρακτική πειθαρχία εργοταξίου.",
      ar: "تدار عملية البناء من الموجز حتى التسليم بانضباط عملي في الموقع.",
    },
  },
] satisfies Array<{ title: LocalizedText; body: LocalizedText }>;

const powerStripItems = {
  en: [
    "Construction",
    "Development",
    "Nicosia",
    "28 Development Projects",
    "Real Projects",
    "Jahoush Builders",
    "310 Construction Projects",
    "Site Control",
    "Delivery Discipline",
  ],
  el: [
    "Κατασκευές",
    "Αναπτύξεις",
    "Λευκωσία",
    "28 Έργα Ανάπτυξης",
    "Πραγματικά Έργα",
    "Jahoush Builders",
    "310 Κατασκευαστικά Έργα",
    "Έλεγχος Εργοταξίου",
    "Πειθαρχία Παράδοσης",
  ],
  ar: [
    "البناء",
    "التطوير",
    "نيقوسيا",
    "28 مشروع تطوير",
    "مشاريع حقيقية",
    "Jahoush Builders",
    "310 مشروع بناء",
    "إدارة الموقع",
    "انضباط التسليم",
  ],
} satisfies Record<Locale, string[]>;

const aboutMethod = {
  aria: { en: "Delivery method", el: "Μέθοδος παράδοσης", ar: "طريقة التسليم" },
  label: { en: "Delivery method", el: "Μέθοδος παράδοσης", ar: "طريقة التسليم" },
  title: { en: "Built under control", el: "Χτίζεται με έλεγχο", ar: "بناء تحت السيطرة" },
  items: [
    {
      key: { en: "Brief", el: "Μελέτη", ar: "الموجز" },
      title: { en: "Technical alignment", el: "Τεχνική ευθυγράμμιση", ar: "مواءمة فنية" },
      body: {
        en: "Scope, drawings, and authority requirements are locked before site momentum.",
        el: "Το αντικείμενο, τα σχέδια και οι απαιτήσεις αρχών κλειδώνουν πριν την εργοταξιακή κίνηση.",
        ar: "يتم تثبيت النطاق والمخططات ومتطلبات الجهات قبل بدء حركة الموقع.",
      },
    },
    {
      key: { en: "Site", el: "Εργοτάξιο", ar: "الموقع" },
      title: { en: "Daily coordination", el: "Καθημερινός συντονισμός", ar: "تنسيق يومي" },
      body: {
        en: "Teams, subcontractors, and materials move through one controlled delivery rhythm.",
        el: "Ομάδες, υπεργολάβοι και υλικά κινούνται σε έναν ελεγχόμενο ρυθμό παράδοσης.",
        ar: "تتحرك الفرق والمقاولون والمواد وفق إيقاع تسليم واحد ومنضبط.",
      },
    },
    {
      key: { en: "Cost", el: "Κόστος", ar: "التكلفة" },
      title: { en: "Procurement clarity", el: "Καθαρή προμήθεια", ar: "وضوح التوريد" },
      body: {
        en: "Decisions are tracked early so quality choices do not become late surprises.",
        el: "Οι αποφάσεις παρακολουθούνται νωρίς ώστε οι επιλογές ποιότητας να μη γίνονται καθυστερημένες εκπλήξεις.",
        ar: "تتم متابعة القرارات مبكرا حتى لا تتحول اختيارات الجودة إلى مفاجآت متأخرة.",
      },
    },
    {
      key: { en: "Close", el: "Παράδοση", ar: "الإغلاق" },
      title: { en: "Handover discipline", el: "Πειθαρχία παράδοσης", ar: "انضباط التسليم" },
      body: {
        en: "Finishes, checks, and client readiness are treated as part of the build.",
        el: "Τα τελειώματα, οι έλεγχοι και η ετοιμότητα πελάτη θεωρούνται μέρος της κατασκευής.",
        ar: "تعد التشطيبات والفحوصات وجاهزية العميل جزءا من عملية البناء.",
      },
    },
  ],
};

const mediaCopy = {
  noteTitle: { en: "Cyprus-built", el: "Χτισμένο στην Κύπρο", ar: "بناء قبرصي" },
  noteBody: {
    en: "Residential, commercial, and development work shaped around controlled delivery.",
    el: "Οικιστικά, εμπορικά και αναπτυξιακά έργα με ελεγχόμενη παράδοση.",
    ar: "أعمال سكنية وتجارية وتطويرية مصممة حول تسليم منضبط.",
  },
  videoLabel: { en: "Motion archive / project film", el: "Αρχείο κίνησης / βίντεο έργου", ar: "أرشيف الحركة / فيلم المشروع" },
  eyebrow: { en: "Media archive", el: "Αρχείο πολυμέσων", ar: "أرشيف الوسائط" },
  title: {
    en: "Project motion carries the redesign.",
    el: "Η κίνηση των έργων οδηγεί τον ανασχεδιασμό.",
    ar: "حركة المشروع تقود إعادة التصميم.",
  },
  body: {
    en: "The local build uses a curated public asset set from the extraction instead of stock photography, with the video archive placed as a cinematic proof point after the project index.",
    el: "Η τοπική έκδοση χρησιμοποιεί επιλεγμένο υλικό από την εξαγωγή αντί για stock φωτογραφίες, με το βίντεο αρχείο ως κινηματογραφική απόδειξη μετά το portfolio έργων.",
    ar: "يعتمد الموقع على أصول حقيقية مختارة بدلا من صور عامة، مع وضع أرشيف الفيديو كدليل بصري بعد فهرس المشاريع.",
  },
} satisfies Record<string, LocalizedText>;

export default function JahoushSite() {
  const { locale } = useLocale();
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
      <SiteHeader home />

      <section id="top" className="hero-section">
        <Image
          className="hero-backdrop"
          src={assetPath("/source-assets/optimized/eleftheria-night-panorama-1600.webp")}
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
              <Link href="/projects" prefetch={false}>{t(copy.hero.cta, locale)}</Link>
              <Link href="/contact" prefetch={false}>{t(copy.hero.secondary, locale)}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-summary section" aria-label="Jahoush Builders company summary">
        <div className="hero-summary-media reveal">
          <Image
            src={assetPath("/source-assets/optimized/asteroid-sunset-tower-1100.webp")}
            alt="Jahoush Builders construction site in progress"
            width={1162}
            height={1354}
          />
          <div className="summary-media-caption">
            <span>{choose(locale, summaryCaption.label)}</span>
            <b>{choose(locale, summaryCaption.title)}</b>
          </div>
        </div>
        <div className="hero-summary-copy reveal">
          <p className="eyebrow">{t(copy.hero.eyebrow, locale)}</p>
          <p className="hero-lead">{t(copy.hero.lead, locale)}</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects" prefetch={false}>
              {t(copy.hero.cta, locale)}
            </Link>
            <Link className="button ghost" href="/contact" prefetch={false}>
              {t(copy.hero.secondary, locale)}
            </Link>
          </div>
          <div className="hero-summary-stats reveal delay-1">
            {summaryStats.map((stat) => (
              <div key={stat.value}>
                <span>{choose(locale, stat.label)}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-proof section" aria-labelledby="trust-proof-title">
        <div className="trust-proof-heading reveal">
          <p className="eyebrow">{choose(locale, { en: "Why choose us", el: "Γιατί εμάς", ar: "لماذا تختارنا" })}</p>
          <h2 id="trust-proof-title">
            {choose(locale, {
              en: "Proof before promises.",
              el: "Απόδειξη πριν από υποσχέσεις.",
              ar: "إثبات قبل الوعود.",
            })}
          </h2>
          <p>
            {choose(locale, {
              en: "The site now makes the company value clearer: engineering control, clear communication, and reliable delivery.",
              el: "Η αξία της εταιρείας είναι πιο καθαρή: τεχνικός έλεγχος, καθαρή επικοινωνία και αξιόπιστη παράδοση.",
              ar: "يوضح الموقع قيمة الشركة: تحكم هندسي، تواصل واضح، وتسليم موثوق.",
            })}
          </p>
        </div>
        <div className="trust-proof-grid reveal delay-1">
          {trustProof.map((item) => (
            <article key={item.value}>
              <strong>{item.value}</strong>
              <h3>{choose(locale, item.label)}</h3>
              <p>{choose(locale, item.body)}</p>
            </article>
          ))}
        </div>
        <div className="why-choose-strip reveal delay-2" aria-label="Main reasons to choose Jahoush Builders">
          {whyChoose.map((item) => (
            <div key={item.title.en}>
              <b>{choose(locale, item.title)}</b>
              <span>{choose(locale, item.body)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="power-strip" aria-label="Design statement">
        <div className="marquee-row">
          {[...powerStripItems[locale], ...powerStripItems[locale]].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </section>

      <section ref={statementRef} className="scroll-statement-section" aria-label="Construction delivery statements">
        <div className="scroll-statement-sticky">
          <div className="scroll-statement-copy">
            <p className="eyebrow">{choose(locale, { en: "Controlled delivery", el: "Ελεγχόμενη παράδοση", ar: "تسليم منضبط" })}</p>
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
          <div className="about-method" aria-label={choose(locale, aboutMethod.aria)}>
            <div className="about-method-heading">
              <span>{choose(locale, aboutMethod.label)}</span>
              <b>{choose(locale, aboutMethod.title)}</b>
            </div>
            <div className="about-method-list">
              {aboutMethod.items.map((item) => (
                <span key={item.key.en}>
                  <i>{choose(locale, item.key)}</i>
                  <b>{choose(locale, item.title)}</b>
                  <small>{choose(locale, item.body)}</small>
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="about-media reveal delay-1">
          <Image
            className="about-media-main"
            src={assetPath("/source-assets/optimized/eleftheria-square-led-1400.webp")}
            alt="Completed city-scale public realm project in Cyprus"
            width={1881}
            height={2048}
            loading="lazy"
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <div className="about-media-note">
            <b>{choose(locale, mediaCopy.noteTitle)}</b>
            <span>{choose(locale, mediaCopy.noteBody)}</span>
          </div>
        </div>
      </section>

      <section className="media-feature section">
        <div className="media-reel reveal">
          <LazyVideo
            className="archive-video"
            src={assetPath("/source-assets/optimized/jb-video-mobile.mp4")}
            poster={assetPath("/source-assets/optimized/hero-project-1000.webp")}
          />
          <span>{choose(locale, mediaCopy.videoLabel)}</span>
        </div>
        <div className="media-copy reveal">
          <p className="eyebrow">{choose(locale, mediaCopy.eyebrow)}</p>
          <h2>{choose(locale, mediaCopy.title)}</h2>
          <p>{choose(locale, mediaCopy.body)}</p>
        </div>
      </section>
    </main>
  );
}
