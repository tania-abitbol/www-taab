/**
 * Outbound partners of the /couple pages.
 *
 * A partner pays a commission only once its id below is filled in. Until then
 * its links are plain links and the page says so. Fill an id only after the
 * programme has accepted the site: a made-up id sends the commission nowhere.
 */

export const SITE_URL = "https://taabapps.com";

/** Amazon Partenaires tag. */
const AMAZON_TAG: string = "taab07-21";
/** Awin publisher id (one for every Awin merchant). */
const AWIN_PUBLISHER_ID: string = "";
/** Awin merchant ids, given on each programme's page once accepted. */
const AWIN_MERCHANTS: Record<string, string> = {
  wonderbox: "",
  smartbox: "",
  etsy: "",
  getyourguide: "",
};

export type PartnerId = "amazon" | "wonderbox" | "smartbox" | "etsy" | "getyourguide";

const DESTINATIONS: Record<PartnerId, { name: string; url: (query: string) => string }> = {
  amazon: {
    name: "Amazon",
    url: (q) => (q ? `https://www.amazon.fr/s?k=${encodeURIComponent(q)}` : "https://www.amazon.fr/"),
  },
  wonderbox: { name: "Wonderbox", url: () => "https://www.wonderbox.fr/" },
  smartbox: { name: "Smartbox", url: () => "https://www.smartbox.com/fr/" },
  etsy: {
    name: "Etsy",
    url: (q) => (q ? `https://www.etsy.com/fr/search?q=${encodeURIComponent(q)}` : "https://www.etsy.com/fr/"),
  },
  getyourguide: {
    name: "GetYourGuide",
    url: (q) => (q ? `https://www.getyourguide.fr/s/?q=${encodeURIComponent(q)}` : "https://www.getyourguide.fr/"),
  },
};

export const isAffiliated = (partner: PartnerId) =>
  partner === "amazon" ? AMAZON_TAG !== "" : AWIN_PUBLISHER_ID !== "" && AWIN_MERCHANTS[partner] !== "";

export const partnerName = (partner: PartnerId) => DESTINATIONS[partner].name;

export const partnerLink = (partner: PartnerId, query: string) => {
  const destination = DESTINATIONS[partner].url(query);
  if (!isAffiliated(partner)) return destination;
  if (partner === "amazon") {
    const url = new URL(destination);
    url.searchParams.set("tag", AMAZON_TAG);
    return url.toString();
  }
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_MERCHANTS[partner]}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent(destination)}`;
};

export const BAE_APP_STORE_URL = "https://apps.apple.com/fr/app/id1574150149";
