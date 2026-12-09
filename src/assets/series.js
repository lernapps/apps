// The page of a series: marks the app the learner comes from (?from=<app id>). Nothing is stored; the page is complete without.
(() => {
  const from = new URLSearchParams(location.search).get("from");
  if (!from) return;
  for (const item of document.querySelectorAll("[data-series-app]")) {
    if (item.getAttribute("data-series-app") !== from) continue;
    item.classList.add("series-from-here");
    item.querySelector(".series-from")?.removeAttribute("hidden");
    item.setAttribute("aria-current", "true");
  }
})();
