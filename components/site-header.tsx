"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { assetPath } from "@/lib/site-paths";

type Locale = "en" | "el";

type SiteHeaderProps = {
  forceScrolled?: boolean;
  home?: boolean;
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
};

const navCopy = {
  about: { en: "About", el: "Σχετικά" },
  projects: { en: "Projects", el: "Έργα" },
  services: { en: "Services", el: "Υπηρεσίες" },
  blog: { en: "Blog", el: "Blog" },
  contact: { en: "Contact", el: "Επικοινωνία" },
};

function label(value: { en: string; el: string }, locale: Locale) {
  return value[locale];
}

export default function SiteHeader({ forceScrolled = false, home = false, locale: controlledLocale, onLocaleChange }: SiteHeaderProps) {
  const [internalLocale, setInternalLocale] = useState<Locale>("en");
  const [isScrolled, setIsScrolled] = useState(forceScrolled);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = controlledLocale ?? internalLocale;

  useEffect(() => {
    if (forceScrolled) {
      return;
    }

    const updateScrollState = () => setIsScrolled(window.scrollY > window.innerHeight - 72);
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, [forceScrolled]);

  const updateLocale = (value: string) => {
    if (value !== "en" && value !== "el") return;
    setInternalLocale(value);
    onLocaleChange?.(value);
  };

  const homeHref = home ? "#top" : "/#top";
  const aboutHref = home ? "#about" : "/#about";
  const servicesHref = "/services";

  return (
    <header className={`site-nav ${isScrolled ? "is-scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`} aria-label="Primary navigation">
      <Link className="brand" href={homeHref} aria-label="Jahoush Builders home" onClick={() => setIsMenuOpen(false)}>
        <Image src={assetPath("/source-assets/jb-power-logo.png")} alt="" width={158} height={100} priority />
        <span>Jahoush Builders</span>
      </Link>
      <nav>
        <Link href={aboutHref} onClick={() => setIsMenuOpen(false)}>{label(navCopy.about, locale)}</Link>
        <Link href="/projects" onClick={() => setIsMenuOpen(false)}>{label(navCopy.projects, locale)}</Link>
        <Link href={servicesHref} onClick={() => setIsMenuOpen(false)}>{label(navCopy.services, locale)}</Link>
        <Link href="/blog" onClick={() => setIsMenuOpen(false)}>{label(navCopy.blog, locale)}</Link>
        <Link href="/contact" onClick={() => setIsMenuOpen(false)}>{label(navCopy.contact, locale)}</Link>
        <ToggleGroup.Root className="locale-switch mobile-locale-switch" type="single" value={locale} onValueChange={updateLocale} aria-label="Mobile language switcher">
          <ToggleGroup.Item className="locale-option" value="en" aria-label="Switch to English">
            EN
          </ToggleGroup.Item>
          <ToggleGroup.Item className="locale-option" value="el" aria-label="Switch to Greek">
            EL
          </ToggleGroup.Item>
        </ToggleGroup.Root>
      </nav>
      <ToggleGroup.Root className="locale-switch header-locale-switch" type="single" value={locale} onValueChange={updateLocale} aria-label="Language switcher">
        <ToggleGroup.Item className="locale-option" value="en" aria-label="Switch to English">
          EN
        </ToggleGroup.Item>
        <ToggleGroup.Item className="locale-option" value="el" aria-label="Switch to Greek">
          EL
        </ToggleGroup.Item>
      </ToggleGroup.Root>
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
