// The concept of a series (series/<id>.yaml, field concept) on its page: Markdown is rendered, HTML is not (html: false),
// its headings stand one level below the page's, and the part for teachers and parents is there without a concept too.
// Built offline from this repo with a series folder of its own (LERNAPPS_SERIES) and the page lists of test/fixtures/map/pages/.
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import assert from "node:assert/strict";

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
  assert.match(read("series/millbrook/index.html"), /Für Lehrkräfte und Eltern: das Konzept der Reihe und ihre Reihenfolge[^]*Die Reihenfolge ergibt sich aus der Lernlandkarte/);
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
