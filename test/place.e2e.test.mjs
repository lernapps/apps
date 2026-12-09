// Where an app stands on the learning map (lernapps/apps#1297), in a browser, on the site built from this repo with the
// page lists of test/fixtures/map/pages/ (four apps of Mathematik and elektrizitaet of Physik):
//   - a card of an app with building blocks has the locator (role img, its text alternative names strands and grades;
//     one column per strand, one row per grade band as on the map of the subject)
//     and the line with the count and the link to the strand; a strand app of Physik works the same;
//   - the locator stands beside the title, not beside the summary: the summary is as wide as the card at 360 px;
//   - the app page says "Wo die App steht" with the strand, "Baut auf" and "Danach passt" as links to the apps;
//   - the line "Im Lehrplan" is left out for a subject without a captured curriculum (Physik);
//   - the same in English; no strip any more.
// Offline; needs Chromium (test/browser.mjs).
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { launch, serve } from "./browser.mjs";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temp = mkdtempSync(join(tmpdir(), "lernapps-place-"));
const out = join(temp, "site");
let site;
let browser;

before(async () => {
  const result = spawnSync("npx", ["eleventy", "--quiet", `--output=${out}`], {
    cwd: repo,
    encoding: "utf8",
    env: { ...process.env, LERNAPPS_PAGES: join(repo, "test/fixtures/map/pages"), LERNAPPS_COPIES: "/dev/null" },
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  site = await serve(out);
  browser = await launch();
});
after(async () => {
  await browser?.close();
  await site?.close();
  rmSync(temp, { recursive: true, force: true });
});

const open = async (path, { locale = "de-DE", ...options } = {}) => {
  const context = await browser.newContext({ locale, ...options });
  const page = await context.newPage();
  await page.goto(site.url + path);
  return page;
};
const card = (page, id) => page.locator(`[data-app]:has(a[href$="/${id}/"])`).first();

describe("the card in the catalog", () => {
  test("the locator names strands and grades, the line below names the strand and links it", async () => {
    const page = await open("");
    const algebra = card(page, "mathe-algebra");
    const locator = algebra.getByRole("img");
    const label = await locator.getAttribute("aria-label");
    assert.match(label, /Strukturen und funktionaler Zusammenhang/);
    assert.match(label, /Klasse 5\/6: 1 Baustein/);
    assert.match(label, /Klasse 7\/8: 9 Bausteine/);
    assert.equal(await locator.locator("i.loc-light").count() + (await locator.locator("i.loc-strong").count()), 2);
    const line = algebra.locator("p", { hasText: "10 von 31 Bausteinen im Strang" });
    assert.match(await line.innerText(), /Einfache Gleichungen/);
    assert.match(await line.innerText(), /und 7 weitere/);
    assert.match(await line.locator("a").getAttribute("href"), /\/map\/mathematik\/algebra\/$/);
    assert.equal(await page.locator(".path").count(), 0);
    await page.context().close();
  });

  test("the locator is turned like the map: a column per strand, a row per grade band, the earliest on top", async () => {
    const page = await open("");
    const locator = card(page, "mathe-algebra").getByRole("img");
    // mathematik has 5 strands; mathe-algebra practises one block in 5/6 and nine in 7/8 of its strand (the third).
    const cells = await locator.locator("i").evaluateAll((list) => list.map((e) => ({ cls: e.className, ...e.getBoundingClientRect().toJSON() })));
    assert.equal(cells.length, 15);
    const light = cells.find((c) => c.cls === "loc-light");
    const strong = cells.find((c) => c.cls === "loc-strong");
    assert.equal(light.x, strong.x, "the same strand, the same column");
    assert.ok(light.y < strong.y, "5/6 above 7/8");
    const columns = [...new Set(cells.map((c) => c.x))].sort((a, b) => a - b);
    assert.equal(columns.length, 5);
    assert.equal(columns.indexOf(light.x), 2, "the third strand of the subject");
    assert.deepEqual(await locator.locator(".loc-band").allInnerTexts(), ["5/6", "7/8", "9/10"]);
    await page.context().close();
  });

  test("the locators stay within the page at 320 px (the fixtures have subjects of up to 5 strands; 11 is checked by hand)", async () => {
    const page = await open("", { viewport: { width: 320, height: 800 } });
    const widest = await page.locator(".loc-wrap").evaluateAll((list) => Math.max(...list.map((e) => e.getBoundingClientRect().right)));
    assert.ok(widest <= 320, `a locator reaches ${widest} px`);
    await page.context().close();
  });

  test("a strand app of another subject has them too", async () => {
    const page = await open("");
    const electricity = card(page, "elektrizitaet");
    assert.match(await electricity.getByRole("img").getAttribute("aria-label"), /Lage im Fach/);
    assert.match(await electricity.locator("a[href$='/map/physik/elektrizitaetslehre/']").innerText(), /\S/);
    await page.context().close();
  });

  test("the locator stands beside the title; the summary below has the full width at 360 px", async () => {
    const page = await open("", { viewport: { width: 360, height: 800 } });
    const algebra = card(page, "mathe-algebra");
    const box = async (locator) => locator.boundingBox();
    const locator = await box(algebra.getByRole("img"));
    const title = await box(algebra.locator("h2"));
    const summary = await box(algebra.locator("p", { hasText: "Von Zahlenrätseln" }));
    const whole = await box(algebra);
    assert.ok(locator.y < title.y + title.height, "beside the title");
    assert.ok(summary.y >= locator.y + locator.height - 1, "the summary starts below the locator");
    assert.ok(summary.width > whole.width - 50, `the summary uses the card's width: ${summary.width} of ${whole.width}`);
    // The page's own scroll width is not checked: this build has no uno.css (utilities), so the site frame's menu overflows.
    await page.context().close();
  });

  test("with a subject chosen, the link to its learning map stands above the results", async () => {
    const page = await open("?fach=Mathematik");
    const link = page.locator("[data-map-link]:not([hidden]) a");
    assert.match(await link.innerText(), /Mathematik auf der Lernlandkarte ansehen/);
    assert.match(await link.getAttribute("href"), /\/map\/mathematik\/$/);
    assert.equal(await page.locator("[data-map-link]:not([hidden])").count(), 1);
    await page.context().close();
  });

  test("the English card says the same in English", async () => {
    const page = await open("en/", { locale: "en-US" });
    const algebra = card(page, "mathe-algebra");
    assert.match(await algebra.getByRole("img").getAttribute("aria-label"), /Place in the subject: .*Grade 5\/6: 1 building block/);
    assert.match(await algebra.innerText(), /10 of 31 building blocks in the strand/);
    await page.context().close();
  });
});

describe("the app page", () => {
  test("'Wo die App steht': strand, what it builds on, what fits next, the locator and the folded list", async () => {
    const page = await open("mathe-algebra/");
    const section = page.locator("section[aria-labelledby=karte]");
    assert.equal(await section.locator("h2").innerText(), "Wo die App steht");
    const text = await section.innerText();
    assert.match(text, /Strukturen und funktionaler Zusammenhang/);
    assert.match(text, /10 von 31 Bausteinen dieses Strangs/);
    assert.match(text, /Hessen, Gymnasium \(G9\): Klasse 5 und 7 bis 9/);
    const builds = section.locator("div", { has: page.locator("dt", { hasText: "Baut auf" }) }).last();
    const links = await builds.locator("a").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    assert.deepEqual(links.slice(0, 2).sort(), ["/apps/mathe-grosse-zahlen/", "/apps/mathe-zahlen-unter-null/"]);
    const next = section.locator("div", { has: page.locator("dt", { hasText: "Danach passt" }) }).last();
    assert.equal(await next.locator("a").first().getAttribute("href"), "/apps/mathe-zuordnungen-funktionen/");
    // The big locator is a link to the map of the subject; its name is the text alternative and "Zur Lernlandkarte".
    const locator = section.locator("a.loc-link");
    assert.equal(await locator.count(), 1);
    assert.match(await locator.getAttribute("href"), /\/map\/mathematik\/$/);
    assert.match(await locator.getAttribute("aria-label"), /Strukturen und funktionaler Zusammenhang, Klasse 5\/6: 1 Baustein.*Zur Lernlandkarte$/);
    assert.equal(await section.locator(".loc-name").count(), 0);
    const details = section.locator("details");
    assert.equal(await details.evaluate((d) => d.open), false);
    await details.locator("summary").click();
    assert.equal(await details.locator("a[href*='/map/mathematik/c/']").count(), 10);
    await page.context().close();
  });

  test("list and locator never overlap, and the list keeps 240 px, between 320 and 1100 px", async () => {
    // The built folder has no uno.css, so the gutters of the page are missing and the section is wider than on the site;
    // the rule under test (.where, .where-list, .loc-wide in apps.css) does not use utilities. It must stack the locator
    // below the list wherever the list would stay narrower than 20rem.
    for (const width of [320, 393, 430, 600, 768, 1100]) {
      const page = await open("mathe-algebra/", { viewport: { width, height: 900 } });
      const list = await page.locator(".where-list").boundingBox();
      const locator = await page.locator(".loc-wrap").boundingBox();
      assert.ok(locator.x + locator.width <= width + 0.5, `${width} px: the locator leaves the page`);
      const apart = list.x + list.width <= locator.x + 0.5 || locator.x + locator.width <= list.x + 0.5 || list.y + list.height <= locator.y + 0.5;
      assert.ok(apart, `${width} px: the rectangles overlap: ${JSON.stringify([list, locator])}`);
      assert.ok(list.width >= 240, `${width} px: the list is ${list.width} px wide`);
      await page.context().close();
    }
  });

  test("it comes right after the header, before the fitness", async () => {
    const page = await open("mathe-algebra/");
    const karte = await page.locator("#karte").boundingBox();
    const eignung = await page.locator("#eignung").boundingBox();
    assert.ok(karte.y < eignung.y);
    await page.context().close();
  });

  test("a subject without a captured curriculum has no line 'Im Lehrplan'; one with curricula has", async () => {
    const physik = await open("elektrizitaet/");
    const text = await physik.locator("section[aria-labelledby=karte]").innerText();
    assert.doesNotMatch(text, /Im Lehrplan|Noch in keinem erfassten Lehrplan/);
    await physik.context().close();
    const mathe = await open("mathe-grosse-zahlen/");
    assert.match(await mathe.locator("section[aria-labelledby=karte]").innerText(), /Im Lehrplan/);
    await mathe.context().close();
  });

  test("the English page says 'Where the app stands', 'Builds on' and 'Fits next'", async () => {
    const page = await open("en/mathe-algebra/", { locale: "en-US" });
    const text = await page.locator("section[aria-labelledby=karte]").innerText();
    assert.match(text, /Where the app stands/);
    assert.match(text, /Builds on/);
    assert.match(text, /Fits next/);
    await page.context().close();
  });
});
