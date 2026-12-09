// The page of a series: the filter by grade and the mark for the app the learner comes from (?from=<app id>), to which the
// page scrolls. Nothing is stored. Without this script the whole list stands, in order, nothing is marked and the page
// starts at the top.
(() => {
  const items = [...document.querySelectorAll("[data-series-app]")];
  const from = new URLSearchParams(location.search).get("from");

  const origin = items.find((item) => item.getAttribute("data-series-app") === from);
  if (origin) {
    origin.classList.add("series-from-here");
    origin.querySelector(".series-from")?.removeAttribute("hidden");
    origin.setAttribute("aria-current", "true");
  }

  // Scroll to the app the learner comes from, so that the app before it is still in view. The focus stays where it is:
  // whoever comes by keyboard or screen reader starts at the top. Not smooth when the person asked for less motion.
  const scrollToOrigin = () => {
    if (!origin) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    origin.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  };

  const filter = document.querySelector("[data-series-filter]");
  if (!filter) return scrollToOrigin();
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
  // after the filter has taken its room, so that the position is the one the learner sees
  scrollToOrigin();
})();
