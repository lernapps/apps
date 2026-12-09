// Series of apps (series/<id>.yaml, schemas/series.js; lernapps/apps#1299): the files, the checks across files, the order
// of a series, derived from the learning map, and the catalog order. Pure functions, so the build (src/_data/catalog.js,
// src/_data/series.js) and the tests share them.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import { Series } from "../schemas/series.js";
import { neighbours, earliestBand } from "./map.js";

const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const de = (text) => (typeof text === "string" ? text : text.de);

/** The series of dir (series/<id>.yaml) by id, each checked against schemas/series.js; throws with every problem. */
export function loadSeries(dir = "series") {
  const errors = [];
  const all = new Map();
  if (existsSync(dir)) {
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml")).sort()) {
      const id = file.replace(/\.yaml$/, "");
      const path = join(dir, file);
      if (!ID.test(id)) errors.push(`${path}: the file name is the series' id: lower-case letters, digits and hyphens`);
      const result = Series.safeParse(load(readFileSync(path, "utf8")));
      if (!result.success) {
        for (const issue of result.error.issues) errors.push(`${path}: ${issue.path.join(".") || "(file)"}: ${issue.message}`);
      } else {
        all.set(id, { id, ...result.data });
      }
    }
  }
  if (errors.length) throw new Error(`series:\n  - ${errors.join("\n  - ")}`);
  return all;
}

/**
 * Findings across series, entries and the map, as messages. series: Map from loadSeries; apps: [{ id, subjectId,
 * series? (an id) }]; subjectIds: the ids of the subjects of the map. An entry names a series that exists and has its
 * subject; a series has a subject of the map, at least one app, and an `order` that names exactly its apps.
 */
export function checkSeries(series, apps, subjectIds) {
  const errors = [];
  for (const s of series.values()) {
    if (!subjectIds.includes(s.subject)) errors.push(`series/${s.id}.yaml: subject: the learning map has no subject ${s.subject}`);
    const members = apps.filter((a) => a.series === s.id);
    if (!members.length) errors.push(`series/${s.id}.yaml: no entry names this series (entry field series: ${s.id})`);
    if (s.order) {
      const ids = new Set(members.map((a) => a.id));
      const listed = new Set(s.order);
      if (listed.size !== s.order.length) errors.push(`series/${s.id}.yaml: order: an app twice`);
      for (const id of s.order) if (!ids.has(id)) errors.push(`series/${s.id}.yaml: order: ${id} is no app of this series`);
      for (const id of ids) if (!listed.has(id)) errors.push(`series/${s.id}.yaml: order: ${id} is missing`);
    }
  }
  for (const a of apps.filter((x) => x.series)) {
    const s = series.get(a.series);
    if (!s) errors.push(`entries/${a.id}.yaml: series: there is no series ${a.series} (series/${a.series}.yaml)`);
    else if (s.subject !== a.subjectId) {
      errors.push(`entries/${a.id}.yaml: series: ${a.series} is a series of ${s.subject}, the app is of ${a.subjectId}`);
    }
  }
  return errors;
}

/**
 * The order of the apps of one series, derived from the learning map (lernapps/apps#1296, D1, D2; #1299).
 *
 * subject: a subject of lib/map.js; members: [{ id, title (string or { de }), competencies: ids it practises }], only
 * the apps of the series; order: the series' own `order` (a list of ids) or undefined.
 *
 * Without `order`: app A stands before app B when more competencies of B require competencies of A than the other way
 * round, the rule of `neighbours` applied to the apps of the series only. Returns
 *   { order: [ids], index: Map id → 1…n, next: Map id → [{ app, links, band }], before: Map id → [{ app, links, band }],
 *     cycle: undefined | [ids] }.
 * `next` lists all successors by earliest grade band, then links (most first), then id (the first is the one to
 * preselect); `before` the apps it builds on. `order` is a topological order of the edges; of the apps that may come
 * next, the one with the earliest grade band goes first, then the lower mean step, then the title, then the id, so the
 * numbers do not change for unchanged data. Apps with no competency on the map have no edges and come last, by title.
 * A cycle cannot be ordered: cycle names the apps left over, order holds the rest.
 *
 * With `order`: that is the order; the successor is the next in the list and `before` the previous.
 */
export function arrange(subject, members, order) {
  const ids = members.map((m) => m.id);
  if (order) {
    return {
      order: [...order],
      index: new Map(order.map((id, i) => [id, i + 1])),
      next: new Map(order.map((id, i) => [id, i + 1 < order.length ? [{ app: order[i + 1], links: 0, band: 0 }] : []])),
      before: new Map(order.map((id, i) => [id, i > 0 ? [{ app: order[i - 1], links: 0, band: 0 }] : []])),
      cycle: undefined,
    };
  }
  const practised = new Map(members.map((m) => [m.id, m.competencies]));
  const next = new Map();
  const before = new Map();
  for (const id of ids) {
    const n = neighbours(subject, practised, id);
    next.set(id, n.after);
    before.set(id, n.before);
  }
  const info = new Map(
    members.map((m) => {
      const own = m.competencies.filter((c) => subject.competencies.has(c));
      const steps = own.map((c) => subject.steps.get(c));
      return [
        m.id,
        {
          band: own.length ? earliestBand(subject, own) : Infinity,
          step: own.length ? steps.reduce((a, b) => a + b, 0) / steps.length : Infinity,
          title: de(m.title),
        },
      ];
    }),
  );
  const rank = (a, b) => {
    const x = info.get(a);
    const y = info.get(b);
    return x.band - y.band || x.step - y.step || x.title.localeCompare(y.title, "de") || (a < b ? -1 : a > b ? 1 : 0);
  };
  // Kahn: an app may be placed when everything it builds on is placed.
  const waiting = new Map(ids.map((id) => [id, new Set(before.get(id).map((n) => n.app))]));
  const placed = [];
  const left = new Set(ids);
  while (left.size) {
    const ready = [...left].filter((id) => [...waiting.get(id)].every((p) => !left.has(p))).sort(rank);
    if (!ready.length) break;
    placed.push(ready[0]);
    left.delete(ready[0]);
  }
  return {
    order: placed,
    index: new Map(placed.map((id, i) => [id, i + 1])),
    next,
    before,
    cycle: left.size ? [...left].sort() : undefined,
  };
}

/**
 * The order of the catalog within a subject: by the title of the series (or of the app, without a series), then by the
 * app's title. The apps of a series stand together where the series' title belongs alphabetically. series: Map from
 * loadSeries; an app names its series by id (`app.series`) or carries it resolved ({ title }).
 */
export function compareApps(a, b) {
  const group = (app) => de(app.series && typeof app.series === "object" ? app.series.title : app.title);
  return group(a).localeCompare(group(b), "de") || de(a.title).localeCompare(de(b.title), "de");
}
