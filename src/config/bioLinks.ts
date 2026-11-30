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

export const BIO_APP_IDS = ["truth", "bae"] as const;
export type BioAppId = (typeof BIO_APP_IDS)[number];
export const BIO_STORE_IDS = ["ios", "android"] as const;
export type BioStoreId = (typeof BIO_STORE_IDS)[number];

export type BioApp = {
  id: BioAppId;
  name: string;
  line: string;
  detail: string;
  logo: string;
  theme: "dark" | "light";
  ios: string;
  /** `null` until a real Google Play URL is known. The button stays visible and does not navigate. */
  android: string | null;
};

export const BIO_APPS: BioApp[] = [
  {
    id: "truth",
    name: "Vérité ou Vérité",
    line: "Des questions pour une soirée entre amis.",
    detail: "Un téléphone, tout le groupe.",
    logo: "/images/vérité-logo.svg",
    theme: "dark",
    ios: "https://apps.apple.com/fr/app/v%C3%A9rit%C3%A9-ou-v%C3%A9rit%C3%A9/id6480046704",
    // TODO: Google Play — aucune fiche TAAB trouvée (novembre 2026).
    // Remplacer null par https://play.google.com/store/apps/details?id=...
    android: null,
  },
  {
    id: "bae",
    name: "Bae",
    line: "Le jeu de couple.",
    detail: "Des questions pour se redécouvrir à deux.",
    logo: "/images/bae-logo.svg",
    theme: "light",
    ios: "https://apps.apple.com/fr/app/bae-jeu-de-couple/id1574150149",
    // TODO: Google Play — package Android com.bae_app.app, mais
    // https://play.google.com/store/apps/details?id=com.bae_app.app répond 404.
    android: null,
  },
];

export const isPlatformSource = (value: string | undefined | null): value is PlatformSource =>
  value === "ig" || value === "fb" || value === "tt" || value === "yt";

export const isBioApp = (value: string | null): value is BioAppId => value === "truth" || value === "bae";

export const isBioStore = (value: string | null): value is BioStoreId => value === "ios" || value === "android";

export const storeDestination = (app: BioAppId, store: BioStoreId) => {
  const found = BIO_APPS.find((item) => item.id === app);
  if (!found) return null;
  return store === "ios" ? found.ios : found.android;
};

export const storeClickPath = (app: BioAppId, store: BioStoreId) => `/go/out?app=${app}&store=${store}`;
