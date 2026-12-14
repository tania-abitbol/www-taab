import type { MetadataRoute } from "next";

import { SITE_URL } from "~/config/couple/affiliates";
import { COUPLE_PAGES, couplePath } from "~/config/couple/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = COUPLE_PAGES.map((page) => page.updated).sort().at(-1);
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/creators` },
    { url: `${SITE_URL}/createurs` },
    { url: `${SITE_URL}/couple`, lastModified: latest },
    ...COUPLE_PAGES.map((page) => ({ url: `${SITE_URL}${couplePath(page.slug)}`, lastModified: page.updated })),
  ];
}
