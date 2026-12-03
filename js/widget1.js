import { el } from "./utils.js";

const progressData = [
  { id: 1, label: "Наименование 1", current: 42, total: 100 },
  { id: 2, label: "Наименование 2", current: 86, total: 100 },
  { id: 3, label: "Наименование 3", current: 56, total: 100 },
  { id: 4, label: "Наименование 4", current: 78, total: 100 },
  { id: 5, label: "Наименование 5", current: 87, total: 100 },
  { id: 6, label: "Наименование 6", current: 145, total: 300, active: true },
  { id: 7, label: "Наименование 7", current: 78, total: 100 },
  { id: 8, label: "Наименование 8", current: 18, total: 100 },
];

export function initWidget1(containerId = "widget1") {
  const root = document.getElementById(containerId);
  if (!root) return;

  const grid = el("div", "w1-grid");

  progressData.forEach((item) => {
    const percent = Math.round((item.current / item.total) * 100);
    const fill = el("div", "w1-fill");
    fill.style.height = `${percent}%`;

    const col = el(
      "div",
      `w1-item${item.active ? " w1-item--active" : ""}`,
      "",
      el(
        "div",
        "w1-value",
        item.active ? `${item.current} / ${item.total}` : `${percent}%`,
      ),
      el("div", "w1-track", "", fill),
      el("div", "w1-label", item.label),
    );

    col.dataset.percent = `${percent}%`;
    col.dataset.fraction = `${item.current} / ${item.total}`;
    grid.append(col);
  });

  grid.addEventListener("click", (e) => {
    const clicked = e.target.closest(".w1-item");
    if (!clicked || clicked.classList.contains("w1-item--active")) return;

    const prev = grid.querySelector(".w1-item--active");
    if (prev) {
      prev.classList.remove("w1-item--active");
      prev.querySelector(".w1-value").textContent = prev.dataset.percent;
    }

    clicked.classList.add("w1-item--active");
    clicked.querySelector(".w1-value").textContent = clicked.dataset.fraction;
  });

  root.replaceChildren(
    el(
      "section",
      "widget-card",
      "",
      el("h2", "widget-title", "Прогрессбары"),
      grid,
    ),
  );
}
