// The invitation to build an app yourself, in a browser, on the site built from this repo:
//   - /apps/ without a search shows no hint line; with a search and matches one line under the count, whose link
//     carries the search to /apps/build/; without a match the box that says why so much is missing, with the search
//     in its headline, and not the box under the results;
//   - every grade (1 to 13) can be chosen, also those without an app;
//   - /apps/build/ puts the search into a line under the lead and into the task for the assistant, only ever as text.
// Needs a Chromium for Playwright (the package comes with @lernapps/tooling): CHROMIUM_PATH, else Google Chrome, else
// the browser Playwright installed itself. The browser language matches the page (the site frame follows it).
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve } from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temp = mkdtempSync(join(tmpdir(), "lernapps-find-"));
const out = join(temp, "site");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };

let server;
let browser;
let base;

function run(command, args, env) {
  return new Promise((done, fail) => {
    const child = spawn(command, args, { cwd: repo, env });
    let output = "";
    child.stdout.on("data", (chunk) => (output += chunk));
    child.stderr.on("data", (chunk) => (output += chunk));
    child.on("error", fail);
    child.on("close", (code) => (code === 0 ? done() : fail(new Error(`${command} ${args.join(" ")}:\n${output}`))));
  });
}

async function launch() {
  const tries = [
    process.env.CHROMIUM_PATH && { executablePath: process.env.CHROMIUM_PATH },
    existsSync("/opt/pw-browsers/chromium") && { executablePath: "/opt/pw-browsers/chromium" },
    { channel: "chrome" },
    {},
  ].filter(Boolean);
  let error;
  for (const options of tries) {
    try {
      return await chromium.launch(options);
    } catch (e) {
      error = e;
    }
  }
  throw error;
}

before(async () => {
  // The site as `npm run build` writes it for production, into a folder of its own, served below /apps/.
  const { SITE_PATH_PREFIX: _prefix, SITE_PREVIEW: _preview, ...env } = process.env;
  await run(join(repo, "node_modules/.bin/eleventy"), ["--quiet", "--output", out], env);
  await run(join(repo, "node_modules/.bin/unocss"), [`${out}/**/*.html`, "--out-file", join(out, "uno.css")], env);
  server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = path.startsWith("/apps/") ? join(out, path.slice("/apps/".length)) : "";
    if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!file || !existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(response);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}/apps/`;
  browser = await launch();
});

after(async () => {
  await browser?.close();
  server?.close();
  rmSync(temp, { recursive: true, force: true });
});

async function open(path, width = 1280) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, locale: path.startsWith("en/") ? "en-US" : "de-DE" });
  await page.goto(base + path);
  return page;
}

async function openWithoutScript(path) {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: path.startsWith("en/") ? "en-US" : "de-DE", viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto(base + path);
  return page;
}

describe("the start of the catalog", () => {
  test("shows the search and a tile per subject with apps, then the dashed tile; no selects", async () => {
    const page = await open("");
    assert.equal(await page.locator("select").count(), 0, "the subject and grade selects are gone");
    assert.equal(await page.locator("[data-tile]").count(), 11);
    const counts = await page.$$eval("[data-tile]", (tiles) => tiles.map((t) => Number(t.dataset.subjectCount)));
    assert.deepEqual(counts, [...counts].sort((a, b) => b - a), "most apps first");
    assert.equal(new URL(await page.getAttribute("[data-tile] a", "href"), base).pathname, "/apps/subject/mathematik/");
    assert.equal(await page.locator(".tile-build").count(), 1);
    assert.equal(new URL(await page.getAttribute(".tile-build", "href"), base).pathname, "/apps/build/");
    assert.equal(await page.isVisible("[data-all]"), false, "the list of all apps is the source of the results");
    assert.equal(await page.isVisible("[data-hint]"), false);
    assert.equal(await page.isVisible("[data-empty]"), false);
    await page.close();
  });

  test("without JavaScript the subjects and below them all apps are there", async () => {
    const page = await openWithoutScript("");
    assert.equal(await page.locator("[data-tile]:visible").count(), 11);
    assert.equal(await page.locator("[data-all] [data-app]:visible").count(), await page.locator("[data-app]").count());
    assert.ok((await page.locator("[data-app]").count()) >= 60);
    await page.context().close();
  });

  test("a query of two letters gives way to the results by subject: 'gleichung' finds 5 apps in 2 subjects and says why", async () => {
    const page = await open("");
    await page.fill("#thema", "gleichung");
    assert.equal(await page.isVisible("[data-tiles]"), false);
    assert.equal(await page.textContent("[data-count]"), "5 Apps in 2 Fächern");
    assert.equal(await page.getAttribute("[data-count]", "aria-live"), "polite");
    assert.equal(await page.locator("[data-grouped] [data-app]").count(), 5);
    assert.equal(await page.locator("[data-grouped] section").count(), 2);
    const zuordnungen = page.locator('[data-grouped] [data-id="mathe-zuordnungen-funktionen"]');
    assert.match(await zuordnungen.locator("[data-hit]").textContent(), /^Passende Bausteine: .*Geradengleichungen/);
    const link = page.locator("[data-grouped] section h2 + p a").first();
    assert.equal(new URL(await link.getAttribute("href"), base).searchParams.get("thema"), "gleichung");
    await page.fill("#thema", "g");
    assert.equal(await page.isVisible("[data-tiles]"), true, "one letter is no query");
    await page.close();
  });

  test("shows at most four cards per subject, then a link to the subject page with the query", async () => {
    const page = await open("?thema=und");
    for (const section of await page.locator("[data-grouped] section").all()) {
      assert.ok((await section.locator("[data-app]").count()) <= 4);
    }
    const more = page.locator("[data-grouped] section > p a").first();
    assert.match(await more.textContent(), /^\d+ weitere Treffer in /);
    const url = new URL(await more.getAttribute("href"), base);
    assert.match(url.pathname, /^\/apps\/subject\//);
    assert.equal(url.searchParams.get("thema"), "und");
    await page.close();
  });

  test("an old link with ?fach= leads to the subject page, the query along", async () => {
    const page = await open("?fach=Mathematik&thema=Prozent");
    await page.waitForURL(/\/apps\/subject\/mathematik\//);
    assert.equal(new URL(page.url()).searchParams.get("thema"), "Prozent");
    await page.close();
  });

  test("a search with matches: one line on the first screen, its link carries the search", async () => {
    const page = await open("", 360);
    await page.fill("#thema", "gleichung");
    assert.equal(await page.isVisible("[data-hint]"), true);
    assert.equal(await page.isVisible("[data-empty]"), false);
    const box = await page.locator("[data-hint]").boundingBox();
    assert.ok(box.y + box.height <= 800, `the line is on the first screen (bottom at ${box.y + box.height}px)`);
    const href = await page.getAttribute("[data-hint] a", "href");
    assert.equal(new URL(href).pathname, "/apps/build/");
    assert.equal(new URL(href).searchParams.get("thema"), "gleichung");
    await page.close();
  });

  test("without a match: the honest box with the search in its headline, links to build and to the maps", async () => {
    const page = await open("?thema=xylophon");
    assert.equal(await page.isVisible("[data-empty]"), true);
    assert.equal(await page.isVisible("[data-hint]"), false);
    assert.equal(await page.isVisible("[data-build]"), false);
    assert.equal(await page.textContent("[data-empty-headline]"), "Zu „xylophon“ gibt es noch keine App. Noch nicht.");
    const href = await page.getAttribute("[data-empty] a[data-build-link]", "href");
    assert.equal(new URL(href).searchParams.get("thema"), "xylophon");
    assert.equal(await page.locator('[data-empty] a[href="/practice/"]').count(), 1, "points to practising with one's own material");
    assert.equal(await page.locator('[data-empty] a[href$="/enter/"]').count(), 0, "no listing link: building is the way");
    assert.equal(new URL(await page.getAttribute('[data-empty] a[href$="/map/"]', "href"), base).pathname, "/apps/map/", "leads to the overview of the maps");
    await page.close();
  });

  test("the English page words the search in English", async () => {
    const page = await open("en/?thema=xylophone");
    assert.equal(await page.textContent("[data-empty-headline]"), "There is no app on “xylophone” yet. Not yet.");
    await page.close();
  });
});

describe("a subject page", () => {
  test("mathematics: 22 apps in five strand groups and the apps without a place; its way to the map", async () => {
    const page = await open("subject/mathematik/");
    assert.equal(await page.locator("[data-app]:visible").count(), 22);
    const groups = await page.locator("[data-group] > h2").allTextContents();
    assert.equal(groups.length, 6);
    assert.match(groups[5], /^Ohne Platz auf der Lernlandkarte · 5 Apps$/);
    assert.equal(await page.locator("[data-group]").first().locator("h2 a").count(), 1, "the heading of a strand leads to the strand on the map");
    assert.equal(new URL(await page.locator("[data-group] h2 a").first().getAttribute("href"), base).pathname.startsWith("/apps/map/mathematik/"), true);
    const first = await page.locator("[data-group]").first().locator("h3").allTextContents();
    assert.ok(first.indexOf("Große Zahlen und Rechnen") < first.indexOf("Brüche und Dezimalzahlen"), `the order of the map, not the alphabet: ${first}`);
    assert.equal(new URL(await page.getAttribute('nav[aria-label="Ansicht"] a:not([aria-current])', "href"), base).pathname, "/apps/map/mathematik/");
    await page.close();
  });

  test("English: the grade band 5/6 shows 12 of 17 apps, the unit apps in a group of their own first", async () => {
    const page = await open("subject/englisch/");
    assert.match(await page.locator("[data-group] > h2").first().textContent(), /^Themen-Einheiten über mehrere Bereiche/);
    await page.getByRole("button", { name: "Klasse 5/6" }).click();
    assert.equal(await page.locator("[data-app]:visible").count(), 12);
    assert.equal(await page.textContent("[data-count]"), "12 von 17 Apps");
    assert.match(await page.locator("[data-group]:visible [data-line]").first().textContent(), /Bausteine in Klasse 5\/6:/);
    await page.close();
  });

  test("search, tabs and series filter work with the keyboard; the count is announced", async () => {
    const page = await open("subject/englisch/");
    assert.equal(await page.getAttribute("[data-count]", "aria-live"), "polite");
    await page.focus("#thema");
    await page.keyboard.type("pronomen");
    assert.ok((await page.locator("[data-app]:visible").count()) >= 1);
    assert.match(await page.textContent("[data-count]"), /^\d+ von 17 Apps$/);
    await page.fill("#thema", "");
    await page.focus('[data-band-tabs] button[data-band="2"]');
    await page.keyboard.press("Enter");
    assert.equal(await page.getAttribute('[data-band-tabs] button[data-band="2"]', "aria-pressed"), "true");
    await page.focus("[data-series-filter]");
    await page.keyboard.press("Enter");
    assert.equal(await page.getAttribute("[data-series-filter]", "aria-pressed"), "true");
    assert.equal(new URL(page.url()).searchParams.get("serie"), "millbrook");
    await page.keyboard.press("Enter");
    assert.equal(await page.getAttribute("[data-series-filter]", "aria-pressed"), "false");
    await page.close();
  });

  test("a query from the start is kept; a search without a match carries the subject to /build/", async () => {
    const page = await open("subject/mathematik/?thema=xylophon");
    assert.equal(await page.inputValue("#thema"), "xylophon");
    assert.equal(await page.isVisible("[data-empty]"), true);
    const href = await page.getAttribute("[data-empty] a[data-build-link]", "href");
    assert.equal(new URL(href).searchParams.get("fach"), "Mathematik");
    await page.close();
  });

  test("without JavaScript every app is listed in its group, search and filters are not shown", async () => {
    const page = await openWithoutScript("subject/mathematik/");
    assert.equal(await page.locator("[data-app]:visible").count(), 22);
    assert.equal(await page.locator("form:visible").count(), 0);
    assert.equal(await page.locator("[data-band-tabs]:visible").count(), 0);
    await page.context().close();
  });

  test("the English page is in English and usable at 360 px", async () => {
    const page = await open("en/subject/mathematik/", 360);
    assert.match(await page.textContent("h1"), /^Mathematics$/);
    assert.match(await page.locator("[data-group] > h2").first().textContent(), /Number and operation/);
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 360, "no horizontal scroll");
    await page.close();
  });
});

describe("the build page takes the search", () => {
  test("into a line under the lead and into the task", async () => {
    const page = await open("build/?thema=Bruchrechnung&fach=Mathematik&klasse=3");
    assert.equal(await page.textContent("[data-searched]"), "Du suchst etwas zu „Bruchrechnung“ in Mathematik für Klasse 3? Dann bau es, für dich und alle, die danach suchen.");
    const task = await page.inputValue("#bauen-auftrag");
    assert.match(task, /^Bau mit mir eine Lern-App für lernapps\.net zu „Bruchrechnung“ in Mathematik für Klasse 3\. Lies zuerst /);
    await page.close();
  });

  test("without a search the page stays as it is", async () => {
    const page = await open("build/");
    assert.equal(await page.isVisible("[data-searched]"), false);
    assert.match(await page.inputValue("#bauen-auftrag"), /^Bau mit mir eine Lern-App für lernapps\.net\. Lies zuerst /);
    await page.close();
  });

  test("values from the address stay text, a grade must be one, a long topic is cut", async () => {
    const topic = `<img src=x onerror="window.injected=1">$&${"x".repeat(100)}`;
    const page = await open(`build/?thema=${encodeURIComponent(topic)}&klasse=99`);
    assert.equal(await page.evaluate(() => window.injected), undefined);
    assert.equal(await page.locator("[data-searched] img").count(), 0);
    const line = await page.textContent("[data-searched]");
    assert.ok(line.includes(topic.slice(0, 80)), line);
    assert.ok(!line.includes(topic.slice(0, 81)), "the topic is cut to 80 characters");
    assert.ok(!line.includes("99"), "no grade 99");
    await page.close();
  });
});

describe("the cards of the apps", () => {
  test("have no pills for what every app meets, and no visible text of the learning path", async () => {
    const page = await open("");
    const text = await page.locator("[data-app]").allTextContents();
    assert.ok(text.length > 0, "there are cards");
    for (const t of text) assert.doesNotMatch(t, /Ohne Anmeldung|Ohne Installation|Kostenlos/);
    assert.equal(await page.locator("[data-app] .chip").count(), 0);
    // The strip comes from the pages of the explainers (lernapps-pages.json, over the network at build time): without
    // them no card has one, which is no failure here.
    for (const strip of await page.locator("[data-app] .path").all()) {
      assert.equal(await strip.getAttribute("role"), "img");
      assert.match(await strip.getAttribute("aria-label"), /^Lernweg: (Anfang|Mitte|später|von (Anfang|Mitte) bis (Mitte|später))$/);
      assert.equal((await strip.textContent()).trim(), "", "no visible text");
    }
    await page.close();
  });

  test("the English page words the learning path in English", async () => {
    const page = await open("en/");
    for (const strip of await page.locator("[data-app] .path").all()) {
      assert.match(await strip.getAttribute("aria-label"), /^Learning path: (the start|the middle|later|from (the start|the middle) to (the middle|later))$/);
    }
    await page.close();
  });
});
