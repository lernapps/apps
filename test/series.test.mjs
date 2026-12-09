// Series of apps (lib/series.js): the files and their checks, the order derived from the learning map, and the order
// of the catalog. The subject is test/fixtures/map/ok: a1 (5-6) ← a2 (7-8) ← a3 (9-10), b1 (5-6) requires a2, b2 alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadMap } from "../lib/map.js";
import { loadSeries, checkSeries, arrange, compareApps } from "../lib/series.js";

const [subject] = loadMap(fileURLToPath(new URL("fixtures/map/ok", import.meta.url)));
const member = (id, competencies, title = id) => ({ id, title, competencies });

function seriesDir(files) {
  const dir = mkdtempSync(join(tmpdir(), "lernapps-series-"));
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
}
const ok = "title: S\nsubject: fach\nsummary: Eine Serie.\n";

test("a series file is read by its id; title and summary may be a text per language", () => {
  const dir = seriesDir({ "s.yaml": "title: { de: Serie, en: Series }\nsubject: fach\nsummary: Kurz.\nconcept: |\n  Ein *Konzept*.\n" });
  try {
    const all = loadSeries(dir);
    assert.deepEqual([...all.keys()], ["s"]);
    assert.equal(all.get("s").id, "s");
    assert.equal(all.get("s").title.en, "Series");
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test("a broken series file fails the load and names the file and the field", () => {
  const dir = seriesDir({ "s.yaml": "title: S\nsubject: fach\n", "Bad_Id.yaml": ok, "t.yaml": `${ok}parts: 3\n` });
  try {
    assert.throws(() => loadSeries(dir), (error) => {
      assert.match(error.message, /s\.yaml: summary/);
      assert.match(error.message, /Bad_Id\.yaml: the file name is the series' id/);
      assert.match(error.message, /t\.yaml: .*parts/);
      return true;
    });
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test("no series folder is no series", () => {
  assert.equal(loadSeries(join(tmpdir(), "lernapps-no-such-series-folder")).size, 0);
});

test("an unknown series, a series of another subject, an unused series and a wrong order fail the check", () => {
  const dir = seriesDir({ "s.yaml": `${ok}order: [a, c]\n`, "leer.yaml": ok, "weg.yaml": "title: W\nsubject: gibtsnicht\nsummary: x\n" });
  try {
    const all = loadSeries(dir);
    const apps = [
      { id: "a", subjectId: "fach", series: "s" },
      { id: "b", subjectId: "fach", series: "s" },
      { id: "x", subjectId: "anderes", series: "s" },
      { id: "y", subjectId: "fach", series: "unbekannt" },
      { id: "z", subjectId: "fach" },
    ];
    const errors = checkSeries(all, apps, ["fach", "anderes"]).join("\n");
    assert.match(errors, /entries\/y\.yaml: series: there is no series unbekannt/);
    assert.match(errors, /entries\/x\.yaml: series: s is a series of fach, the app is of anderes/);
    assert.match(errors, /series\/leer\.yaml: no entry names this series/);
    assert.match(errors, /series\/weg\.yaml: subject: the learning map has no subject gibtsnicht/);
    assert.match(errors, /series\/s\.yaml: order: c is no app of this series/);
    assert.match(errors, /series\/s\.yaml: order: b is missing/);
    assert.deepEqual(checkSeries(new Map([["s", all.get("s")]]), [{ id: "a", subjectId: "fach", series: "s" }], ["fach"]).filter((e) => !/order/.test(e)), []);
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test("the order follows the competencies that build on each other, not the order of the apps given", () => {
  const result = arrange(subject, [member("drei", ["a3"]), member("eins", ["a1"]), member("zwei", ["a2"])]);
  assert.deepEqual(result.order, ["eins", "zwei", "drei"]);
  assert.deepEqual([...result.index], [["eins", 1], ["zwei", 2], ["drei", 3]]);
  assert.equal(result.cycle, undefined);
  assert.deepEqual(result.next.get("eins"), [{ app: "zwei", links: 1, band: 1 }]);
  assert.deepEqual(result.next.get("drei"), []);
  assert.deepEqual(result.before.get("zwei"), [{ app: "eins", links: 1, band: 0 }]);
});

test("only the apps of the series count: an app outside it changes nothing", () => {
  const inside = arrange(subject, [member("eins", ["a1"]), member("drei", ["a3"])]);
  // without "zwei" in the series, drei does not build on eins: no edge, so the grade band decides
  assert.deepEqual(inside.next.get("eins"), []);
  assert.deepEqual(inside.order, ["eins", "drei"]);
});

test("all successors are listed by earliest grade band, then links: the first is the one to preselect", () => {
  const result = arrange(subject, [member("basis", ["a2"]), member("spaet", ["a3"]), member("frueh", ["b1"])]);
  assert.deepEqual(result.next.get("basis").map((n) => n.app), ["frueh", "spaet"]);
});

test("the order is a topological one; of the apps that may come next the earliest grade band, then the title wins", () => {
  const result = arrange(subject, [member("z", ["b2"], "Zebra"), member("b", ["a1"], "Beta"), member("a", ["a1"], "Alpha"), member("c", ["a2"], "Cäsar")]);
  // a and b practise the same, with no edge between them; b2 is band 7-8 like a2, whose mean step is lower (a1 comes first)
  assert.deepEqual(result.order.slice(0, 2), ["a", "b"]);
  assert.equal(result.order.length, 4);
  assert.ok(result.order.indexOf("c") > result.order.indexOf("a"));
  // the same data in another order gives the same numbers
  const again = arrange(subject, [member("c", ["a2"], "Cäsar"), member("a", ["a1"], "Alpha"), member("z", ["b2"], "Zebra"), member("b", ["a1"], "Beta")]);
  assert.deepEqual(again.order, result.order);
});

test("an app with no competency on the map has no edges and comes last, by title", () => {
  const result = arrange(subject, [member("ohne2", [], "Zweite"), member("eins", ["a1"]), member("ohne1", [], "Erste")]);
  assert.deepEqual(result.order, ["eins", "ohne1", "ohne2"]);
  assert.deepEqual(result.next.get("ohne1"), []);
});

test("with order in the series file, that list is the order and the successor the next in it", () => {
  const result = arrange(subject, [member("x", []), member("y", []), member("z", [])], ["z", "x", "y"]);
  assert.deepEqual(result.order, ["z", "x", "y"]);
  assert.equal(result.index.get("x"), 2);
  assert.deepEqual(result.next.get("z").map((n) => n.app), ["x"]);
  assert.deepEqual(result.next.get("y"), []);
  assert.deepEqual(result.before.get("x").map((n) => n.app), ["z"]);
});

const app = (title, series) => ({ title, series });

test("the apps of a series stand together, by title, where the series' title belongs", () => {
  const apps = [
    app("Zeiten", { title: "Millbrook" }),
    app("Hello", { title: "Millbrook" }),
    app("Buch"),
    app("Zebra"),
    app("Alltag", { title: "Millbrook" }),
  ];
  assert.deepEqual([...apps].sort(compareApps).map((a) => a.title), ["Buch", "Alltag", "Hello", "Zeiten", "Zebra"]);
});

test("the title of a series is read by its German text", () => {
  const apps = [app("X", { title: { de: "Millbrook", en: "Millbrook School" } }), app("Y", { title: "Aaa" })];
  assert.deepEqual([...apps].sort(compareApps).map((a) => a.title), ["Y", "X"]);
});
