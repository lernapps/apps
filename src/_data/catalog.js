// Reads and checks the app entries in entries/*.yaml against schemas/entry.js. A broken entry fails the
// build, so nothing unchecked gets published (platform design D5 ch-listing: "automatic check and
// publication"). The format is explained in src/llms.njk, served to people and agents as /apps/llms.txt.
//
// lernapps.net serves a copy of every listed app at https://lernapps.net/apps/start/<id>/ (publish.yml). The catalog
// links an app's copy (button, link, topics, QR code) only when start/copies.txt lists it at its entry's commit, so
// it never links a copy that is not live; otherwise it links the entry's url. LERNAPPS_COPIES names another list (a
// URL or a file, for the tests); without network the catalog links the entries' urls.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import QRCode from "qrcode";
import { Entry } from "../../schemas/entry.js";
import { loadMap } from "../../lib/map.js";
import { loadSeries, checkSeries, compareApps } from "../../lib/series.js";
import { reserved } from "../../schemas/reserved.js";
import languages from "./languages.js";
import site from "./site.js";

const DIR = "entries";
const START = `${site.origin}/apps/start`;
const COPIES = process.env.LERNAPPS_COPIES ?? `${START}/copies.txt`;

/** id → commit of the copies lernapps.net serves; empty when the list cannot be read. */
async function liveCopies() {
  let text = "";
  try {
    if (/^https?:/.test(COPIES)) {
      const response = await fetch(COPIES, { signal: AbortSignal.timeout(10_000) });
      if (response.ok) text = await response.text();
    } else {
      text = readFileSync(COPIES, "utf8");
    }
  } catch {
    // no list: the entries' urls
  }
  return new Map(text.split("\n").map((line) => line.trim().split(/\s+/)).filter((pair) => pair.length === 2));
}
function check(id, raw) {
  const errors = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) errors.push("file name must be kebab-case: <id>.yaml");
  const taken = reserved(id);
  if (taken) errors.push(`${taken}: choose another id`);
  const result = Entry.safeParse(raw);
  if (!result.success) {
    for (const issue of result.error.issues) errors.push(`${issue.path.join(".") || "(entry)"}: ${issue.message}`);
  }
  if (errors.length) throw new Error(`entries/${id}.yaml:\n  - ${errors.join("\n  - ")}`);
  return result.data;
}

/**
 * The pages of an explainer of format 2: lernapps-pages.json at the root of its bundle (docs/learning-map-contract.md,
 * section 3), read from the served copy or the creator's address. undefined when the app has none (format 1, another
 * archetype) or it cannot be read; LERNAPPS_PAGES names a directory with <id>.json instead (the tests), "off" reads none.
 */
async function explainerPages(id, base) {
  const from = process.env.LERNAPPS_PAGES;
  if (from === "off") return undefined;
  try {
    let data;
    if (from) {
      const file = join(from, `${id}.json`);
      if (!existsSync(file)) return undefined;
      data = JSON.parse(readFileSync(file, "utf8"));
    } else {
      const response = await fetch(new URL("lernapps-pages.json", base), { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) return undefined;
      data = await response.json();
    }
    if (data?.format !== 1 || !Array.isArray(data.pages)) return undefined;
    return data;
  } catch {
    return undefined;
  }
}

let cached;
/** The catalog, built once per build: src/_data/map.js reads it too. */
export default function () {
  return (cached ??= build());
}

async function build() {
  const apps = [];
  const live = await liveCopies();
  // The subject of an entry is a subject of the learning map, by its id; the catalog shows its name from the map.
  const subjectNames = new Map(loadMap().map((s) => [s.id, s.name]));
  // The series of the entries (series/<id>.yaml); an entry names its series by id.
  const allSeries = loadSeries(process.env.LERNAPPS_SERIES ?? "series"); // LERNAPPS_SERIES: another folder (the tests)
  for (const file of readdirSync(DIR).filter((f) => f.endsWith(".yaml")).sort()) {
    const id = file.replace(/\.yaml$/, "");
    const entry = check(id, load(readFileSync(join(DIR, file), "utf8")));
    if (!subjectNames.has(entry.subject)) {
      throw new Error(`entries/${id}.yaml:\n  - subject: the learning map has no subject ${entry.subject} (map/${entry.subject}.yaml)`);
    }
    const copy = live.get(id) === entry.commit ? `${START}/${id}/` : undefined;
    const url = copy ?? entry.url;
    const base = url.endsWith("/") ? url : url + "/";
    // A format-2 explainer says its strand (or, as a unit app, its subject) and pages itself; they replace the
    // hand-written topics (KD-13).
    const own = await explainerPages(id, base);
    const pages = own?.pages.map((p) => ({ ...p, url: new URL(p.path, base).href }));
    // "Loslegen" leads to the first page of the app, a recap page included, when the app's recap pages carry the
    // banner with the button to the next lesson page (`recapSkip` in its page list, app-templates 0.36); else to the
    // first page that is not a recap page, as before, so no one lands on a recap page without a way past it.
    const firstLesson = pages?.find((p) => p.recap === undefined) ?? pages?.[0];
    const firstPage = own?.recapSkip === true ? pages?.[0] : firstLesson;
    const resolveStart = (start) =>
      typeof start === "string"
        ? new URL(start, base).href
        : {
            de: new URL(start.de, base).href,
            ...(start.en !== undefined ? { en: new URL(start.en, base).href } : {}),
          };
    const startUrl = entry.start !== undefined ? resolveStart(entry.start) : (firstPage?.url ?? url);
    const strand = own ? (own.strand === undefined || own.strand === "none" ? undefined : own.strand) : entry.strand;
    if (own?.subject && own.subject !== entry.subject) {
      throw new Error(`entries/${id}.yaml:\n  - subject: the entry says ${entry.subject}, the app's src/app.yaml says ${own.subject}`);
    }
    apps.push({
      ...entry,
      // The entry names the series by its id; the app carries it resolved (null without one, as the entry has none).
      seriesId: entry.series,
      series: entry.series ? allSeries.get(entry.series) : undefined,
      subject: subjectNames.get(entry.subject),
      subjectId: entry.subject,
      url,
      startUrl,
      home: entry.url,
      copy: copy !== undefined,
      id,
      keywords: entry.keywords ?? [],
      strand,
      explainer: Boolean(own),
      pages,
      topics: pages
        ? pages.map((p) => ({ title: p.title, path: p.path, url: p.url }))
        : (entry.topics ?? []).map((t) => ({ ...t, url: new URL(t.path, base).href })),
      qr: await QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0f172a", light: "#ffffff" } }),
    });
  }

  // Order and filter keys are German; the pages show the text of their language (filter "tx" in eleventy.config.js).
  const de = (text) => (typeof text === "string" ? text : text.de);
  // The apps of a series stand together where the series' title belongs (lib/series.js).
  const seriesErrors = checkSeries(
    allSeries,
    apps.map((a) => ({ id: a.id, subjectId: a.subjectId, series: a.seriesId })),
    [...subjectNames.keys()],
  );
  if (seriesErrors.length) throw new Error(`entries:\n  - ${seriesErrors.join("\n  - ")}`);
  apps.sort((a, b) => de(a.subject).localeCompare(de(b.subject), "de") || compareApps(a, b));
  const subjects = [...new Set(apps.map((a) => a.subject))]
    .filter((s, i, all) => all.findIndex((o) => de(o) === de(s)) === i)
    .sort((a, b) => de(a).localeCompare(de(b), "de"));
  // Every grade of the schema (1 to 13), also those without an app: a search for them shows that something is
  // missing, and how to build it (find.empty).
  const grades = Array.from({ length: 13 }, (_, i) => i + 1);
  // One page per app and language, for the pagination of src/app.njk.
  const pages = apps.flatMap((app) => languages.map((l) => ({ app, l })));
  return { apps, subjects, grades, pages, series: allSeries };
}
