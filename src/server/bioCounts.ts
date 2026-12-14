import { BAE_IG_SOURCE, BIO_APP_IDS, BIO_STORE_IDS, type BioAppId, type BioStoreId, type CountedVisit, isPlatformSource } from "~/config/bioLinks";

export const PARIS_TZ = "Europe/Paris";
export const STORED_SOURCES = ["ig", "fb", "tt", "yt", "direct", BAE_IG_SOURCE] as const;
export type StoredSource = (typeof STORED_SOURCES)[number];

export const SOURCE_LABELS: Record<StoredSource, string> = {
  ig: "Instagram",
  fb: "Facebook",
  tt: "TikTok",
  yt: "YouTube",
  direct: "Sans lien court",
  "bae-ig": "Instagram Bae",
};

export const BIO_SOURCE_COOKIE = "taab_bio_src";
export const BIO_SEEN_COOKIE = "taab_bio_seen";
/** Latest platform follows the browser for a week. Not personal data. */
export const SOURCE_COOKIE_SECONDS = 60 * 60 * 24 * 7;
/** Collapses a double fetch from an in-app browser. A later visit still counts. */
export const SEEN_COOKIE_SECONDS = 30;

export const DEFAULT_RANGE_DAYS = 14;
export const MAX_RANGE_DAYS = 120;

export type DayCounts = {
  visits: Record<StoredSource, number>;
  clicks: Record<StoredSource, Record<BioAppId, Record<BioStoreId, number>>>;
};

const clickRow = (): Record<BioAppId, Record<BioStoreId, number>> => ({
  truth: { ios: 0, android: 0 },
  bae: { ios: 0, android: 0 },
});

export const emptyDay = (): DayCounts => ({
  visits: { ig: 0, fb: 0, tt: 0, yt: 0, direct: 0, "bae-ig": 0 },
  clicks: {
    ig: clickRow(),
    fb: clickRow(),
    tt: clickRow(),
    yt: clickRow(),
    direct: clickRow(),
    "bae-ig": clickRow(),
  },
});

const asCount = (value: unknown) => (typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : 0);

export const cleanDay = (value: unknown): DayCounts | null => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as { visits?: unknown; clicks?: unknown };
  const day = emptyDay();
  if (raw.visits && typeof raw.visits === "object" && !Array.isArray(raw.visits)) {
    for (const source of STORED_SOURCES) day.visits[source] = asCount((raw.visits as Record<string, unknown>)[source]);
  }
  if (raw.clicks && typeof raw.clicks === "object" && !Array.isArray(raw.clicks)) {
    for (const source of STORED_SOURCES) {
      const byApp = (raw.clicks as Record<string, unknown>)[source];
      if (!byApp || typeof byApp !== "object" || Array.isArray(byApp)) continue;
      for (const app of BIO_APP_IDS) {
        const byStore = (byApp as Record<string, unknown>)[app];
        if (!byStore || typeof byStore !== "object" || Array.isArray(byStore)) continue;
        for (const store of BIO_STORE_IDS) {
          day.clicks[source][app][store] = asCount((byStore as Record<string, unknown>)[store]);
        }
      }
    }
  }
  return day;
};

export const addVisit = (day: DayCounts, source: CountedVisit) => {
  day.visits[source] += 1;
};

export const addClick = (day: DayCounts, source: StoredSource, app: BioAppId, store: BioStoreId) => {
  day.clicks[source][app][store] += 1;
};

export const totalOf = (days: DayCounts[]): DayCounts => {
  const totals = emptyDay();
  for (const day of days) {
    for (const source of STORED_SOURCES) {
      totals.visits[source] += day.visits[source];
      for (const app of BIO_APP_IDS) {
        for (const store of BIO_STORE_IDS) totals.clicks[source][app][store] += day.clicks[source][app][store];
      }
    }
  }
  return totals;
};

export const parisDate = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: PARIS_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

export const isIsoDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};

export const shiftIsoDate = (iso: string, days: number) => {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

export const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

export const eachDate = (from: string, to: string) => {
  const span = daysBetween(from, to);
  return Array.from({ length: span + 1 }, (_, index) => shiftIsoDate(from, index));
};

export const resolveRange = (
  search: { date?: string | null; from?: string | null; to?: string | null },
  today: string,
): { from: string; to: string } | null => {
  if (search.date) {
    if (!isIsoDate(search.date)) return null;
    return { from: search.date, to: search.date };
  }
  const to = search.to ?? today;
  const from = search.from ?? shiftIsoDate(to, -(DEFAULT_RANGE_DAYS - 1));
  if (!isIsoDate(from) || !isIsoDate(to) || from > to) return null;
  if (daysBetween(from, to) > MAX_RANGE_DAYS - 1) return null;
  return { from, to };
};

export const sourceFromCookie = (value: string | undefined): StoredSource => (isPlatformSource(value) ? value : "direct");

export const isPrefetchRequest = (headers: { get(name: string): string | null }) => {
  const purpose = [headers.get("purpose"), headers.get("sec-purpose"), headers.get("x-purpose"), headers.get("x-moz")]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return purpose.includes("prefetch") || purpose.includes("preview") || headers.get("next-router-prefetch") === "1";
};

export const shouldCountVisit = (input: { method: string; prefetch: boolean; seen: string | undefined; source: string }) =>
  input.method === "GET" && !input.prefetch && input.seen !== input.source;
