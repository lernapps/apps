// The concept of a series (series/<id>.yaml, field concept) on its page: Markdown is rendered, HTML is not (html: false),
// its headings stand one level below the page's, and the part for teachers and parents is there without a concept too.
// The filter by grade on the page is tested in the browser here too.
// Built offline from this repo with a series folder of its own (LERNAPPS_SERIES) and the page lists of test/fixtures/map/pages/.
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { launch, serve } from "./browser.mjs";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temp = mkdtempSync(join(tmpdir(), "lernapps-concept-"));
const out = join(temp, "site");
const read = (path) => readFileSync(join(out, path), "utf8");

const concept = `# Idee

Ein Absatz mit **Betonung** und einem [Link](https://example.org/konzept).

- erster Punkt
- zweiter Punkt

Hier steht <script>alert(1)</script> und <b>fett</b> als Text.

![Bild](https://example.org/bild.png)
`;

before(() => {
  const series = join(temp, "series");
  cpSync(join(repo, "series"), series, { recursive: true });
  const millbrook = readFileSync(join(series, "millbrook.yaml"), "utf8");
  writeFileSync(join(series, "millbrook.yaml"), `${millbrook}concept: |\n${concept.replace(/^/gm, "  ")}`);
  const result = spawnSync("npx", ["eleventy", "--quiet", `--output=${out}`], {
    cwd: repo,
    encoding: "utf8",
    env: { ...process.env, LERNAPPS_SERIES: series, LERNAPPS_COPIES: "/dev/null", LERNAPPS_PAGES: join(repo, "test/fixtures/map/pages") },
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
});
after(() => rmSync(temp, { recursive: true, force: true }));

test("a concept is rendered: list and link become elements, the heading stands one level below the page's", () => {
  const html = read("series/millbrook/index.html");
  const part = html.slice(html.indexOf('<details class="panel">'));
  assert.match(part, /<li>erster Punkt<\/li>/);
  assert.match(part, /<a href="https:\/\/example\.org\/konzept">Link<\/a>/);
  assert.match(part, /<strong>Betonung<\/strong>/);
  assert.match(part, /<h2>Idee<\/h2>/);
  assert.doesNotMatch(part, /<h1>/);
});

test("HTML in a concept is shown as text, not as an element; an image is not rendered", () => {
  const part = (() => { const h = read("series/millbrook/index.html"); return h.slice(h.indexOf('<details class="panel">')); })();
  assert.match(part, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(part, /&lt;b&gt;fett&lt;\/b&gt;/);
  assert.doesNotMatch(part, /<script>alert|<b>fett|<img/);
});

test("the part for teachers and parents is there with and without a concept, with the fixed text on the order", () => {
  assert.match(read("series/millbrook/index.html"), /Für Lehrkräfte und Eltern: das Konzept der Serie und ihre Reihenfolge[^]*Die Reihenfolge ergibt sich aus der Lernlandkarte/);
  const without = read("series/mathekarte/index.html");
  assert.match(without, /Für Lehrkräfte und Eltern: wie die Reihenfolge entsteht[^]*Die Reihenfolge ergibt sich aus der Lernlandkarte/);
  assert.doesNotMatch(without, /class="prose/);
  assert.match(read("en/series/mathekarte/index.html"), /For teachers and parents: how the order comes about[^]*The order comes from the learning map/);
});

test("a learner's page says in one sentence how the apps relate, without the rule", () => {
  const html = read("series/mathekarte/index.html");
  const learners = html.slice(0, html.indexOf('<details class="panel">'));
  assert.match(learners, /Die Apps bauen aufeinander auf\. Apps derselben Klasse kannst du auch in anderer Reihenfolge machen\./);
  assert.doesNotMatch(learners, /mehr Bausteine der anderen/);
});

describe("the filter by grade, in the browser", () => {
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
  const visible = (page) => page.locator("[data-series-app]:not([hidden])");

  test("without JavaScript there is no filter and the whole list stands, with no grade headings", async () => {
    const page = await open("series/millbrook/", { javaScriptEnabled: false });
    assert.equal(await page.locator("[data-series-filter]").isVisible(), false);
    assert.equal(await visible(page).count(), 17);
    assert.equal(await page.locator("#apps ~ div h3, #apps ~ h3").count(), 0);
    await page.context().close();
  });

  test("a grade shows the apps whose grades touch it; the numbers stay; the count is announced", async () => {
    const page = await open("series/millbrook/");
    const group = page.getByRole("group", { name: "Nach Klasse filtern" });
    assert.deepEqual(await group.getByRole("button").allInnerTexts(), ["Alle Klassen", "Klasse 5/6", "Klasse 7/8", "Klasse 9/10"]);
    assert.equal(await group.getByRole("button", { name: "Alle Klassen" }).getAttribute("aria-pressed"), "true");
    await group.getByRole("button", { name: "Klasse 9/10" }).click();
    const shown = await visible(page).count();
    assert.ok(shown > 0 && shown < 17, `${shown} of 17`);
    for (const item of await visible(page).all()) assert.match(await item.getAttribute("data-bands"), /9-10/);
    // the number of an app is its place in the series, not in the filtered list
    for (const item of await visible(page).all()) {
      const id = await item.getAttribute("data-series-app");
      const all = await page.locator("[data-series-app]").evaluateAll((list) => list.map((e) => e.getAttribute("data-series-app")));
      assert.equal(await item.getAttribute("value"), String(all.indexOf(id) + 1));
      assert.match(await item.locator("span[aria-hidden]").first().innerText(), new RegExp(`^${all.indexOf(id) + 1}\\.$`));
    }
    assert.equal(await group.getByRole("button", { name: "Klasse 9/10" }).getAttribute("aria-pressed"), "true");
    assert.equal(await group.getByRole("button", { name: "Alle Klassen" }).getAttribute("aria-pressed"), "false");
    assert.equal(await page.getByRole("status").innerText(), `${shown} von 17 Apps`);
    await group.getByRole("button", { name: "Alle Klassen" }).click();
    assert.equal(await visible(page).count(), 17);
    await page.context().close();
  });

  test("the filter works by keyboard", async () => {
    const page = await open("series/millbrook/");
    await page.getByRole("button", { name: "Klasse 7/8" }).focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.getByRole("button", { name: "Klasse 7/8" }).getAttribute("aria-pressed"), "true");
    assert.ok((await visible(page).count()) < 17);
    await page.context().close();
  });

  test("the app the learner comes from stays visible under any filter", async () => {
    // hello-millbrook is for grades 5 and 6 only
    const page = await open("series/millbrook/?from=hello-millbrook");
    await page.getByRole("button", { name: "Klasse 9/10" }).click();
    assert.equal(await page.locator('[data-series-app="hello-millbrook"]').isVisible(), true);
    await page.context().close();
  });

  test("?from= scrolls to the marked app, with the app before it in view; the focus stays at the top", async () => {
    const last = await (async () => {
      const page = await open("series/mathekarte/");
      const id = await page.locator("[data-series-app]").last().getAttribute("data-series-app");
      await page.context().close();
      return id;
    })();
    for (const [width, height] of [[393, 800], [1100, 800]]) {
      const page = await open(`series/mathekarte/?from=${last}`, { viewport: { width, height } });
      const inView = () => page.evaluate((id) => {
        const rect = document.querySelector(`[data-series-app="${id}"]`).getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= window.innerHeight;
      }, last);
      await page.waitForFunction(() => window.scrollY > 0);
      await page.waitForFunction((id) => {
        const rect = document.querySelector(`[data-series-app="${id}"]`).getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= window.innerHeight;
      }, last);
      assert.equal(await inView(), true, `${width} px`);
      // the app before it is in view too (the mark sits in the middle, not at the edge)
      assert.equal(await page.evaluate((id) => document.querySelector(`[data-series-app="${id}"]`).previousElementSibling?.getBoundingClientRect().bottom > 0, last), true, `${width} px`);
      assert.equal(await page.evaluate(() => document.activeElement === document.body), true, "the focus stays");
      await page.context().close();
    }
  });

  test("with reduced motion the page scrolls without animation", async () => {
    const page = await open("series/mathekarte/?from=mathe-algebra", { reducedMotion: "reduce", viewport: { width: 393, height: 800 } });
    const y = await page.evaluate(() => window.scrollY);
    assert.ok(y > 0, `scrollY ${y}`);
    assert.equal(await page.evaluate(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches), true);
    await page.context().close();
  });

  test("without from, or with an id that is no app of the series, the page stays at the top", async () => {
    for (const path of ["series/mathekarte/", "series/mathekarte/?from=gibt-es-nicht", "series/mathekarte/?from=hello-millbrook"]) {
      const page = await open(path, { viewport: { width: 393, height: 800 } });
      await page.waitForTimeout(400);
      assert.equal(await page.evaluate(() => window.scrollY), 0, path);
      await page.context().close();
    }
  });

  test("the filter does not scroll: the page scrolls once, to the app, and not again when a grade is chosen", async () => {
    const context = await browser.newContext({ locale: "de-DE", viewport: { width: 393, height: 800 } });
    await context.addInitScript(() => {
      window.__scrolls = 0;
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (...args) {
        window.__scrolls++;
        return original.apply(this, args);
      };
    });
    const page = await context.newPage();
    await page.goto(`${site.url}series/millbrook/?from=hello-millbrook`);
    assert.equal(await page.evaluate(() => window.__scrolls), 1);
    // a click from the script, so that the browser does not scroll the button into view itself
    await page.evaluate(() => document.querySelector('[data-band="9-10"]').click());
    assert.equal(await page.evaluate(() => window.__scrolls), 1);
    await context.close();
  });
});
