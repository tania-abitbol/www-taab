/** Public link-in-bio paths. Counts live in Netlify Blobs (`bio-links`). */

export const BIO_PAGE_PATH = "/liens";

export const PLATFORM_SOURCES = ["ig", "fb", "tt", "yt"] as const;
export type PlatformSource = (typeof PLATFORM_SOURCES)[number];

export const BIO_LINKS: Record<PlatformSource, { path: string; label: string }> = {
  ig: { path: "/go/ig", label: "Instagram" },
  fb: { path: "/go/fb", label: "Facebook" },
  tt: { path: "/go/tt", label: "TikTok" },
  yt: { path: "/go/yt", label: "YouTube" },
};

/** Second Instagram account. Counted on its own and sent straight to the Bae App Store. */
export const BAE_IG_SOURCE = "bae-ig" as const;
export const BAE_IG_PATH = "/go/bae-ig";
export type BaeIgSource = typeof BAE_IG_SOURCE;
export type CountedVisit = PlatformSource | BaeIgSource;

export const BIO_APP_IDS = ["truth", "bae"] as const;
export type BioAppId = (typeof BIO_APP_IDS)[number];
export const BIO_STORE_IDS = ["ios", "android"] as const;
export type BioStoreId = (typeof BIO_STORE_IDS)[number];

/** Apple App Store Connect campaign attribution. */
export const APPLE_PROVIDER_TOKEN = "128359879";
export const APPLE_MEDIA_TYPE = "8";
export const APPLE_APP_STORE_IDS: Record<BioAppId, string> = {
  truth: "6480046704",
  bae: "1574150149",
};

export const CAMPAIGN_SOURCES = ["ig", "fb", "tt", "yt", "direct", BAE_IG_SOURCE] as const;
export type CampaignSource = (typeof CAMPAIGN_SOURCES)[number];

export type BioApp = {
  id: BioAppId;
  name: string;
  line: string;
  detail: string;
  logo: string;
  /** Card fill. Both stay saturated so neither app reads as the secondary choice. */
  color: string;
  ios: string;
  /** No Google Play listing. The page does not offer an Android button. */
  android: null;
};

export const BIO_APPS: BioApp[] = [
  {
    id: "truth",
    name: "Vérité ou Vérité",
    line: "Le party game entre potes.",
    detail: "Un téléphone, tout le groupe, et les vérités fusent.",
    logo: "/images/vérité-logo.svg",
    color: "#14163F",
    ios: "https://apps.apple.com/fr/app/v%C3%A9rit%C3%A9-ou-v%C3%A9rit%C3%A9/id6480046704",
    android: null,
  },
  {
    id: "bae",
    name: "Bae",
    line: "Le jeu de couple, maintenant.",
    detail: "Des questions pour vous deux, sans tourner autour.",
    logo: "/images/bae-logo.svg",
    color: "#D3223E",
    ios: "https://apps.apple.com/fr/app/bae-jeu-de-couple/id1574150149",
    android: null,
  },
];

export const isPlatformSource = (value: string | undefined | null): value is PlatformSource =>
  value === "ig" || value === "fb" || value === "tt" || value === "yt";

export const isCampaignSource = (value: string | undefined | null): value is CampaignSource =>
  isPlatformSource(value) || value === "direct" || value === BAE_IG_SOURCE;

export const isBioApp = (value: string | null): value is BioAppId => value === "truth" || value === "bae";

export const isBioStore = (value: string | null): value is BioStoreId => value === "ios" || value === "android";

export const storeDestination = (app: BioAppId, store: BioStoreId) => {
  const found = BIO_APPS.find((item) => item.id === app);
  if (!found) return null;
  return store === "ios" ? found.ios : found.android;
};

/** Apple campaign tokens: letters, digits, underscore, max 40. Hyphens become underscores. */
export const sanitizeCampaignToken = (value: string) => value.replace(/-/g, "_").replace(/[^A-Za-z0-9_]/g, "").slice(0, 40);

export const campaignToken = (source: string | undefined | null) => {
  const allowed = isCampaignSource(source) ? source : "direct";
  const token = sanitizeCampaignToken(`go_${allowed}`);
  return token || "go_direct";
};

export const iosCampaignUrl = (app: BioAppId, source: string | undefined | null) => {
  const id = APPLE_APP_STORE_IDS[app];
  const ct = campaignToken(source);
  return `https://apps.apple.com/app/apple-store/id${id}?pt=${APPLE_PROVIDER_TOKEN}&ct=${ct}&mt=${APPLE_MEDIA_TYPE}`;
};

export const storeClickPath = (app: BioAppId, store: BioStoreId, source?: string | null) => {
  const params = new URLSearchParams({ app, store });
  if (isPlatformSource(source)) params.set("src", source);
  return `/go/out?${params.toString()}`;
};

export const bioPagePath = (source?: string | null) =>
  isPlatformSource(source) ? `${BIO_PAGE_PATH}?src=${source}` : BIO_PAGE_PATH;
