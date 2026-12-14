import type { MetadataRoute } from "next";

import { SITE_URL } from "~/config/couple/affiliates";

/** Open to every crawler, AI ones included. Private tools stay out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/posting", "/go", "/liens"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
