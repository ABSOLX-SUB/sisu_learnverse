# BST 3D practicals · progress

Branch `feat/bst-3d`. One practical per "next", in the order returned by `inZone(zone)`.
Each bench is registered in `benches.js` (id, job) and `bench-open.js` (launcher), and opens
from the 3D button on its workshop job row or from `?play=<id>#game/biosystems`.

| Workshop | Job ID | Code | Practical | Bench id | Status |
| --- | --- | --- | --- | --- | --- |
| 01 Soil & Weather | 1 | 01 | Crop suitability from soil pH and EC (G12, p. 55) | `bst-ph-ec` | Built and browser-tested locally |
| 01 Soil & Weather | 2 | 02 | Measure soil pH with a meter (G12, p. 56) | `bst-ph-meter` | Built and browser-tested locally |
| 01 Soil & Weather | 3 | 03 | Moist and dry soil colours, Munsell chart (G12, p. 57) | `bst-munsell` | Built and browser-tested locally |
| 01 Soil & Weather | 4 | 04 | Soil particle density (G12, p. 58) | `bst-density` | Built and browser-tested locally |
| 02 Land Surveying | 5 | 05 | Gradient between two points with a level (G12, p. 59) | `bst-level` | Built and browser-tested locally |
| 02 Land Surveying | 6 | 06 | Land area from a chain survey (G12, p. 60) | `bst-chain` | Built and browser-tested locally |
| 02 Land Surveying | 7 | 07 | Reduced levels at several survey points (G12, p. 61) | `bst-rl` | Built and browser-tested locally |
| 03 Water Quality | 8 | 08 | Compare pH, temperature and salinity across water samples (G12, p. 62) | `bst-water` | Built and browser-tested locally |
| 03 Water Quality | 9 | 09 | Determine water pH (G12, p. 63) | `bst-water-ph` | Built and browser-tested locally |
| 03 Water Quality | 10 | 10 | Clarify a turbid water sample (G12, p. 64) | `bst-clarify` | Built and browser-tested locally |
| 04 Plant Propagation | 11 | 11 | Demonstrate air layering (G12, p. 65) | `bst-air-layer` | Built and browser-tested locally |
| 04 Plant Propagation | 12 | 12 | Plant tissue culture and explant preparation (G12, p. 66) | `bst-tissue` | Built and browser-tested locally |
| 04 Plant Propagation | 13 | 13 | Bud grafting (G12, p. 67) | `bst-bud-graft` | Built and browser-tested locally |
| 04 Plant Propagation | 14 | 14 | Cleft grafting (G12, p. 68) | `bst-cleft-graft` | Built and browser-tested locally |
| 04 Plant Propagation | 15 | 15 | Paper nursery pot (G12, p. 69) | `bst-paper-pot` | Built and browser-tested locally |
| 04 Plant Propagation | 16 | 16 | Polythene nursery bag (G12, p. 70) | `bst-nursery-bag` | Built and browser-tested locally |
| 04 Plant Propagation | 17 | 33 | Sponge nurseries and seedling trays (G12, p. 88) | `bst-seed-trays` | Built and browser-tested locally |
| 05 Aquaculture | 18 | 17 | Aquarium set-up (G12, p. 70) | `bst-aquarium` | Built and browser-tested locally |
| 05 Aquaculture | 19 | 18 | Fish feed mix (G12, p. 71) | `bst-feed-mix` | Built and browser-tested locally |
| 05 Aquaculture | 20 | 19 | Live feed movement (G12, p. 73) | `bst-live-feed` | Built and browser-tested locally |
| 05 Aquaculture | 21 | 20 | Aquatic plant packing (G12, p. 74) | `bst-plant-packs` | Built and browser-tested locally |
| 06 Poultry | 22 | 21 | Egg incubator (G12, p. 74) | `bst-incubator` | Built and browser-tested locally |
| 06 Poultry | 23 | 22 | Floor brooder (G12, p. 75) | `bst-brooder` | Built and browser-tested locally |
| 07 Food Technology | 24 | 23 | Milk acidity (G12, p. 76) | `bst-milk-acidity` | Built and browser-tested locally |
| 07 Food Technology | 25 | 24 | Milk density (G12, p. 77) | `bst-milk-density` | Built and browser-tested locally |
| 07 Food Technology | 26 | 25 | Juice quality records (G12, p. 78) | `bst-juice-records` | Built and browser-tested locally |
| 07 Food Technology | 27 | 26 | Cabbage pH graph (G12, p. 79) | `bst-cabbage-ph` | Built and browser-tested locally |
| 07 Food Technology | 28 | 27 | Blanching vegetables (G12, p. 81) | `bst-blanching` | Built and browser-tested locally |
| 07 Food Technology | 29 | 28 | Pasteurisation graph (G12, p. 82) | `bst-pasteur-graph` | Built and browser-tested locally |
| 07 Food Technology | 30 | 29 | Food label (G12, p. 83) | `bst-food-label` | Built and browser-tested locally |
| 07 Food Technology | 31 | 30 | Food sample records (G12, p. 84) | `bst-powder-records` | Built and browser-tested locally |
| 08 Post-harvest quality | - | 31 | Harvest maturity (G12, p. 85) | `bst-harvest-maturity` | Built and browser-tested locally |
| 08 Post-harvest quality | - | 32 | Mango refractometer (G12, p. 86) | `bst-refractometer` | Built and browser-tested locally |
| 08 Post-harvest quality | - | 38 | Papaya latex and aloe gel (G13, p. 93) | `bst-latex-gel` | Built and browser-tested locally |
| 09 Irrigation and spraying | - | 34 | Centrifugal pump (G13, p. 89) | `bst-centrifugal-pump` | Built and browser-tested locally |
| 09 Irrigation and spraying | - | 35 | Drip line (G13, p. 90) | `bst-drip-line` | Built and browser-tested locally |
| 10 Farm machinery | - | 36 | Piston and crankshaft (G13, p. 91) | `bst-piston-crank` | Built and browser-tested locally |
| 09 Irrigation and spraying | - | 37 | Knapsack sprayer (G13, p. 92) | `bst-knapsack-sprayer` | Built and browser-tested locally |
| 11 Electronics and automation | - | 39 | Series LED circuit (G13, p. 94) | `bst-series-led` | Built and browser-tested locally |
| 11 Electronics and automation | - | 40 | Parallel LED branches (G13, p. 95) | `bst-parallel-led` | Built and browser-tested locally |
| 11 Electronics and automation | - | 41 | Automatic irrigation (G13, p. 96) | `bst-auto-irrigation` | Built and browser-tested locally |
| 12 Floriculture and landscaping | - | 42 | Pot an orchid (G13, p. 97) | `bst-orchid-pot` | Built and browser-tested locally |
| 12 Floriculture and landscaping | - | 43 | Cut foliage (G13, p. 98) | `bst-cut-foliage` | Built and browser-tested locally |
| 12 Floriculture and landscaping | - | 44 | Pack anthuriums (G13, p. 99) | `bst-anthurium-pack` | Built and browser-tested locally |
| 12 Floriculture and landscaping | - | 45 | Table centrepiece (G13, p. 100) | `bst-centrepiece` | Built and browser-tested locally |
| 12 Floriculture and landscaping | - | 46 | Home garden plan (G13, p. 101) | `bst-home-garden` | Built and browser-tested locally |

Pattern for a new bench: `<name>-state.js` (pure state and scoring inputs), `<name>-model.js`
(three.js bench built on `../et/bench-studio.js`), `<name>-diagram.js` (SVG fallback and results
sheet), `<name>.js` (controller on `lab-panel.js`), `<name>.css`, and `bst-<name>.test.js`.
Stars go through `award()` in `course.js`. The weather exercise stays separate from job 1.
