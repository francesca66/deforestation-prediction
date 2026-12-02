## D1 – Model lineup (2026-12-01)
Choice: Logistic regression (baseline), Random Forest (main model), gradient boosting (optional extension)
Alternatives: SVM, neural networks / CNNs
Why: the data is tabular (one row per grid cell, features as columns); RF handles mixed units and non-linear
effects without preprocessing, and its feature importance speaks to the research question; LR shows how much
non-linearity adds; boosting is the natural stronger tree model if time allows. CNNs need raw image patches and
far more data/compute, which doesn't fit the tabular design; SVMs need scaled features and scale poorly to large data.


## D2 – Study area: Suceava county (2026-12-01)
Choice: Suceava county, boundary from FAO GAUL level 1
Alternatives: Maramureș, Harghita, whole Carpathians
Why: high logging activity → enough loss examples; mountains + lowland → terrain variety; manageable size

## D3 – Population at risk: forest in 2018 (2026-12-01)
Choice: a pixel is included only if it was forest at the start of the prediction period:
treecover2000 >= 30% AND (lossyear == 0 OR lossyear >= 19), i.e. not already cleared in 2001–2018
Alternatives: all pixels in the county; 10% tree-cover threshold (FAO definition); 50% threshold
Why: the model should answer "will this forest pixel lose its trees in 2019–2023?", which only makes sense
where forest still stood in 2018. Including farmland, towns or earlier clearcuts would let the model learn
trivial patterns. 30% is a common threshold in Hansen-based studies; 10% would count sparse shrubland as forest.
Depends on: study period (features from 2018, labels 2019–2023), to be logged as its own decision.
Limitation: forest that regrew after 2000 is not counted, since Hansen tree cover is only given for 2000.
