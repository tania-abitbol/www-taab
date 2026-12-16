import { de } from "./content/de";
import { en } from "./content/en";
import { es } from "./content/es";
import { fr } from "./content/fr";
import { it } from "./content/it";
import { pt } from "./content/pt";
import type { CoupleContent, CouplePage, Locale } from "./types";

/** A language goes live by being listed here. */
const CONTENT: Partial<Record<Locale, CoupleContent>> = { fr, en, es, de, it, pt };

export const LIVE_LOCALES = Object.keys(CONTENT) as Locale[];
/** French keeps the original /couple addresses; the others live under their language code. */
export const TRANSLATED_LOCALES = LIVE_LOCALES.filter((locale) => locale !== "fr");

export const HTML_LANG: Record<Locale, string> = { fr: "fr", en: "en", es: "es", de: "de", it: "it", pt: "pt-BR" };
export const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_US", es: "es_ES", de: "de_DE", it: "it_IT", pt: "pt_BR" };
export const LANGUAGE_NAMES: Record<Locale, string> = { fr: "Français", en: "English", es: "Español", de: "Deutsch", it: "Italiano", pt: "Português" };

export const coupleContent = (locale: Locale): CoupleContent => {
  const content = CONTENT[locale];
  if (!content) throw new Error(`No /couple content for "${locale}"`);
  return content;
};

export const hubPath = (locale: Locale) => (locale === "fr" ? "/couple" : `/${locale}/couple`);
export const couplePath = (locale: Locale, slug: string) => `${hubPath(locale)}/${slug}`;

export const findBySlug = (locale: Locale, slug: string) => coupleContent(locale).pages.find((page) => page.slug === slug);
export const findByKey = (locale: Locale, key: string) => coupleContent(locale).pages.find((page) => page.key === key);

/** Path of the same page in every live language. Without a key, the hub. */
export const translations = (key?: string): { locale: Locale; path: string }[] =>
  LIVE_LOCALES.flatMap((locale) => {
    if (!key) return [{ locale, path: hubPath(locale) }];
    const page = findByKey(locale, key);
    return page ? [{ locale, path: couplePath(locale, page.slug) }] : [];
  });

/** hreflang map. English answers for the languages we do not publish. */
export const hreflang = (key?: string): Record<string, string> => {
  const paths = translations(key);
  const fallback = paths.find(({ locale }) => locale === "en");
  return {
    ...Object.fromEntries(paths.map(({ locale, path }) => [HTML_LANG[locale], path])),
    ...(fallback ? { "x-default": fallback.path } : {}),
  };
};

/** Pool of the question of the day: every list except the spicy one and those about a difficulty, so the page is safe to open anywhere. */
export const dailyQuestions = (pages: CouplePage[]): string[] =>
  pages
    .filter((page) => page.key !== "questions-coquines-couple" && page.topic !== "talk")
    .flatMap((page) => page.blocks.flatMap((block) => (block.type === "questions" && block.id !== "intimes" ? block.items : [])));
