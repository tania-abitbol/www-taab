import type { Locale } from "./types";

/**
 * Outbound partners of the /couple pages.
 *
 * A partner pays a commission only once its id below is filled in. Until then
 * its links are plain links and the page says so. Fill an id only after the
 * programme has accepted the site: a made-up id sends the commission nowhere.
 */

export const SITE_URL = "https://taabapps.com";

/** One Amazon Partenaires tag per national store: the French tag earns nothing on the others. */
const AMAZON: Record<Locale, { host: string; tag: string }> = {
  fr: { host: "www.amazon.fr", tag: "taab07-21" },
  en: { host: "www.amazon.com", tag: "" },
  es: { host: "www.amazon.es", tag: "" },
  de: { host: "www.amazon.de", tag: "" },
  it: { host: "www.amazon.it", tag: "" },
  pt: { host: "www.amazon.com.br", tag: "" },
};
/** Awin publisher id (one for every Awin merchant). */
const AWIN_PUBLISHER_ID: string = "";
/** Awin merchant ids, given on each programme's page once accepted. */
const AWIN_MERCHANTS: Record<string, string> = {
  wonderbox: "",
  smartbox: "",
  etsy: "",
  getyourguide: "",
  booking: "",
};

/** Wonderbox and Smartbox links lead to their French stores: use them on the French pages only. */
export type PartnerId = "amazon" | "wonderbox" | "smartbox" | "etsy" | "getyourguide" | "booking";

const ETSY: Record<Locale, string> = { fr: "/fr", en: "", es: "/es", de: "/de", it: "/it", pt: "/pt" };
const GETYOURGUIDE: Record<Locale, string> = {
  fr: "https://www.getyourguide.fr",
  en: "https://www.getyourguide.com",
  es: "https://www.getyourguide.es",
  de: "https://www.getyourguide.de",
  it: "https://www.getyourguide.it",
  pt: "https://www.getyourguide.com/pt-br",
};
const BOOKING: Record<Locale, string> = { fr: "fr", en: "en-gb", es: "es", de: "de", it: "it", pt: "pt-br" };

const search = (base: string, path: string, query: string) => (query ? `${base}${path}${encodeURIComponent(query)}` : `${base}/`);

const DESTINATIONS: Record<PartnerId, { name: string; url: (query: string, locale: Locale) => string }> = {
  amazon: { name: "Amazon", url: (q, locale) => search(`https://${AMAZON[locale].host}`, "/s?k=", q) },
  wonderbox: { name: "Wonderbox", url: () => "https://www.wonderbox.fr/" },
  smartbox: { name: "Smartbox", url: () => "https://www.smartbox.com/fr/" },
  etsy: { name: "Etsy", url: (q, locale) => search(`https://www.etsy.com${ETSY[locale]}`, "/search?q=", q) },
  getyourguide: { name: "GetYourGuide", url: (q, locale) => search(GETYOURGUIDE[locale], "/s/?q=", q) },
  booking: { name: "Booking.com", url: (_, locale) => `https://www.booking.com/index.${BOOKING[locale]}.html` },
};

export const isAffiliated = (partner: PartnerId, locale: Locale) =>
  partner === "amazon" ? AMAZON[locale].tag !== "" : AWIN_PUBLISHER_ID !== "" && AWIN_MERCHANTS[partner] !== "";

export const partnerName = (partner: PartnerId) => DESTINATIONS[partner].name;

export const partnerLink = (partner: PartnerId, query: string, locale: Locale) => {
  const destination = DESTINATIONS[partner].url(query, locale);
  if (!isAffiliated(partner, locale)) return destination;
  if (partner === "amazon") {
    const url = new URL(destination);
    url.searchParams.set("tag", AMAZON[locale].tag);
    return url.toString();
  }
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_MERCHANTS[partner]}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent(destination)}`;
};

const APP_STORE_COUNTRY: Record<Locale, string> = { fr: "fr", en: "us", es: "es", de: "de", it: "it", pt: "br" };
/**
 * `pt` and `ct` come from App Store Connect (Analyses > Campagnes): Apple then counts the downloads these pages bring.
 * One campaign for the whole section, because Apple hides a campaign until five people have installed from it.
 */
export const baeAppStoreUrl = (locale: Locale) =>
  `https://apps.apple.com/${APP_STORE_COUNTRY[locale]}/app/id1574150149?pt=128359879&ct=blog-couple&mt=8`;
