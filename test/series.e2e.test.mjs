// The series of the catalog on real data (lernapps/apps#1299): built from this repo into a temporary folder with the page
// lists of the explainers from lernapps.net (the order is derived from the competencies their pages name). Skipped when
// lernapps.net cannot be reached.
//   - /series/<id>/ lists the 17 apps of each series in the derived order, in both languages, by grade band; ?from= marks
//     an app; without JavaScript the page is complete;
//   - /next/<id>.json: the successors of an app, none for the end of a series, the neighbours of its subject without one;
//   - the cards and the app page link the series.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { launch, serve } from "./browser.mjs";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const online = await fetch("https://lernapps.net/apps/start/mathe-algebra/lernapps-pages.json", { signal: AbortSignal.timeout(10_000) })
  .then((r) => r.ok)
  .catch(() => false);
const temp = mkdtempSync(join(tmpdir(), "lernapps-series-"));
const out = join(temp, "site");
const read = (path) => readFileSync(join(out, path), "utf8");
const json = (id) => JSON.parse(read(`next/${id}.json`));
const listed = (html) => [...html.matchAll(/data-series-app="([^"]+)"/g)].map((m) => m[1]);

describe("series on real data", { skip: !online && "lernapps.net is not reachable" }, () => {
  before(() => {
    const result = spawnSync("npx", ["eleventy", "--quiet", `--output=${out}`], {
      cwd: repo,
      encoding: "utf8",
      env: { ...process.env, LERNAPPS_COPIES: "/dev/null", LERNAPPS_PAGES: "" },
    });
    assert.equal(result.status, 0, result.stdout + result.stderr);
  });
  after(() => rmSync(temp, { recursive: true, force: true }));

  test("each series has 17 apps, 15 with a successor; Mathekarte starts and ends where the map says", () => {
    for (const id of ["mathekarte", "millbrook"]) {
      const apps = listed(read(`series/${id}/index.html`));
      assert.equal(apps.length, 17, id);
      assert.deepEqual(listed(read(`en/series/${id}/index.html`)), apps, `${id} in English`);
      assert.equal(apps.filter((app) => json(app).next.length > 0).length, 15, id);
      apps.forEach((app, i) => assert.equal(json(app).series.index, i + 1, app));
    }
    const mathe = listed(read("series/mathekarte/index.html"));
    assert.equal(mathe[0], "mathe-grosse-zahlen");
    assert.equal(mathe.at(-1), "mathe-funktionsfamilien");
    assert.deepEqual(mathe.filter((app) => json(app).next.length === 0).includes("mathe-stochastik"), true);
  });

  test("the series Lernlandkarte Informatik has coding and the 12 apps informatik-*, ordered by the map", () => {
    const apps = listed(read("series/lernlandkarte-informatik/index.html"));
    assert.equal(apps.length, 13);
    assert.deepEqual(listed(read("en/series/lernlandkarte-informatik/index.html")), apps);
    assert.deepEqual(apps.filter((app) => !app.startsWith("informatik-")), ["coding"]);
    assert.equal(apps.filter((app) => app.startsWith("informatik-")).length, 12);
    assert.equal("series" in json("typonaut"), false, "typonaut is no member");
    apps.forEach((app, i) => {
      assert.equal(json(app).series.index, i + 1, app);
      assert.equal(json(app).series.of, 13, app);
      assert.ok(json(app).next.every((n) => apps.some((a) => n.url.endsWith(`/${a}/`))), `${app}: only apps of the series come next`);
    });
    assert.equal(apps[0], "informatik-computer");
    // coding and informatik-algorithmen practise the same six building blocks, but more of algorithmen's build on coding's
    // (13) than the other way round (6): coding comes first, with no circle and nothing set by hand
    assert.ok(apps.indexOf("coding") < apps.indexOf("informatik-algorithmen"));
    assert.deepEqual(json("coding").next.map((n) => n.url.split("/").at(-2)), ["informatik-algorithmen"]);
    assert.ok(json("informatik-algorithmen").before.some((n) => n.url.endsWith("/coding/")));
    assert.deepEqual(apps.filter((app) => json(app).next.length === 0), ["informatik-automaten", "informatik-html-css", "informatik-digitale-welt"]);
    assert.match(read("series/lernlandkarte-informatik/index.html"), /Informatik lernt man am besten, indem man <strong>selbst ausprobiert<\/strong>/);
    assert.match(read("series/lernlandkarte-informatik/index.html"), /13 Apps für Informatik von Klasse 5 bis 10/);
  });

  test("the file of an app names its successors, the first to preselect, and what it builds on", () => {
    const algebra = json("mathe-algebra");
    assert.equal(algebra.format, 1);
    assert.equal(algebra.next[0].title, "Zuordnungen und lineare Funktionen");
    assert.match(algebra.next[0].url, /\/mathe-zuordnungen-funktionen\/$/);
    assert.equal(algebra.next[0].grades, "5–8");
    assert.equal(algebra.series.title, "Mathekarte");
    assert.equal(algebra.series.of, 17);
    assert.equal(algebra.series.url, "https://lernapps.net/apps/series/mathekarte/?from=mathe-algebra");
    assert.ok(algebra.before.length > 0);
    assert.deepEqual(json("mathe-stochastik").next, []);
  });

  test("an app without a series gets the neighbours of its subject and no series", () => {
    const file = json("elektrizitaet");
    assert.equal(file.format, 1);
    assert.equal("series" in file, false);
    assert.ok(Array.isArray(file.next) && Array.isArray(file.before));
  });

  test("the cards and the app page link the series", () => {
    assert.match(read("index.html"), /href="\/apps\/series\/mathekarte\/"[^>]*>[^]*?Mathekarte \d+\/17/);
    assert.match(read("en/index.html"), /href="\/apps\/en\/series\/millbrook\/"/);
    assert.match(read("mathe-algebra/index.html"), /href="\/apps\/series\/mathekarte\/"[^>]*>Serie Mathekarte<\/a> · App 10 von 17/);
    assert.match(read("en/mathe-algebra/index.html"), /Series Mathekarte<\/a> · App 10 of 17/);
  });

  describe("in the browser", () => {
    let site;
    let browser;
    before(async () => {
      site = await serve(out);
      browser = await launch();
    });
    after(async () => {
      await browser?.close();
      await site?.close();
    });
    const open = async (path, options = {}) => {
      const context = await browser.newContext({ locale: "de-DE", ...options });
      const page = await context.newPage();
      await page.goto(site.url + path);
      return page;
    };

    test("?from= marks the app the learner comes from; without it nothing is marked", async () => {
      let page = await open("series/mathekarte/?from=mathe-algebra");
      const marked = page.locator(".series-from-here");
      assert.equal(await marked.count(), 1);
      assert.equal(await marked.getAttribute("data-series-app"), "mathe-algebra");
      assert.match(await marked.innerText(), /Von hier kommst du/);
      await page.context().close();
      page = await open("series/mathekarte/?from=gibt-es-nicht");
      assert.equal(await page.locator(".series-from-here").count(), 0);
      await page.context().close();
      page = await open("series/mathekarte/");
      assert.equal(await page.locator(".series-from-here").count(), 0);
      await page.context().close();
    });

    test("without JavaScript the list is complete and every app has a start link; no sideways scroll at 360 px", async () => {
      const page = await open("series/millbrook/?from=hello-millbrook", { javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
      assert.equal(await page.locator("[data-series-app]").count(), 17);
      assert.equal(await page.getByRole("link", { name: /Loslegen/ }).count(), 17);
      assert.equal(await page.locator(".series-from-here").count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      await page.context().close();
    });
  });
});
