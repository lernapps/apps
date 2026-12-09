// The page of a series: the filter by grade and the mark for the app the learner comes from (?from=<app id>). Nothing is
// stored. Without this script the whole list stands, in order, and nothing is marked.
(() => {
  const items = [...document.querySelectorAll("[data-series-app]")];
  const from = new URLSearchParams(location.search).get("from");

  for (const item of items) {
    if (item.getAttribute("data-series-app") !== from) continue;
    item.classList.add("series-from-here");
    item.querySelector(".series-from")?.removeAttribute("hidden");
    item.setAttribute("aria-current", "true");
  }

  const filter = document.querySelector("[data-series-filter]");
  if (!filter) return;
  const buttons = [...filter.querySelectorAll("button[data-band]")];
  const count = filter.querySelector("[data-series-count]");
  const text = filter.getAttribute("data-count-text") || "%1 / %2";
  const apply = (band) => {
    let shown = 0;
    for (const item of items) {
      // the numbers stay as they are; the app the learner comes from stays visible
      const show = !band || item.getAttribute("data-bands").split(" ").includes(band) || item.getAttribute("data-series-app") === from;
      item.hidden = !show;
      if (show) shown++;
    }
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.getAttribute("data-band") === band));
    if (count) count.textContent = text.replace("%1", shown).replace("%2", items.length);
  };
  for (const b of buttons) b.addEventListener("click", () => apply(b.getAttribute("data-band")));
  filter.removeAttribute("hidden");
  apply("");
})();
