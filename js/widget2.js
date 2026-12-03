import { el } from "./utils.js";

const rowsData = [
  {
    id: 1,
    fio: "Фамилия Имя Отчество",
    role: "Наименование должности",
    module: "Наименование модуля",
    mbo: 95,
    di: 32,
    score: 840,
  },
  {
    id: 2,
    fio: "Смирнов Александр Викторович",
    role: "Руководитель направления",
    module: "Управление проектами",
    mbo: 88,
    di: 91,
    score: 920,
    active: true,
  },
  {
    id: 3,
    fio: "Кузнецова Елена Сергеевна",
    role: "Ведущий аналитик",
    module: "Бизнес-анализ и KPI",
    mbo: 64,
    di: 85,
    score: 760,
  },
  {
    id: 4,
    fio: "Попов Дмитрий Андреевич",
    role: "Системный архитектор",
    module: "Проектирование API",
    mbo: 92,
    di: 58,
    score: 890,
  },
  {
    id: 5,
    fio: "Васильева Мария Олеговна",
    role: "Продуктовый менеджер",
    module: "Развитие продукта",
    mbo: 81,
    di: 89,
    score: 815,
  },
  {
    id: 6,
    fio: "Новиков Артём Игоревич",
    role: "Старший разработчик",
    module: "Высоконагруженные сервисы",
    mbo: 90,
    di: 62,
    score: 870,
  },
  {
    id: 7,
    fio: "Морозова Анна Павловна",
    role: "Дизайнер интерфейсов",
    module: "Дизайн-система UI",
    mbo: 45,
    di: 79,
    score: 690,
  },
];

const createSortIcon = () => {
  const ns = "http://w3.org";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 12 12");
  svg.classList.add("w2-sort-icon");

  const path = document.createElementNS(ns, "path");
  path.setAttribute(
    "d",
    "M3.5 1.5L1 4h2v5h1V4h2L3.5 1.5zm5 9L11 8H9V3H8v5H6l2.5 2.5z",
  );
  svg.append(path);
  return svg;
};

const formatMetric = (val) =>
  String(val)
    .padStart(4, "0")
    .replace(/^(\d)(\d{3})$/, "$1 $2");
const getColorClass = (val) =>
  val >= 80 ? "w2-green" : val >= 50 ? "w2-orange" : "w2-red";

export function initWidget2(containerId = "widget2") {
  const root = document.getElementById(containerId);
  if (!root) return;

  let activeId = rowsData.find((r) => r.active)?.id ?? rowsData[1].id;
  let sort = { key: null, dir: null };

  const body = el("div", "w2-body");
  const header = el(
    "div",
    "w2-header w2-cols",
    "",
    el("div", "", "ФИО"),
    el("div", "", "Должность"),
    el("div", "", "Модуль"),
  );

  const sortableCols = [
    { key: "mbo", label: "% МВО" },
    { key: "di", label: "% ДИ" },
    { key: "score", label: "Балл" },
  ];

  const sortHeaders = sortableCols.map(({ key, label }) => {
    const th = el(
      "div",
      "w2-th--sort",
      "",
      el("span", "", label),
      createSortIcon(),
    );
    th.dataset.sort = key;
    header.append(th);
    return th;
  });

  const renderRows = () => {
    const list = sort.key
      ? [...rowsData].sort((a, b) =>
          sort.dir === "asc"
            ? a[sort.key] - b[sort.key]
            : b[sort.key] - a[sort.key],
        )
      : rowsData;

    const nodes = list.map((row) => {
      const rowEl = el(
        "div",
        `w2-row w2-cols${row.id === activeId ? " w2-row--active" : ""}`,
        "",
        el("div", "", row.fio),
        el("div", "", row.role),
        el("div", "", row.module),
        el("div", `w2-num ${getColorClass(row.mbo)}`, formatMetric(row.mbo)),
        el("div", `w2-num ${getColorClass(row.di)}`, formatMetric(row.di)),
        el("div", "w2-num", formatMetric(row.score)),
      );
      rowEl.dataset.id = String(row.id);
      return rowEl;
    });

    body.replaceChildren(...nodes);
  };

  header.addEventListener("click", (e) => {
    const th = e.target.closest("[data-sort]");
    if (!th) return;

    const key = th.dataset.sort;
    sort =
      sort.key !== key
        ? { key, dir: "desc" }
        : sort.dir === "desc"
          ? { key, dir: "asc" }
          : { key: null, dir: null };

    sortHeaders.forEach((h) =>
      h.classList.toggle("w2-th--active", h.dataset.sort === sort.key),
    );
    renderRows();
  });

  body.addEventListener("click", (e) => {
    const rowEl = e.target.closest(".w2-row");
    if (!rowEl) return;

    activeId = Number(rowEl.dataset.id);
    body.querySelector(".w2-row--active")?.classList.remove("w2-row--active");
    rowEl.classList.add("w2-row--active");
  });

  renderRows();
  root.replaceChildren(
    el(
      "section",
      "widget-card",
      "",
      el("h2", "widget-title", "Классическая таблица"),
      header,
      body,
    ),
  );
}
