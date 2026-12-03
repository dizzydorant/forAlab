import { el, formatSpaceNum } from "./utils.js";

const seriesValues = [
  1100, 960, 1650, 1980, 2550, 1850, 580, 1480, 1580, 2060, 2150, 2850, 2320,
  1380, 1780, 1280, 1860, 1280, 1150, 820,
];

const categories = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
];

export function initWidget3(containerId = "widget3") {
  const root = document.getElementById(containerId);
  if (!root || typeof window.Highcharts === "undefined") return;

  const chartBox = el("div", "w3-chart");
  const legendBtn = el(
    "div",
    "w3-legend",
    "",
    el("span", "w3-legend-dot"),
    el("span", "", "Легенда"),
  );

  root.replaceChildren(
    el(
      "section",
      "widget-card",
      "",
      el("h2", "widget-title", "График с закрашиванием"),
      chartBox,
      legendBtn,
    ),
  );

  const maxVal = Math.max(...seriesValues);
  const points = seriesValues.map((y) =>
    y === maxVal
      ? {
          y,
          marker: {
            enabled: true,
            radius: 5,
            fillColor: "#009df7",
            lineColor: "#ffffff",
            lineWidth: 2,
          },
          dataLabels: {
            enabled: true,
            formatter: () => formatSpaceNum(y),
            y: -10,
            style: {
              fontSize: "15px",
              fontWeight: "600",
              color: "#1a1f25",
              textOutline: "none",
            },
          },
        }
      : { y },
  );

  const chart = window.Highcharts.chart(chartBox, {
    chart: {
      type: "area",
      backgroundColor: "transparent",
      style: { fontFamily: "inherit" },
      spacing: [24, 10, 10, 0],
    },
    title: { text: null },
    credits: { enabled: false },
    legend: { enabled: false },
    xAxis: {
      categories,
      lineColor: "#eef1f5",
      tickLength: 0,
      gridLineWidth: 1,
      gridLineColor: "#f2f4f7",
      labels: { style: { color: "#2b3139", fontSize: "12px" } },
    },
    yAxis: {
      title: { text: null },
      min: 0,
      max: 4000,
      tickInterval: 800,
      gridLineColor: "#f2f4f7",
      labels: {
        formatter() {
          return formatSpaceNum(this.value);
        },
        style: { color: "#2b3139", fontSize: "12px" },
      },
    },
    tooltip: {
      backgroundColor: "#1a1f25",
      borderWidth: 0,
      borderRadius: 8,
      style: { color: "#ffffff", fontSize: "13px" },
      formatter() {
        return `Точка ${this.x}: ${formatSpaceNum(this.y)}`;
      },
    },
    plotOptions: {
      area: {
        lineColor: "#009df7",
        lineWidth: 2.5,
        marker: {
          enabled: false,
          states: {
            hover: {
              enabled: true,
              radius: 5,
              fillColor: "#009df7",
              lineColor: "#ffffff",
              lineWidth: 2,
            },
          },
        },
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, "rgba(0, 157, 247, 0.35)"],
            [1, "rgba(0, 157, 247, 0.02)"],
          ],
        },
      },
    },
    series: [{ name: "Легенда", data: points }],
  });

  legendBtn.addEventListener("click", () => {
    const series = chart.series[0];
    series.setVisible(!series.visible);
    legendBtn.classList.toggle("w3-legend--hidden", !series.visible);
  });
}
