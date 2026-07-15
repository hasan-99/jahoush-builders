"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { isRTL, Locale, localeLabels, phraseTranslations } from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  labels: typeof localeLabels;
};

const storageKey = "jahoush-builders-locale-v1";
const LocaleContext = createContext<LocaleContextValue | null>(null);
const originalText = new WeakMap<Text, string>();
const originalAttribute = new WeakMap<Element, Map<string, string>>();

function normalizeText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function translateText(value: string, locale: Locale) {
  if (locale === "en") return value;
  const dictionary = phraseTranslations[locale];
  const normalized = normalizeText(value);
  return dictionary[normalized] ?? value;
}

function translateAttribute(element: Element, attribute: string, locale: Locale) {
  const value = element.getAttribute(attribute);
  if (!value) return;

  let attributes = originalAttribute.get(element);
  if (!attributes) {
    attributes = new Map();
    originalAttribute.set(element, attributes);
  }

  if (!attributes.has(attribute)) {
    attributes.set(attribute, value);
  }

  const original = attributes.get(attribute) ?? value;
  const translated = translateText(original, locale);
  if (element.getAttribute(attribute) !== translated) {
    element.setAttribute(attribute, translated);
  }
}

function translateDOM(locale: Locale) {
  const root = document.body;
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SVG", "PATH"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return normalizeText(node.textContent ?? "") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  let current = walker.nextNode() as Text | null;
  while (current) {
    if (!originalText.has(current)) {
      originalText.set(current, current.data);
    }
    const original = originalText.get(current) ?? current.data;
    const translated = translateText(original, locale);
    if (current.data !== translated) {
      current.data = translated;
    }
    current = walker.nextNode() as Text | null;
  }

  root.querySelectorAll("[placeholder], [aria-label], [title], [alt]").forEach((element) => {
    translateAttribute(element, "placeholder", locale);
    translateAttribute(element, "aria-label", locale);
    translateAttribute(element, "title", locale);
    translateAttribute(element, "alt", locale);
  });
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = window.localStorage.getItem(storageKey);
      if (stored === "en" || stored === "el" || stored === "ar") {
        setLocaleState(stored);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? "rtl" : "ltr";
    document.body.dataset.locale = locale;
    document.body.classList.toggle("is-rtl", isRTL(locale));
    window.localStorage.setItem(storageKey, locale);
    translateDOM(locale);

    const observer = new MutationObserver(() => translateDOM(locale));
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      labels: localeLabels,
      setLocale: (nextLocale) => setLocaleState(nextLocale),
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}
