import type { Metadata } from "next";

import { photoUrl } from "./photos";
import { OG_LOCALE, coupleContent, couplePath, findBySlug, hreflang, hubPath } from "./site";
import type { Locale } from "./types";

const images = (cover: Parameters<typeof photoUrl>[0]) => [{ url: photoUrl(cover, 1200, 630), width: 1200, height: 630 }];

export const hubMetadata = (locale: Locale): Metadata => {
  const { ui } = coupleContent(locale);
  return {
    title: { absolute: ui.hubMetaTitle },
    description: ui.hubDescription,
    alternates: { canonical: hubPath(locale), languages: hreflang() },
    openGraph: { title: ui.hubMetaTitle, description: ui.hubDescription, url: hubPath(locale), locale: OG_LOCALE[locale], type: "website", siteName: "TAAB", images: images("coverQuestions") },
  };
};

export const articleMetadata = (locale: Locale, slug: string): Metadata => {
  const page = findBySlug(locale, slug);
  if (!page) return {};
  const path = couplePath(locale, page.slug);
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical: path, languages: hreflang(page.key) },
    openGraph: { title: page.metaTitle, description: page.description, url: path, locale: OG_LOCALE[locale], type: "article", siteName: "TAAB", images: images(page.cover) },
  };
};
