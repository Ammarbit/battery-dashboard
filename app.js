const EOL = 1.4;
const CUTOFF = { B0005: 2.7, B0006: 2.5, B0007: 2.2, B0018: 2.5 };
const COLORS = { B0005: "#2f9ee8", B0006: "#ff5c7c", B0007: "#ff9a36", B0018: "#e6b800" };

async function main() {
  const summary = await (await fetch("data/summary.json")).json();

  const datasets = Object.entries(summary).map(([cell, rows]) => ({
    label: cell,
    data: rows.map(r => ({ x: r.cycle, y: r.capacity })),
    borderColor: COLORS[cell],
    pointRadius: 1
  }));

  datasets.push({
    label: "End of life (1.4 Ah)",
    data: [{ x: 1, y: EOL }, { x: 168, y: EOL }],
    borderColor: "black",
    borderDash: [6, 6],
    pointRadius: 0
  });

  const chart = new Chart(document.getElementById("capacity"), {
    type: "line",
    data: { datasets },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { type: "linear", title: { display: true, text: "Discharge cycle" } },
        y: { title: { display: true, text: "Capacity (Ah)" } }
      }
    }
  });

  Object.entries(summary).forEach(([cell, rows], i) => {
    const first = rows.find(r => r.capacity < EOL);
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = true;
    box.onchange = () => {
      chart.setDatasetVisibility(i, box.checked);
      chart.update();
    };
    label.append(box, ` ${cell} (cutoff ${CUTOFF[cell]} V, below 1.4 Ah: ${first ? "cycle " + first.cycle : "not reached"})`);
    label.style.display = "block";
    document.getElementById("filters").append(label);
  });
}

main();
function downsample(points, buckets) {
  if (points.length <= buckets * 2) return points;
  const size = points.length / buckets;
  const result = [];
  for (let i = 0; i < buckets; i++) {
    const part = points.slice(Math.floor(i * size), Math.floor((i + 1) * size));
    let min = part[0], max = part[0];
    for (const p of part) {
      if (p.y < min.y) min = p;
      if (p.y > max.y) max = p;
    }
    if (min === max) result.push(min);
    else result.push(...[min, max].sort((a, b) => a.x - b.x));
  }
  return result;
}

let selected = null;
let curveChart = null;

function drawCurve() {
  if (!selected) return;
  const raw = selected.curve.time.map((t, i) => ({ x: t, y: selected.curve.voltage[i] }));
  const shown = document.getElementById("small").checked ? downsample(raw, 50) : raw;
  document.getElementById("curve-title").textContent =
    `${selected.cell}, cycle ${selected.curve.cycle}: showing ${shown.length} of ${raw.length} points`;
  if (curveChart) curveChart.destroy();
  curveChart = new Chart(document.getElementById("curve"), {
    type: "line",
    data: { datasets: [{ label: "Voltage (V)", data: shown, pointRadius: 1 }] },
    options: {
      maintainAspectRatio: false,
      scales: { x: { type: "linear", title: { display: true, text: "Time (s)" } } }
    }
  });
}

document.getElementById("capacity").addEventListener("click", async event => {
  const chart = Chart.getChart("capacity");
  const [hit] = chart.getElementsAtEventForMode(event, "nearest", { intersect: false }, true);
  if (!hit) return;
  const dataset = chart.data.datasets[hit.datasetIndex];
  const cell = dataset.label;
  if (!cell.startsWith("B")) return;
  const curves = await (await fetch(`data/${cell}.json`)).json();
  selected = { cell, curve: curves.find(c => c.cycle === dataset.data[hit.index].x) };
  drawCurve();
});

document.getElementById("small").addEventListener("change", drawCurve);