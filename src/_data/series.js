// The series of apps for the pages (lernapps/apps#1299): each series in its derived order (lib/series.js), the page of a
// series per language (src/series.njk), what an app's page and card say of its series, and the file an explainer reads at
// /apps/next/<id>.json (src/next.njk; docs/series-contract.md).
import MarkdownIt from "markdown-it";
import { loadMap, neighbours } from "../../lib/map.js";
import { GRADE_BANDS } from "../../schemas/map.js";
import { arrange } from "../../lib/series.js";
import catalog from "./catalog.js";
import languages from "./languages.js";
import site from "./site.js";

const tx = (text, lang) => (typeof text === "string" ? text : (text[lang] ?? text.de ?? text.en));

/** The competencies an app practises, as lib/map.js coverage counts them (a recap page's are not among them). */
const competenciesOf = (app) => [...new Set([...(app.competencies ?? []), ...(app.pages ?? []).flatMap((p) => p.competencies ?? [])])];

/**
 * Markdown to HTML for the concept of a series: no HTML of its own (html: false), no images, and the headings one level
 * below the page's: a `#` becomes an h2.
 */
function renderer() {
  const md = new MarkdownIt({ html: false, linkify: false });
  md.disable("image");
  md.core.ruler.push("heading-levels", (state) => {
    for (const token of state.tokens) {
      if (token.type === "heading_open" || token.type === "heading_close") token.tag = `h${Math.min(6, Number(token.tag.slice(1)) + 1)}`;
    }
  });
  return (text) => md.render(text);
}

/** "5–8", or "7" for a single grade. */
const gradesOf = (grades) => {
  const g = [...grades].sort((a, b) => a - b);
  return g[0] === g[g.length - 1] ? String(g[0]) : `${g[0]}–${g[g.length - 1]}`;
};

export default async function () {
  const { apps, series: all } = await catalog();
  const subjects = loadMap();
  const render = renderer();
  const byId = new Map(apps.map((a) => [a.id, a]));
  const start = (app) => app.url;
  const named = (app) => ({ title: app.title, grades: gradesOf(app.grades), url: start(app) });
  const seriesUrl = (id, from) => `${site.origin}/apps/series/${id}/${from ? `?from=${from}` : ""}`;

  // Per subject: the competencies each of its apps practises, for the neighbours of an app without a series.
  const bySubject = new Map(subjects.map((s) => [s.id, new Map()]));
  for (const app of apps) bySubject.get(app.subjectId)?.set(app.id, competenciesOf(app));

  const list = [];
  const byApp = {};
  for (const s of all.values()) {
    const subject = subjects.find((x) => x.id === s.subject);
    const members = apps.filter((a) => a.seriesId === s.id).map((a) => ({ id: a.id, title: a.title, competencies: competenciesOf(a) }));
    const arranged = arrange(subject, members, s.order);
    if (arranged.cycle) throw new Error(`series/${s.id}.yaml: the apps ${arranged.cycle.join(", ")} build on each other in a circle; no order can be derived`);
    const ordered = arranged.order.map((id) => {
      const app = byId.get(id);
      const own = competenciesOf(app).filter((c) => subject.competencies.has(c));
      const band = own.length ? GRADE_BANDS[Math.min(...own.map((c) => GRADE_BANDS.indexOf(subject.competencies.get(c).gradeBand)))] : undefined;
      return { app, index: arranged.index.get(id), band };
    });
    // The list by grade band: a run of apps with the same earliest band is a group, the order stays the derived one.
    const groups = [];
    for (const item of ordered) {
      if (!groups.length || groups[groups.length - 1].band !== item.band) groups.push({ band: item.band, items: [] });
      groups[groups.length - 1].items.push(item);
    }
    // The concept per language as HTML, and the lang attribute of a text that falls back to another language.
    const concept = {};
    const conceptLang = {};
    if (s.concept) {
      for (const l of languages) {
        concept[l.code] = render(tx(s.concept, l.code));
        const own = typeof s.concept === "string" ? l.code === "de" : s.concept[l.code] !== undefined;
        conceptLang[l.code] = own ? "" : ` lang="${typeof s.concept === "string" || s.concept.de !== undefined ? "de" : "en"}"`;
      }
    }
    list.push({ ...s, subjectId: s.subject, count: ordered.length, ordered, groups, concept, conceptLang, hasConcept: Boolean(s.concept) });
    for (const item of ordered) {
      const successors = arranged.next.get(item.app.id);
      byApp[item.app.id] = {
        series: s.id,
        title: s.title,
        index: item.index,
        of: ordered.length,
        next: successors.map((n) => byId.get(n.app)),
        before: arranged.before.get(item.app.id).map((n) => byId.get(n.app)),
      };
    }
  }

  // The file an explainer reads: the successors in the series, or for an app without one the neighbours of its subject.
  const nextFiles = apps.map((app) => {
    const mine = byApp[app.id];
    if (mine) {
      return {
        id: app.id,
        data: {
          format: 1,
          series: { title: mine.title, url: seriesUrl(mine.series, app.id), index: mine.index, of: mine.of },
          next: mine.next.map(named),
          before: mine.before.map((a) => ({ title: a.title, url: start(a) })),
        },
      };
    }
    const subject = subjects.find((x) => x.id === app.subjectId);
    const around = subject ? neighbours(subject, bySubject.get(app.subjectId), app.id) : { before: [], after: [] };
    return {
      id: app.id,
      data: {
        format: 1,
        next: around.after.map((n) => named(byId.get(n.app))),
        before: around.before.map((n) => ({ title: byId.get(n.app).title, url: start(byId.get(n.app)) })),
      },
    };
  });

  const pages = list.flatMap((item) => languages.map((l) => ({ series: item, l })));
  return { list, byApp, nextFiles, pages };
}
