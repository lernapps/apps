// Search of the catalog, on two pages (lernapps/apps#1298):
//   - the start: the tiles of the subjects; a query of two or more letters gives way to the results, grouped by
//     subject (four cards, then a link to the subject page with the query kept); an old ?fach=<name> leads to the
//     subject page;
//   - a subject page: a search in the subject, tabs for the grade band, a filter for a series.
// The search matches the app's texts, the titles of its topics and the names of the competencies it practises (the
// hidden [data-comps] of a card), and says which competencies matched. The query is kept in the URL (?thema=), so a
// search can be shared. Nothing is stored in the browser, nothing is sent anywhere.
const form = document.querySelector("[data-search-form]");
const page = document.querySelector("[data-subject-page]");
const cards = [...document.querySelectorAll("[data-app]")];
const count = document.querySelector("[data-count]");
const empty = document.querySelector("[data-empty]");
const emptyHeadline = document.querySelector("[data-empty-headline]");
const hint = document.querySelector("[data-hint]");
const buildBox = document.querySelector("[data-build]");
const buildLinks = [...document.querySelectorAll("[data-build-link]")];
const emptyDefault = emptyHeadline?.textContent;

// Lower case, without accents and umlaut dots, so "zurück" finds "Zurücklegen" and "zuruck" too.
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
const competenciesOf = (card) => [...card.querySelectorAll("[data-comps] li")].map((li) => ({ name: li.dataset.name, band: Number(li.dataset.band) }));

/** Does the card match the words? { ok, hits: the names of the competencies that match, topics: the positions of the matching topic links }. */
function match(card, words) {
  const topics = [...card.querySelectorAll("[data-topic]")];
  if (!words.length) return { ok: true, hits: [], topics: [] };
  const names = competenciesOf(card);
  const hits = names.filter((c) => words.every((w) => norm(c.name).includes(w))).map((c) => c.name);
  const matchingTopics = topics.map((t, i) => (words.every((w) => norm(t.dataset.search).includes(w)) ? i : -1)).filter((i) => i >= 0);
  const text = norm([card.dataset.search, ...topics.map((t) => t.dataset.search), ...names.map((c) => c.name)].join(" "));
  return { ok: words.every((w) => text.includes(w)), hits, topics: matchingTopics };
}

/** Shows the topics that match and, for the competencies, the line "Passende Bausteine: …" (the labels are on `labels`). */
function showMatch(card, result, labels) {
  const topics = [...card.querySelectorAll("[data-topic]")];
  topics.forEach((t, i) => (t.hidden = !result.topics.includes(i)));
  const box = card.querySelector("[data-topics]");
  if (box) box.hidden = result.topics.length === 0;
  const hit = card.querySelector("[data-hit]");
  if (!hit) return;
  hit.hidden = result.hits.length === 0;
  if (!result.hits.length) return hit.replaceChildren();
  const shown = result.hits.slice(0, 4).join(", ");
  const more = result.hits.length > 4 ? ` ${fill(labels.more, { n: result.hits.length - 4 })}` : "";
  const strong = document.createElement("strong");
  strong.textContent = shown;
  hit.replaceChildren(`${labels.label} `, strong, more);
}

/** The search goes along to /build/ (assets/bauen.js), with the subject of the page in its words. */
function carryToBuild(query, subject) {
  const build = new URLSearchParams();
  if (query) build.set("thema", query);
  if (subject) build.set("fach", subject);
  for (const link of buildLinks) {
    const url = new URL(link.href);
    url.search = build.toString();
    link.href = url.href;
  }
}

function headlineFor(query, subject) {
  const d = emptyHeadline.dataset;
  const searched = [query && d.topic.replace("{v}", () => query), subject && d.subject.replace("{v}", () => subject)].filter(Boolean).join(" ");
  const headline = searched ? d.searched.replace("{suche}", () => searched) : emptyDefault;
  return headline.charAt(0).toUpperCase() + headline.slice(1);
}

if (form && page) subjectPage();
else if (form) start();

// ── The start ──────────────────────────────────────────────────────────────────────────
function start() {
  const params = new URLSearchParams(location.search);
  const tiles = [...document.querySelectorAll("[data-tile]")];
  const input = form.elements.thema;

  // An old link with ?fach=<name> leads to the page of the subject, the query along.
  const fach = norm((params.get("fach") ?? "").trim());
  if (fach) {
    const tile = tiles.find((t) => [t.dataset.subjectId, t.dataset.subjectDe, t.dataset.subjectName].some((n) => norm(n) === fach));
    if (tile) {
      const url = new URL(tile.querySelector("a").href);
      if (params.get("thema")) url.searchParams.set("thema", params.get("thema"));
      location.replace(url.href);
    }
  }

  form.hidden = false;
  const tilesBox = document.querySelector("[data-tiles]");
  const grouped = document.querySelector("[data-grouped]");
  const all = document.querySelector("[data-all]");
  const g = grouped.dataset;
  all.hidden = true;
  input.value = params.get("thema") ?? "";

  const apply = () => {
    const query = input.value.trim();
    const words = norm(query).split(/\s+/).filter(Boolean);
    const searching = norm(query).length >= 2;
    tilesBox.hidden = searching;
    grouped.hidden = !searching;
    grouped.replaceChildren();
    let shown = 0;
    let subjects = 0;
    if (searching) {
      for (const tile of tiles) {
        const link = new URL(tile.querySelector("a").href);
        const name = tile.dataset.subjectName;
        const hits = cards
          .filter((card) => card.dataset.subjectId === tile.dataset.subjectId)
          .map((card) => ({ card, result: match(card, words) }))
          .filter((x) => x.result.ok);
        if (!hits.length) continue;
        shown += hits.length;
        subjects++;
        const section = document.createElement("section");
        section.className = "mt-6";
        const head = document.createElement("div");
        head.className = "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1";
        const title = document.createElement("h2");
        title.className = "m-0 text-xl font-bold text-slate-900";
        title.textContent = name;
        const side = document.createElement("p");
        side.className = "m-0 text-sm text-slate-600";
        const toSubject = document.createElement("a");
        const to = new URL(link.href);
        to.searchParams.set("thema", query);
        toSubject.href = to.href;
        toSubject.className = "text-blue-700 underline underline-offset-2";
        toSubject.textContent = fill(g.toSubject, { subject: name });
        side.append(`${fill(g.hitsMany, { n: hits.length })} · `, toSubject);
        head.append(title, side);
        const list = document.createElement("ul");
        list.className = "list-none p-0 m-0 mt-3 grid gap-4";
        for (const { card, result } of hits.slice(0, 4)) {
          const copy = card.cloneNode(true);
          copy.hidden = false;
          showMatch(copy, result, { label: g.hitLabel, more: g.hitMore });
          list.append(copy);
        }
        section.append(head, list);
        if (hits.length > 4) {
          const more = document.createElement("p");
          more.className = "m-0 mt-3";
          const a = document.createElement("a");
          a.href = to.href;
          a.className = "font-semibold text-blue-700 underline underline-offset-2";
          a.textContent = `${fill(g.more, { n: hits.length - 4, subject: name })} →`;
          more.append(a);
          section.append(more);
        }
        grouped.append(section);
      }
    }
    count.textContent = !searching ? "" : shown === 0 ? count.dataset.none : fill(shown === 1 && subjects === 1 ? count.dataset.resultsOne : count.dataset.resultsMany, { n: shown, k: subjects });
    empty.hidden = !searching || shown > 0;
    hint.hidden = !searching || shown === 0;
    buildBox.hidden = searching && shown === 0;
    emptyHeadline.textContent = headlineFor(query, "");
    history.replaceState(null, "", query ? `?${new URLSearchParams({ thema: query })}` : location.pathname);
    carryToBuild(query, "");
  };

  form.addEventListener("input", apply);
  form.addEventListener("submit", (e) => e.preventDefault());
  apply();
}

// ── A subject page ─────────────────────────────────────────────────────────────────────
function subjectPage() {
  const params = new URLSearchParams(location.search);
  const input = form.elements.thema;
  const d = page.dataset;
  const bandTabs = document.querySelector("[data-band-tabs]");
  const bandButtons = bandTabs ? [...bandTabs.querySelectorAll("button")] : [];
  const seriesButtons = [...document.querySelectorAll("[data-series-filter]")];
  const groups = [...document.querySelectorAll("[data-group]")];
  let band = params.get("band") ?? "";
  let series = params.get("reihe") ?? "";
  if (!bandButtons.some((b) => b.dataset.band === band)) band = "";
  if (!seriesButtons.some((b) => b.dataset.seriesFilter === series)) series = "";

  form.hidden = false;
  if (bandTabs) bandTabs.hidden = false;
  seriesButtons.forEach((b) => (b.hidden = false));
  input.value = params.get("thema") ?? "";
  const bandLabel = () => bandButtons.find((b) => b.dataset.band === band)?.textContent.trim() ?? "";

  /** The line of a compact card for the chosen grade band: the competencies of that band. */
  function lineFor(card) {
    const line = card.querySelector("[data-line]");
    if (!line) return;
    line.dataset.all ??= line.innerHTML;
    const names = band === "" ? [] : competenciesOf(card).filter((c) => c.band === Number(band)).map((c) => c.name);
    if (band === "" || !names.length) return void (line.innerHTML = line.dataset.all);
    const lead = fill(names.length === 1 ? d.inOne : d.inMany, { n: names.length, band: bandLabel() });
    const more = names.length > 3 ? ` ${fill(d.more, { n: names.length - 3 })}` : "";
    line.textContent = `${lead} ${names.slice(0, 3).join(", ")}${more}`;
  }

  const inBand = (card) => {
    if (band === "") return true;
    const comps = competenciesOf(card);
    if (comps.length) return comps.some((c) => c.band === Number(band));
    const low = 5 + 2 * Number(band);
    return card.dataset.grades.split(" ").some((g) => Number(g) >= low && Number(g) <= low + 1);
  };

  const apply = () => {
    const query = input.value.trim();
    const words = norm(query).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const result = match(card, words);
      const ok = result.ok && inBand(card) && (!series || card.dataset.series === series);
      card.hidden = !ok;
      if (!ok) continue;
      shown++;
      lineFor(card);
      showMatch(card, result, { label: d.hitLabel, more: d.hitMore });
      const line = card.querySelector("[data-line]");
      if (line) line.hidden = result.hits.length > 0;
    }
    for (const group of groups) {
      const visible = [...group.querySelectorAll("[data-app]")].filter((c) => !c.hidden).length;
      group.hidden = visible === 0;
      const label = group.querySelector("[data-group-count]");
      if (label) label.textContent = `· ${fill(visible === 1 ? d.appsOne : d.appsMany, { n: visible })}`;
    }
    count.textContent = shown === 0 ? count.dataset.none : fill(count.dataset.many, { n: shown, total: count.dataset.total });
    for (const b of bandButtons) b.setAttribute("aria-pressed", String(b.dataset.band === band));
    for (const b of seriesButtons) {
      const on = b.dataset.seriesFilter === series;
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? b.dataset.all : b.dataset.only;
    }
    empty.hidden = shown > 0;
    if (hint) hint.hidden = true;
    emptyHeadline.textContent = headlineFor(query, d.subjectName);
    const next = new URLSearchParams();
    if (query) next.set("thema", query);
    if (band !== "") next.set("band", band);
    if (series) next.set("reihe", series);
    history.replaceState(null, "", next.size ? `?${next}` : location.pathname);
    carryToBuild(query, d.subjectName);
  };

  form.addEventListener("input", apply);
  form.addEventListener("submit", (e) => e.preventDefault());
  for (const b of bandButtons) b.addEventListener("click", () => ((band = b.dataset.band), apply()));
  for (const b of seriesButtons) b.addEventListener("click", () => ((series = series === b.dataset.seriesFilter ? "" : b.dataset.seriesFilter), apply()));
  apply();
}
