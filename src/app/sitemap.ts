import type { MetadataRoute } from "next";

import { SITE_URL } from "~/config/couple/affiliates";
import { LIVE_LOCALES, coupleContent, couplePath, hreflang, hubPath } from "~/config/couple/site";

const languages = (key?: string) => ({
  languages: Object.fromEntries(Object.entries(hreflang(key)).map(([lang, path]) => [lang, `${SITE_URL}${path}`])),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/creators` },
    { url: `${SITE_URL}/createurs` },
    { url: `${SITE_URL}/bae` },
    ...LIVE_LOCALES.flatMap((locale) => {
      const { pages } = coupleContent(locale);
      return [
        { url: `${SITE_URL}${hubPath(locale)}`, lastModified: pages.map((page) => page.updated).sort().at(-1), alternates: languages() },
        ...pages.map((page) => ({ url: `${SITE_URL}${couplePath(locale, page.slug)}`, lastModified: page.updated, alternates: languages(page.key) })),
      ];
    }),
  ];
}
