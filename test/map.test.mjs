// The learning map's loader and what it computes (lib/map.js), on the subjects in test/fixtures/map/: the checks
// across files (an unknown id, a cycle of requires, a double placement), the rows of a subject's grid with and without
// a curriculum (KD-06), the coverage by apps and the strand rule of an app.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { loadMap, checkApp, checkPages, recapsOf, coverage, rows, placedCount, ancestors, descendants, byStep, stepRows, place, neighbours, curricula, groupApps } from "../lib/map.js";

const fixture = (name) => fileURLToPath(new URL(`fixtures/map/${name}`, import.meta.url));
const [subject] = loadMap(fixture("ok"));
const curriculum = subject.curricula[0];

/** A row as { key: { strand: [ids with "again"] } }, to compare at a glance. */
const shape = (list) =>
  Object.fromEntries(
    list.map((row) => [
      row.key,
      Object.fromEntries(row.cells.map((cell) => [cell.strand, cell.competencies.map((c) => c.id + (c.again.length ? `+${c.again}` : ""))])),
    ]),
  );

test("a valid subject loads with its strands, competencies, requires in reverse and curricula", () => {
  assert.equal(subject.id, "fach");
  assert.deepEqual(subject.strands.map((s) => s.id), ["alpha", "beta"]);
  assert.equal(subject.competencies.get("b1").strand, "beta");
  assert.deepEqual(subject.requiredBy.get("a2"), ["a3", "b1"]);
  assert.equal(curriculum.id, "he-gymnasium");
  assert.equal(placedCount(subject, curriculum), 4);
});

test("a requires that names no competency fails the load", () => {
  assert.throws(() => loadMap(fixture("broken-id")), /a2 requires gibt-es-nicht, which is no competency of fach/);
});

test("a cycle of requires fails the load and names the circle", () => {
  assert.throws(() => loadMap(fixture("cycle")), /requires goes round in a circle: a1 → a3 → a2 → a1/);
});

test("a competency placed twice by one curriculum, or an unknown one, fails the load", () => {
  assert.throws(() => loadMap(fixture("double-placement")), (error) => {
    assert.match(error.message, /a1 placed twice/);
    assert.match(error.message, /unbekannt is no competency of fach/);
    return true;
  });
});

test("without a curriculum, one row per grade band", () => {
  assert.deepEqual(shape(rows(subject)), {
    "5-6": { alpha: ["a1"], beta: ["b1"] },
    "7-8": { alpha: ["a2"], beta: ["b2"] },
    "9-10": { alpha: ["a3"], beta: [] },
  });
  assert.ok(rows(subject).every((row) => !row.band));
});

test("with a curriculum: a competency in its first grade, the others as again; unplaced ones in their band row", () => {
  const list = rows(subject, curriculum);
  assert.deepEqual(list.map((r) => r.label), ["5", "5/6", "6", "7", "7/8", "8", "9", "9/10", "10"]);
  assert.deepEqual(list.filter((r) => r.band).map((r) => r.key), ["5-6", "7-8", "9-10"]);
  assert.deepEqual(shape(list), {
    5: { alpha: ["a1"], beta: [] },
    "5-6": { alpha: [], beta: [] },
    6: { alpha: [], beta: ["b1+9"] },
    7: { alpha: ["a2+8"], beta: [] },
    // b2 is placed in grade 11, outside the rows: it stays in its band
    "7-8": { alpha: [], beta: ["b2"] },
    8: { alpha: [], beta: [] },
    9: { alpha: [], beta: [] },
    // a3 is not placed: the striped row of its band, "noch ohne Klasse"
    "9-10": { alpha: ["a3"], beta: [] },
    10: { alpha: [], beta: [] },
  });
});

test("coverage: the competencies of an app in the subject, with the pages that practise them", () => {
  const apps = [
    { id: "explainer", subjectId: "fach", strand: "fach/alpha", pages: [{ title: "Eins", competencies: ["a1"] }, { title: "Zwei", competencies: ["a1", "a2"] }] },
    { id: "quiz", subjectId: "fach", strand: "fach/beta", competencies: ["b2"] },
    { id: "elsewhere", subjectId: "anderes", strand: "anderes/alpha", competencies: ["a3"] },
    { id: "none", subjectId: "fach" },
  ];
  const by = coverage(subject, apps);
  assert.deepEqual(by.get("a1").map((p) => [p.app.id, p.pages.map((pg) => pg.title)]), [["explainer", ["Eins", "Zwei"]]]);
  assert.deepEqual(by.get("a2").map((p) => p.app.id), ["explainer"]);
  assert.deepEqual(by.get("b2").map((p) => [p.app.id, p.pages]), [["quiz", []]]);
  assert.deepEqual(by.get("a3"), []);
  assert.deepEqual(by.get("b1"), []);
});

test("an app: an unknown strand or competency is an error, a competency of another strand a hint", () => {
  const subjects = [subject];
  assert.deepEqual(checkApp(subjects, { strand: "fach/alpha", competencies: ["a1"] }), { errors: [], hints: [] });
  assert.match(checkApp(subjects, { strand: "fach/gamma" }).errors[0], /fach has no strand gamma/);
  assert.match(checkApp(subjects, { strand: "nix/alpha" }).errors[0], /no subject nix/);
  assert.match(checkApp(subjects, { strand: "fach/alpha", competencies: ["zz"] }).errors[0], /competency zz: no competency of fach/);
  assert.match(checkApp(subjects, { strand: "fach/alpha", competencies: ["b1"] }).hints[0], /an app stays in one strand/);
  assert.match(checkApp(subjects, { competencies: ["a1"] }).errors[0], /competencies need a subject/);
  assert.match(checkApp(subjects, { subject: "fach", strand: "andere/alpha" }).errors[0], /not a strand of the app's subject fach/);
});

const [woven] = loadMap(fixture("woven"));

test("a subject without explainerFocus keeps an app in one strand; with competency, a unit app may cross strands", () => {
  assert.equal(subject.explainerFocus, "strand");
  assert.equal(woven.explainerFocus, "competency");
  assert.match(checkApp([subject], { subject: "fach", competencies: ["a1", "b2"] }).errors[0], /keeps an app in one strand/);
  assert.deepEqual(checkApp([woven], { subject: "sprache", competencies: ["w1", "g1", "t1"] }), { errors: [], hints: [] });
  // a strand app in a woven subject still stays in its strand
  assert.match(checkApp([woven], { subject: "sprache", strand: "sprache/wortschatz", competencies: ["g1"] }).hints[0], /an app stays in one strand/);
});

const kinds = (findings) => findings.map((f) => `${f.kind}:${f.prerequisite ?? f.page}`);

test("pages: the prerequisites in order, a gap in the middle of the chain, the entry of the chain", () => {
  // w1 → g1 → g2 → t1: practised in order, nothing to report
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["w1"] }, { competencies: ["g1"] }, { competencies: ["g2"] }, { competencies: ["t1"] }])), []);
  // g2 missing between g1 and t1: a gap; w1 missing before g1: the entry
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["g1"] }, { competencies: ["t1"] }])), ["entry:w1", "gap:g2"]);
  // practised, but after the page that needs it
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["w1"] }, { competencies: ["g2"] }, { competencies: ["g1"] }])), ["order:g1"]);
  // ahead of it on purpose (feat/map-json-place, KD-03): no finding when the app practises it on another page, a
  // finding when it does not; only the order is waived
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["w1"] }, { competencies: ["g2"], ahead: ["g1"] }, { competencies: ["g1"] }])), []);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["w1"] }, { competencies: ["g2"], ahead: ["g1"] }])), ["ahead:g1"]);
  // a recap page before, or a link in the page's text, fills the entry; a recap after it is out of order
  assert.deepEqual(kinds(checkPages(woven, [{ recap: "sprache/w2" }, { competencies: ["t2"] }])), []);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["t2"], linked: new Set(["w2"]) }])), []);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["t2"] }, { recap: "sprache/w2" }])), ["order:w2"]);
});

test("a recap page may repeat several competencies: recap is one or a list, and each counts", () => {
  assert.deepEqual(recapsOf({ recap: "sprache/w2" }), ["sprache/w2"]);
  assert.deepEqual(recapsOf({ recap: ["sprache/w1", "sprache/w2"] }), ["sprache/w1", "sprache/w2"]);
  assert.deepEqual(recapsOf({ competencies: ["w1"] }), []);
  // one collective recap before the page fills both entries; after it, both are out of order
  assert.deepEqual(kinds(checkPages(woven, [{ recap: ["sprache/w1", "sprache/w2"] }, { competencies: ["g1"] }, { competencies: ["t2"] }])), []);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["t2"] }, { recap: ["sprache/g1", "sprache/w2"] }])).sort(), ["order:w2"]);
  // checkApp checks each recapped competency
  assert.deepEqual(checkApp([woven], { subject: "sprache", competencies: ["t2"], recaps: ["sprache/w1", "sprache/w2"] }), { errors: [], hints: [] });
  const { errors } = checkApp([woven], { subject: "sprache", competencies: ["w1"], recaps: ["sprache/w1", "sprache/zz"] });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /recap sprache\/w1: the app practises it/);
  assert.match(errors[1], /recap sprache\/zz: no competency/);
});

test("pages: one strand per page where strands are woven; a list without pages has no order", () => {
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["w1", "g1"] }])), ["strands:0"]);
  assert.deepEqual(kinds(checkPages(subject, [{ competencies: ["a1", "b2"] }])), []);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["t1", "g2", "g1", "w1"] }], { ordered: false })), ["strands:0"]);
  assert.deepEqual(kinds(checkPages(woven, [{ competencies: ["g1", "t1"] }], { ordered: false })).filter((k) => !k.startsWith("strands")), ["entry:w1", "gap:g2"]);
});

test("the place of a competency: its grade band, and in it one step below its deepest prerequisite of the same band", () => {
  const [steps] = loadMap(fixture("steps"));
  assert.deepEqual(Object.fromEntries(steps.places), {
    s1: { band: "5-6", step: 1 }, s2: { band: "5-6", step: 2 }, s3: { band: "7-8", step: 1 }, s4: { band: "9-10", step: 1 },
    t1: { band: "5-6", step: 1 }, t2: { band: "7-8", step: 1 }, t3: { band: "9-10", step: 1 },
  });
  // the rows through all bands: 5-6 has two steps, so 7-8 starts in row 3 and 9-10 in row 4
  assert.deepEqual(Object.fromEntries(steps.steps), { s1: 1, s2: 2, s3: 3, s4: 4, t1: 1, t2: 3, t3: 4 });
  // a prerequisite of a later band (which the method forbids: b1 in 5-6 requires a2 in 7-8) does not move it
  assert.deepEqual(Object.fromEntries(subject.steps), { a1: 1, a2: 2, a3: 3, b1: 1, b2: 2 });
});

test("ancestors and descendants over several steps, grouped by step", () => {
  const [steps] = loadMap(fixture("steps"));
  assert.deepEqual([...ancestors(steps, "s4")].sort(), ["s1", "s2", "s3", "t1"]);
  assert.deepEqual([...descendants(steps, "s1")].sort(), ["s2", "s3", "s4", "t2"]);
  assert.deepEqual([...ancestors(steps, "t3")], []);
  assert.deepEqual(byStep(steps, ["s3", "t1", "s1", "s2"]), [
    { step: 1, band: "5-6", bandStep: 1, ids: ["t1", "s1"] },
    { step: 2, band: "5-6", bandStep: 2, ids: ["s2"] },
    { step: 3, band: "7-8", bandStep: 1, ids: ["s3"] },
  ]);
});

test("the rows by steps: per grade band one row per step, each strand's competencies in the strand's order", () => {
  const [steps] = loadMap(fixture("steps"));
  assert.deepEqual(
    stepRows(steps).map((r) => [r.step, r.band, r.bandStep, r.first, ...r.cells.map((c) => c.competencies.join(" "))]),
    [
      [1, "5-6", 1, true, "s1", "t1"],
      [2, "5-6", 2, false, "s2", ""],
      [3, "7-8", 1, true, "s3", "t2"],
      [4, "9-10", 1, true, "s4", "t3"],
    ],
  );
});

test("the status of a map: draft by default in the files, checked with its review, reviewed needs two", () => {
  assert.equal(subject.status, "draft");
  assert.deepEqual(subject.reviews, []);
  const [checked] = loadMap(fixture("status-checked"));
  assert.equal(checked.status, "checked");
  assert.deepEqual(checked.reviews, [{ date: "2026-11-01", role: "Lehrkraft Fach, Gymnasium, Hessen" }]);
  assert.throws(() => loadMap(fixture("status-missing-review")), /status reviewed needs at least 2 reviews/);
});

test("the place of an app: per strand and grade band, what it practises and what the strand has there", () => {
  const p = place(subject, ["a1", "a2", "b1", "gibt-es-nicht"]);
  assert.equal(p.practised, 3);
  assert.equal(p.total, 5);
  assert.deepEqual(p.strands.map((s) => [s.id, s.practised, s.total]), [["alpha", 2, 3], ["beta", 1, 2]]);
  const bands = (strand) => p.strands.find((s) => s.id === strand).bands.map((b) => `${b.band}:${b.practised}/${b.total}`);
  assert.deepEqual(bands("alpha"), ["5-6:1/1", "7-8:1/1", "9-10:0/1"]);
  assert.deepEqual(bands("beta"), ["5-6:1/1", "7-8:0/1", "9-10:0/0"]);
});

test("the place is none without a competency of the subject", () => {
  assert.equal(place(subject, []), undefined);
  assert.equal(place(subject, ["gibt-es-nicht"]), undefined);
});

test("the neighbours of an app: the apps it builds on and the apps that build on it, by the net direction", () => {
  const apps = new Map([
    ["one", ["a1"]],
    ["two", ["a2", "b2"]],
    ["three", ["a3", "b1"]],
    ["none", []],
  ]);
  // two builds on one (a2 requires a1); three builds on two (a3 and b1 require a2).
  const two = neighbours(subject, apps, "two");
  assert.deepEqual(two.before, [{ app: "one", links: 1, band: 0 }]);
  assert.deepEqual(two.after, [{ app: "three", links: 2, band: 0 }]);
  assert.deepEqual(neighbours(subject, apps, "one").after, [{ app: "two", links: 1, band: 1 }]);
  assert.deepEqual(neighbours(subject, apps, "three").before, [{ app: "two", links: 2, band: 1 }]);
  assert.deepEqual(neighbours(subject, apps, "none"), { before: [], after: [] });
  assert.deepEqual(neighbours(subject, apps, "unknown"), { before: [], after: [] });
});

test("apps that point at each other with equal counts list neither", () => {
  // x practises a1 and a3, y practises a2: a2 requires a1 (y builds on x), a3 requires a2 (x builds on y), once each.
  const apps = new Map([["x", ["a1", "a3"]], ["y", ["a2"]]]);
  assert.deepEqual(neighbours(subject, apps, "x"), { before: [], after: [] });
  assert.deepEqual(neighbours(subject, apps, "y"), { before: [], after: [] });
});

test("the apps after are sorted by earliest grade band, then by links; the apps before by links", () => {
  const late = new Map([["base", ["a1", "a2"]], ["early", ["b1"]], ["later", ["a3"]], ["strong", ["a3", "b1"]]]);
  // "before" by links: base is built on by nobody here, but a1 is built on by a2.
  const { after } = neighbours(subject, late, "base");
  // early: b1 (5-6) builds on a2; strong: band 5-6 via b1, 2 links; later: a3 (9-10), 1 link.
  assert.deepEqual(after.map((n) => [n.app, n.links, n.band]), [["strong", 2, 0], ["early", 1, 0], ["later", 1, 2]]);
});

test("the curricula of an app: grades and units of the placed competencies, per captured curriculum", () => {
  assert.deepEqual(curricula(subject, ["a2", "b1", "gibt-es-nicht", "a3"]), [
    { curriculum: "he-gymnasium", land: "HE", schoolType: "Gymnasium", grades: [6, 7, 8, 9], units: ["7.1"], placed: 2 },
  ]);
  assert.deepEqual(curricula(subject, ["a3"]), []);
  assert.deepEqual(curricula(subject, []), []);
});

test("bandLabels and English-only competency name/iCan are accepted and validated", async () => {
  const { Subject } = await import("../schemas/map.js");
  const valid = Subject.safeParse({
    name: { de: "Deutsch als Fremdsprache", en: "German as a Foreign Language" },
    source: { title: "ZfA Rahmenplan DaF (2009)" },
    status: "draft",
    explainerFocus: "competency",
    bandLabels: { "5-6": { en: "A1" }, "7-8": { en: "A2" }, "9-10": { en: "B1" } },
    strands: [
      {
        id: "grammatik",
        name: { de: "Grammatik", en: "Grammar" },
        competencies: [
          {
            id: "sein-haben",
            name: { en: "Verbs sein and haben" },
            iCan: { en: "I can conjugate sein and haben in the present tense." },
            gradeBand: "5-6",
          },
        ],
      },
    ],
  });
  assert.equal(valid.success, true);
  assert.deepEqual(valid.data.bandLabels, { "5-6": { en: "A1" }, "7-8": { en: "A2" }, "9-10": { en: "B1" } });

  const badICan = Subject.safeParse({
    ...valid.data,
    strands: [
      {
        id: "grammatik",
        name: { de: "Grammatik", en: "Grammar" },
        competencies: [
          {
            id: "sein-haben",
            name: { en: "Verbs sein and haben" },
            iCan: { en: "Conjugate sein and haben." },
            gradeBand: "5-6",
          },
        ],
      },
    ],
  });
  assert.equal(badICan.success, false);
});

test("the apps of a subject in groups: unit apps first, then strands in the order of the map, then apps without a place", () => {
  const apps = [
    { id: "late", strand: "alpha", competencies: ["a2"] },
    { id: "early", strand: "alpha", competencies: ["a1"] },
    { id: "unit", competencies: ["a1", "b1"] },
    { id: "other", strand: "beta", competencies: ["b1"] },
    { id: "bare", competencies: [] },
    { id: "stray", competencies: ["gibt-es-nicht"] },
  ];
  const groups = groupApps(subject, apps);
  assert.deepEqual(groups.units, ["unit"]);
  // by the earliest grade band, not by the order of the catalog
  assert.deepEqual(groups.strands, [{ id: "alpha", apps: ["early", "late"] }, { id: "beta", apps: ["other"] }]);
  assert.deepEqual(groups.none, ["bare", "stray"]);
});

test("a strand without an app has no group, a subject without apps no group at all", () => {
  assert.deepEqual(groupApps(subject, [{ id: "x", strand: "beta", competencies: ["b1"] }]).strands.map((g) => g.id), ["beta"]);
  assert.deepEqual(groupApps(subject, []), { units: [], strands: [], none: [] });
});

test("within a group the apps follow the map: earliest band, then the mean step of their competencies, then the title", () => {
  const apps = [
    { id: "y", title: "Alpha", strand: "alpha", competencies: ["a1", "a2"] }, // band 5-6, mean step above a1's
    { id: "x", title: "Zeta", strand: "alpha", competencies: ["a1"] },
    { id: "w", title: "Beta", strand: "alpha", competencies: ["a1"] }, // same as x: by title
  ];
  assert.ok(subject.steps.get("a2") > subject.steps.get("a1"));
  assert.deepEqual(groupApps(subject, apps).strands[0].apps, ["w", "x", "y"]);
  // without a competency of the subject: by title
  const bare = [{ id: "2", title: "Zebra", competencies: [] }, { id: "1", title: "Affe", competencies: [] }];
  assert.deepEqual(groupApps(subject, bare).none, ["1", "2"]);
});
