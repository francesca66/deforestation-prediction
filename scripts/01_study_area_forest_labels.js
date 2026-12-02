// =============================================================================
// 01 – Study area, forest mask and labels
// -----------------------------------------------------------------------------
// Purpose : Define the study area (Suceava county, Romania) and the set of
//           pixels that were forest in 2018 (the "population at risk").
//           Next step: add the loss label for 2019–2023.
// Data    : FAO GAUL 2015 level 1 (administrative boundaries)
//           Hansen Global Forest Change v1.12 (2000–2024)
// Decisions: D2 (study area), D3 (forest in 2018) – see docs/decisions.md
// Run in  : Google Earth Engine Code Editor
// =============================================================================


// --- 1. Data --------------------------------------------------------------------

var gaul   = ee.FeatureCollection('FAO/GAUL/2015/level1');
var hansen = ee.Image('UMD/hansen/global_forest_change_2024_v1_12');


// --- 2. Study area: Suceava county (D2) ----------------------------------------

// ADM1_NAME = county name; the match is case-sensitive
var suceava = gaul.filter(ee.Filter.eq('ADM1_NAME', 'Suceava'));

print('Suceava (should be 1 element):', suceava);
Map.centerObject(suceava);
Map.addLayer(suceava, {}, 'Suceava boundary', false);   // false = hidden by default


// --- 3. Hansen bands -----------------------------------------------------------

// Tree cover in 2000, in percent (0–100)
var treecover = hansen.select('treecover2000');

// Year of loss: 1–24 = 2001–2024.
// Hansen stores "no loss" as MASKED, not 0. Masked pixels stay masked in any
// calculation, so unmask(0) turns "no loss" into a real 0.
var lossyear = hansen.select('lossyear').unmask(0);


// --- 4. Forest in 2018 = population at risk (D3) -------------------------------

// Condition A: enough trees in 2000 (1 where cover >= 30 %, else 0)
var enoughTrees = treecover.gte(30);

// Condition B: not cleared before 2019 (never lost, or lost in 2019 or later)
var notLostBefore2019 = lossyear.eq(0).or(lossyear.gte(19));

// Forest in 2018 = A AND B, cut to the county.
// Keeps its 0s and 1s so it can be used as a mask later.
var forest2018 = enoughTrees.and(notLostBefore2019).clip(suceava);


// --- 5. Map layers (for visual checks only) --------------------------------------

// All loss 2001–2024: yellow = early, red = recent (hidden by default)
Map.addLayer(lossyear.clip(suceava).selfMask(),
             {min: 1, max: 24, palette: ['yellow', 'red']},
             'Loss year 2001–2024', false);

// Forest in 2018: selfMask() hides the 0s for display only
Map.addLayer(forest2018.selfMask(), {palette: ['purple']}, 'Forest 2018');

