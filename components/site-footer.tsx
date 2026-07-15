 "use client";

import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/site-paths";
import { Locale } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";

type SiteFooterProps = {
  locale?: Locale;
};

const footerCopy = {
  en: {
    description:
      "J.B. Jahoush Builders LTD delivers residential, commercial, and development construction across Cyprus with controlled coordination, reliable execution, and quality-led handover.",
    contact: "Contact",
    hours: "Business Hours",
    nav: "Navigation",
    services: "Services",
    trust: "Trust",
    legal: "Legal",
    social: "Social",
    officePhone: "Office",
    mobilePhone: "Mobile",
    email: "Email",
    address: "Office Base",
    maps: "Open Map Route",
    whatsapp: "WhatsApp",
    weekdays: "Monday - Friday",
    officeHours: "08:00 - 16:00",
    weekend: "Weekend and public holidays by appointment",
    serviceArea: "Serving Cyprus",
    navItems: ["Home", "About Us", "Services", "Projects", "Contact", "Request a Quote"],
    serviceItems: ["Residential Construction", "Commercial Construction", "Renovations", "Interior Fit-Out", "Project Management"],
    trustItems: ["14+ years experience", "Experienced team", "Quality controlled", "Free consultation"],
    legalItems: ["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Sitemap"],
    backTop: "Back to Top",
    copyright: "J.B. Jahoush Builders LTD. All rights reserved.",
  },
  el: {
    description:
      "Η J.B. Jahoush Builders LTD παραδίδει οικιστικά, εμπορικά και αναπτυξιακά έργα στην Κύπρο με ελεγχόμενο συντονισμό, αξιόπιστη εκτέλεση και ποιοτική παράδοση.",
    contact: "Επικοινωνία",
    hours: "Ώρες λειτουργίας",
    nav: "Πλοήγηση",
    services: "Υπηρεσίες",
    trust: "Αξιοπιστία",
    legal: "Νομικά",
    social: "Κοινωνικά",
    officePhone: "Γραφείο",
    mobilePhone: "Κινητό",
    email: "Ηλεκτρονικό ταχυδρομείο",
    address: "Βάση γραφείου",
    maps: "Άνοιγμα διαδρομής",
    whatsapp: "WhatsApp",
    weekdays: "Δευτέρα - Παρασκευή",
    officeHours: "08:00 - 16:00",
    weekend: "Σαββατοκύριακα και αργίες με ραντεβού",
    serviceArea: "Εξυπηρέτηση Κύπρου",
    navItems: ["Αρχική", "Σχετικά", "Υπηρεσίες", "Έργα", "Επικοινωνία", "Προσφορά"],
    serviceItems: ["Οικιστικές κατασκευές", "Εμπορικές κατασκευές", "Ανακαινίσεις", "Εσωτερικές διαμορφώσεις", "Διαχείριση έργου"],
    trustItems: ["14+ χρόνια εμπειρίας", "Έμπειρη ομάδα", "Ποιοτικός έλεγχος", "Δωρεάν συμβουλή"],
    legalItems: ["Πολιτική απορρήτου", "Όροι χρήσης", "Πολιτική cookies", "Χάρτης ιστότοπου"],
    backTop: "Πάνω",
    copyright: "J.B. Jahoush Builders LTD. Με επιφύλαξη κάθε δικαιώματος.",
  },
  ar: {
    description:
      "تقدم J.B. Jahoush Builders LTD أعمال البناء السكنية والتجارية والتطويرية في قبرص من خلال تنسيق مضبوط وتنفيذ موثوق وتسليم قائم على الجودة.",
    contact: "تواصل",
    hours: "ساعات العمل",
    nav: "التنقل",
    services: "الخدمات",
    trust: "الثقة",
    legal: "القانوني",
    social: "التواصل الاجتماعي",
    officePhone: "المكتب",
    mobilePhone: "الموبايل",
    email: "البريد الإلكتروني",
    address: "موقع المكتب",
    maps: "فتح المسار على الخريطة",
    whatsapp: "واتساب",
    weekdays: "الاثنين - الجمعة",
    officeHours: "08:00 - 16:00",
    weekend: "عطلات نهاية الأسبوع والعطل الرسمية بموعد",
    serviceArea: "نخدم قبرص",
    navItems: ["الرئيسية", "من نحن", "الخدمات", "المشاريع", "تواصل", "طلب عرض سعر"],
    serviceItems: ["بناء سكني", "بناء تجاري", "تجديدات", "تشطيب داخلي", "إدارة المشاريع"],
    trustItems: ["14+ سنة خبرة", "فريق خبير", "جودة مضبوطة", "استشارة مجانية"],
    legalItems: ["سياسة الخصوصية", "الشروط والأحكام", "سياسة ملفات الارتباط", "خريطة الموقع"],
    backTop: "إلى الأعلى",
    copyright: "J.B. Jahoush Builders LTD. جميع الحقوق محفوظة.",
  },
};

const contactLinks = {
  office: "tel:+35722003575",
  mobile: "tel:+35799254691",
  email: "mailto:info@jahoushbuilders.com",
  maps: "https://www.google.com/maps/search/?api=1&query=D1%20Arch.%20Makarios%20III%20Ave.%20Pallouriotissa%20Nicosia",
  whatsapp: "https://wa.me/35799254691",
  facebook: "https://www.facebook.com/JBJahoushBuilders/",
  instagram: "https://www.instagram.com/jahoushbuilders/",
};

const navHref = ["/#top", "/#about", "/services", "/projects", "/contact", "/contact#consultation-form"];
const legalHref = ["/contact", "/contact", "/contact", "/sitemap.xml"];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.5-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.57v1.9h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.35" cy="6.65" r="1.1" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.1 4.5 9.4 4c.7-.1 1.4.3 1.7 1l.9 2.2c.2.6.1 1.2-.4 1.6l-1.2 1c.8 1.6 2.1 3 3.8 3.8l1-1.2c.4-.5 1.1-.6 1.6-.4l2.2.9c.7.3 1.1 1 .9 1.7l-.5 2.3c-.2.7-.8 1.1-1.5 1.1C11.3 18 6 12.7 6 6.1c0-.7.5-1.3 1.1-1.6Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.2c0-.7.5-1.2 1.2-1.2h13.6c.7 0 1.2.5 1.2 1.2v9.6c0 .7-.5 1.2-1.2 1.2H5.2c-.7 0-1.2-.5-1.2-1.2V7.2Z" />
      <path d="m5 7 7 5.2L19 7" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6-5.1 6-11a6 6 0 0 0-12 0c0 5.9 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 19 6 15.9A7.2 7.2 0 1 1 8.2 18l-3 .9Z" />
      <path d="M9.4 8.6c.2-.3.4-.3.6-.3h.5c.2 0 .4.1.5.4l.6 1.4c.1.3 0 .5-.1.6l-.4.5c-.1.1-.2.3-.1.5.3.6 1.1 1.7 2.3 2.3.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.7-.1l1.4.7c.3.1.4.3.4.5 0 .5-.3 1.4-1 1.7-.8.4-2.5.2-4.2-1.1-1.9-1.4-3.1-3.5-3.3-4.7-.2-.7.1-1.3.5-1.6Z" />
    </svg>
  );
}

export default function SiteFooter({ locale = "en" }: SiteFooterProps) {
  const localeContext = useLocale();
  const copy = footerCopy[localeContext.locale ?? locale];
  const navItems = copy.navItems as string[];
  const serviceItems = copy.serviceItems as string[];
  const trustItems = copy.trustItems as string[];
  const legalItems = copy.legalItems as string[];

  return (
    <footer id="footer" className="site-footer" aria-label="Jahoush Builders footer">
      <div className="footer-shell">
        <div className="footer-brand-panel">
          <Link className="footer-logo-lockup" href="/#top" prefetch={false} aria-label="Jahoush Builders home">
            <Image src={assetPath("/source-assets/optimized/jb-power-logo-180.webp")} alt="" width={126} height={80} />
            <span>
              <b>Jahoush Builders</b>
              <small>{copy.serviceArea}</small>
            </span>
          </Link>
          <p>{copy.description}</p>
          <div className="footer-trust-strip" aria-label={copy.trust}>
            {trustItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="footer-contact-panel">
          <a className="footer-contact-line" href={contactLinks.office}>
            <PhoneIcon />
            <span><small>{copy.officePhone}</small><b>+357 22003575</b></span>
          </a>
          <a className="footer-contact-line" href={contactLinks.mobile}>
            <PhoneIcon />
            <span><small>{copy.mobilePhone}</small><b>+357 99254691</b></span>
          </a>
          <a className="footer-contact-line" href={contactLinks.email}>
            <MailIcon />
            <span><small>{copy.email}</small><b>info@jahoushbuilders.com</b></span>
          </a>
          <a className="footer-contact-line footer-address-line" href={contactLinks.maps} target="_blank" rel="noreferrer">
            <MapIcon />
            <span><small>{copy.address}</small><b>D1. Arch. Makarios III Ave., Pallouriotissa, Nicosia</b></span>
          </a>
          <div className="footer-contact-actions">
            <a href={contactLinks.maps} target="_blank" rel="noreferrer">
              <MapIcon />
              <span>{copy.maps}</span>
            </a>
            <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer">
              <WhatsAppIcon />
              <span>{copy.whatsapp}</span>
            </a>
          </div>
        </div>

        <div className="footer-hours-panel">
          <span>{copy.hours}</span>
          <b>{copy.weekdays}</b>
          <strong>{copy.officeHours}</strong>
          <small>{copy.weekend}</small>
        </div>

        <nav className="footer-link-column footer-nav-column" aria-label={copy.nav}>
          <span>{copy.nav}</span>
          {navItems.map((item, index) => (
            <Link key={item} href={navHref[index]}>
              {item}
            </Link>
          ))}
        </nav>

        <div className="footer-link-column footer-service-column" aria-label={copy.services}>
          <span>{copy.services}</span>
          {serviceItems.map((item) => (
            <Link key={item} href="/services">
              {item}
            </Link>
          ))}
        </div>

        <div className="footer-social-panel">
          <span>{copy.social}</span>
          <div>
            <a className="footer-social facebook" href={contactLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookIcon />
              <b>Facebook</b>
            </a>
            <a className="footer-social instagram" href={contactLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon />
              <b>Instagram</b>
            </a>
          </div>
        </div>

        <div className="footer-legal-row">
          <p>
            © {new Date().getFullYear()} {copy.copyright}
          </p>
          <nav aria-label={copy.legal}>
            {legalItems.map((item, index) => (
              <Link key={item} href={legalHref[index]}>
                {item}
              </Link>
            ))}
          </nav>
          <a className="footer-back-top" href="#top" aria-label={copy.backTop}>
            ↑
          </a>
        </div>
      </div>
      <a className="floating-whatsapp" href={contactLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
        <span>{copy.whatsapp}</span>
      </a>
    </footer>
  );
}
