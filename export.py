import json
from scipy.io import loadmat

CELLS = ["B0005", "B0006", "B0007", "B0018"]
summary = {}

for cell in CELLS:
    cycles = loadmat(f"data/{cell}.mat", simplify_cells=True)[cell]["cycle"]
    discharges = [c for c in cycles if c["type"] == "discharge"]

    rows = []
    curves = []
    for number, c in enumerate(discharges, start=1):
        d = c["data"]
        rows.append({"cycle": number, "capacity": float(d["Capacity"])})
        curves.append({"cycle": number, "time": d["Time"].tolist(), "voltage": d["Voltage_measured"].tolist()})
    summary[cell] = rows
    with open(f"data/{cell}.json", "w") as f:
        json.dump(curves, f)
    print(cell, len(rows))

with open("data/summary.json", "w") as f:
    json.dump(summary, f)
