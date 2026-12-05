# Battery ageing dashboard

Live demo: https://ammarbit.github.io/battery-dashboard/

Capacity fade and discharge curves for NASA cells B0005, B0006, B0007, B0018.
<img width="2544" height="1304" alt="image" src="https://github.com/user-attachments/assets/d4f69e2c-09d4-4e2d-8a2f-7e5052d8fc64" />

https://data.nasa.gov/dataset/li-ion-battery-aging-datasets

## Run

## Run

```
pip install scipy
py export.py
py -m http.server 8000
```

`export.py` needs the .mat files from the NASA dataset in `data/`.

## What I found
- First cycle below 1.4 Ah: B0018 97, B0006 109, B0005 125, B0007 not reached
- Some cells climb back above 1.4 Ah, so "first crossing" is a fragile definition
- Min-max downsampling (50 buckets) keeps extremes with far fewer points

## What I don't understand yet
- Why capacity jumps up at some cycles

Data: B. Saha and K. Goebel, "Battery Data Set",
NASA Ames Prognostics Data Repository.
