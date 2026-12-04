# Battery ageing dashboard

Capacity fade and discharge curves for NASA cells B0005, B0006, B0007, B0018.

## Run
Needs the .mat files in data/.

    py export.py
    py -m http.server 8000

## What I found
- First cycle below 1.4 Ah: B0018 97, B0006 109, B0005 125, B0007 not reached
- Some cells climb back above 1.4 Ah, so "first crossing" is a fragile definition
- Min-max downsampling (50 buckets) keeps extremes with far fewer points

## What I don't understand yet
- Why capacity jumps up at some cycles

Data: B. Saha and K. Goebel, "Battery Data Set",
NASA Ames Prognostics Data Repository.
