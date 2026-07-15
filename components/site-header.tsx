"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/site-paths";
import { Locale } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";

type SiteHeaderProps = {
  forceScrolled?: boolean;
  home?: boolean;
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
};

const navCopy = {
  about: { en: "About", el: "Σχετικά", ar: "من نحن" },
  projects: { en: "Projects", el: "Έργα", ar: "المشاريع" },
  services: { en: "Services", el: "Υπηρεσίες", ar: "الخدمات" },
  blog: { en: "Blog", el: "Άρθρα", ar: "المدونة" },
  contact: { en: "Contact", el: "Επικοινωνία", ar: "تواصل" },
};

function label(value: Record<Locale, string>, locale: Locale) {
  return value[locale];
}

const languageNames: Record<Locale, string> = {
  en: "English",
  el: "Ελληνικά",
  ar: "العربية",
};

const languageCodes: Record<Locale, string> = {
  en: "EN",
  el: "EL",
  ar: "AR",
};

export default function SiteHeader({ forceScrolled = false, home = false, locale: controlledLocale, onLocaleChange }: SiteHeaderProps) {
  const localeContext = useLocale();
  const [internalLocale, setInternalLocale] = useState<Locale>("en");
  const [isScrolled, setIsScrolled] = useState(forceScrolled);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openLanguageMenu, setOpenLanguageMenu] = useState<string | null>(null);
  const locale = controlledLocale ?? localeContext.locale ?? internalLocale;
  const scrollStateRef = useRef(forceScrolled);

  useEffect(() => {
    if (forceScrolled) {
      scrollStateRef.current = true;
      return;
    }

    const updateScrollState = () => {
      const nextScrolled = window.scrollY > window.innerHeight - 72;
      if (scrollStateRef.current === nextScrolled) return;

      scrollStateRef.current = nextScrolled;
      setIsScrolled(nextScrolled);
    };
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, [forceScrolled]);

  useEffect(() => {
    if (!openLanguageMenu) return;

    const closeLanguageMenu = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest(".language-select")) {
        setOpenLanguageMenu(null);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenLanguageMenu(null);
    };

    document.addEventListener("pointerdown", closeLanguageMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeLanguageMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openLanguageMenu]);

  const updateLocale = (value: string) => {
    if (value !== "en" && value !== "el" && value !== "ar") return;
    setInternalLocale(value);
    localeContext.setLocale(value);
    onLocaleChange?.(value);
    setOpenLanguageMenu(null);
  };

  const homeHref = home ? "#top" : "/#top";
  const aboutHref = home ? "#about" : "/#about";
  const servicesHref = "/services";
  const languageSelect = (className: string, ariaLabel: string) => {
    const isOpen = openLanguageMenu === className;

    return (
      <div className={`language-select ${className} ${isOpen ? "is-open" : ""}`} dir="ltr">
        <button
          type="button"
          className="language-select-trigger"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setOpenLanguageMenu((current) => (current === className ? null : className))}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpenLanguageMenu(null);
          }}
        >
          <span>{languageCodes[locale]}</span>
        </button>
        <div className="language-select-menu" role="listbox" aria-label={ariaLabel}>
        {(Object.keys(languageNames) as Locale[]).map((language) => (
          <button
            key={language}
            type="button"
            role="option"
            aria-selected={language === locale}
            data-state={language === locale ? "on" : "off"}
            onClick={() => updateLocale(language)}
          >
            <span>{languageCodes[language]}</span>
            {languageNames[language]}
          </button>
        ))}
        </div>
      </div>
    );
  };

  return (
    <header className={`site-nav ${isScrolled ? "is-scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`} aria-label="Primary navigation">
      <Link className="brand" href={homeHref} aria-label="Jahoush Builders home" prefetch={false} onClick={() => setIsMenuOpen(false)}>
        <Image src={assetPath("/source-assets/optimized/jb-power-logo-180.webp")} alt="" width={158} height={100} />
        <span>Jahoush Builders</span>
      </Link>
      <nav>
        <Link href={aboutHref} prefetch={false} onClick={() => setIsMenuOpen(false)}>{label(navCopy.about, locale)}</Link>
        <Link href="/projects" prefetch={false} onClick={() => setIsMenuOpen(false)}>{label(navCopy.projects, locale)}</Link>
        <Link href={servicesHref} prefetch={false} onClick={() => setIsMenuOpen(false)}>{label(navCopy.services, locale)}</Link>
        <Link href="/blog" prefetch={false} onClick={() => setIsMenuOpen(false)}>{label(navCopy.blog, locale)}</Link>
        <Link href="/contact" prefetch={false} onClick={() => setIsMenuOpen(false)}>{label(navCopy.contact, locale)}</Link>
        {languageSelect("mobile-language-select", "Mobile language")}
      </nav>
      {languageSelect("header-language-select", "Language")}
      <button
        className="menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
