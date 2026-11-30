import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";

import type { BioAppId, BioStoreId, PlatformSource } from "~/config/bioLinks";
import { blobsContext, type BlobsContext } from "~/server/postingBlobs";
import {
  type DayCounts,
  type StoredSource,
  addClick,
  addVisit,
  cleanDay,
  eachDate,
  emptyDay,
  parisDate,
  totalOf,
} from "~/server/bioCounts";

const STORE = "bio-links";

const dir = () => process.env.BIO_LINKS_DIR || path.join(process.cwd(), ".data", "bio-links");

const backend = (): "blobs" | "files" | "none" => {
  if (blobsContext()) return "blobs";
  if (process.env.NETLIFY === "true" || process.env.AWS_LAMBDA_FUNCTION_NAME) return "none";
  return "files";
};

type ReadResult =
  | { status: "ok" | "missing"; day: DayCounts; etag: string | null }
  | { status: "error" };

type WriteResult = "ok" | "conflict" | "unsupported" | "error";

const readFileDay = async (date: string): Promise<ReadResult> => {
  try {
    const day = cleanDay(JSON.parse(await readFile(path.join(dir(), `${date}.json`), "utf8")));
    if (!day) return { status: "error" };
    return { status: "ok", day, etag: null };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { status: "missing", day: emptyDay(), etag: null };
    return { status: "error" };
  }
};

const writeFileDay = async (date: string, day: DayCounts) => {
  const folder = dir();
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, `${date}.json`);
  const tmp = path.join(folder, `${date}.${process.pid}.tmp`);
  await writeFile(tmp, JSON.stringify(day));
  await rename(tmp, file);
};

const blobPath = (context: BlobsContext, key: string) => `/${context.siteID}/${STORE}/${key}`;

const edgeBase = (context: BlobsContext, strong: boolean) =>
  (strong ? context.uncachedEdgeURL || context.edgeURL : context.edgeURL || context.uncachedEdgeURL) || null;

const signedTarget = async (context: BlobsContext, key: string, method: "GET" | "PUT") => {
  const api = new URL(`/api/v1/blobs${blobPath(context, key)}`, context.apiURL || "https://api.netlify.com");
  const signed = await fetch(api, {
    method,
    headers: { authorization: `Bearer ${context.token}`, accept: "application/json;type=signed-url" },
    signal: AbortSignal.timeout(8000),
  });
  if (signed.status === 404) return null;
  if (!signed.ok) throw new Error("bio-sign");
  const body = (await signed.json()) as { url?: string };
  if (!body.url) throw new Error("bio-sign");
  return body.url;
};

const readBlobDay = async (date: string): Promise<ReadResult> => {
  const context = blobsContext();
  if (!context) return { status: "error" };
  try {
    const base = edgeBase(context, true);
    const response = base
      ? await fetch(new URL(blobPath(context, date), base), {
          headers: { authorization: `Bearer ${context.token}`, "x-nf-blobs-consistency": "strong" },
          signal: AbortSignal.timeout(8000),
        })
      : await (async () => {
          const url = await signedTarget(context, date, "GET");
          if (!url) return null;
          return fetch(url, { signal: AbortSignal.timeout(8000) });
        })();
    if (!response || response.status === 404) return { status: "missing", day: emptyDay(), etag: null };
    if (!response.ok) return { status: "error" };
    const day = cleanDay(await response.json());
    if (!day) return { status: "error" };
    return { status: "ok", day, etag: response.headers.get("etag") };
  } catch {
    return { status: "error" };
  }
};

const readDay = (date: string) => {
  const kind = backend();
  if (kind === "none") return Promise.resolve<ReadResult>({ status: "error" });
  if (kind === "files") return readFileDay(date);
  return readBlobDay(date);
};

const writeBlob = async (date: string, day: DayCounts, etag: string | null, conditional: boolean): Promise<WriteResult> => {
  const context = blobsContext();
  if (!context) return "error";
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (conditional) {
    if (etag) headers["if-match"] = etag;
    else headers["if-none-match"] = "*";
  }
  const body = JSON.stringify(day);
  try {
    const base = edgeBase(context, false);
    const response = base
      ? await fetch(new URL(blobPath(context, date), base), {
          method: "PUT",
          headers: { authorization: `Bearer ${context.token}`, ...headers },
          body,
          signal: AbortSignal.timeout(8000),
        })
      : await (async () => {
          const url = await signedTarget(context, date, "PUT");
          if (!url) return null;
          return fetch(url, { method: "PUT", headers, body, signal: AbortSignal.timeout(8000) });
        })();
    if (!response) return "error";
    if (response.status === 412) return "conflict";
    if (response.status === 400 || response.status === 422) return "unsupported";
    if (!response.ok) return "error";
    return "ok";
  } catch {
    return "error";
  }
};

const mutate = async (date: string, change: (day: DayCounts) => void) => {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const current = await readDay(date);
    if (current.status === "error") throw new Error("bio-read");
    const next = structuredClone(current.day);
    change(next);
    if (backend() !== "blobs") {
      await writeFileDay(date, next);
      return;
    }
    const written = await writeBlob(date, next, current.etag, true);
    if (written === "ok") return;
    if (written === "conflict") continue;
    if (written === "unsupported") {
      if ((await writeBlob(date, next, null, false)) === "ok") return;
    }
    throw new Error("bio-write");
  }
  throw new Error("bio-conflict");
};

let queue: Promise<void> = Promise.resolve();

const enqueue = <T>(job: () => Promise<T>) => {
  const run = queue.then(job, job);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
};

export const recordVisit = (source: PlatformSource, date = parisDate()) => enqueue(() => mutate(date, (day) => addVisit(day, source)));

export const recordClick = (source: StoredSource, app: BioAppId, store: BioStoreId, date = parisDate()) =>
  enqueue(() => mutate(date, (day) => addClick(day, source, app, store)));

export const loadReport = async (from: string, to: string) => {
  const reads = await Promise.all(eachDate(from, to).map(async (date) => ({ date, read: await readDay(date) })));
  const rows = reads.flatMap((item) => (item.read.status === "error" ? [] : [{ date: item.date, day: item.read.day }]));
  if (rows.length !== reads.length) throw new Error("bio-read");
  return {
    from,
    to,
    days: rows.map((row) => ({ date: row.date, visits: row.day.visits, clicks: row.day.clicks })),
    totals: totalOf(rows.map((row) => row.day)),
  };
};
