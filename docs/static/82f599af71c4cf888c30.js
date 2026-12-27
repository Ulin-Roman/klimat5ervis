(() => {
  "use strict";

  const results = document.querySelector("#main .layout > section");
  const grid = results?.querySelector(":scope > .grid");
  const toolbar = results?.querySelector(":scope > .toolbar");
  if (!grid || !toolbar) return;

  const savedView = "klimat-catalog-view";
  const controls = document.createElement("div");
  controls.className = "ks-catalog-views";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Вид каталога");
  const buttons = [
    ["grid", "Плитка", "M2 2h6v6H2zM10 2h6v6h-6zM2 10h6v6H2zM10 10h6v6h-6z"],
    ["list", "Список", "M2 3h14v3H2zM2 8h14v3H2zM2 13h14v3H2z"]
  ].map(([view, label, pathData]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.view = view;
    button.setAttribute("aria-label", label);
    button.title = label;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 18 18");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", pathData);
    svg.append(path);
    button.append(svg);
    controls.append(button);
    return button;
  });

  function setView(view) {
    grid.dataset.ksView = view;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.view === view));
    }
  }

  let view = window.matchMedia("(max-width: 760px)").matches ? "grid" : "list";
  try {
    const preference = localStorage.getItem(savedView);
    if (preference === "grid" || preference === "list") view = preference;
  } catch (_) {}
  setView(view);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      setView(button.dataset.view);
      try { localStorage.setItem(savedView, button.dataset.view); } catch (_) {}
    });
  }

  const filters = document.getElementById("catalog-filter-form");
  const sort = filters?.querySelector('select[name="sort"]');
  const label = sort?.closest("label.field");
  if (filters && label) {
    const sortLabel = label.querySelector("span");
    if (sortLabel) sortLabel.textContent = "Сортировка";
    sort.setAttribute("form", filters.id);
    sort.setAttribute("aria-label", "Сортировка товаров");
    label.className = "ks-catalog-sort";
    toolbar.append(label);
    sort.addEventListener("change", () => filters.requestSubmit());
  }
  toolbar.append(controls);
})();