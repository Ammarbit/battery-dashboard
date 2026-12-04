from scipy.io import loadmat

cycles = loadmat("data/B0005.mat", simplify_cells=True)["B0005"]["cycle"]
d = [c for c in cycles if c["type"] == "discharge"]
print(len(d), d[0]["data"]["Capacity"], d[-1]["data"]["Capacity"])