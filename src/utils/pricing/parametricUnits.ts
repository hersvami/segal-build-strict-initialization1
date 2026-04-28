/* ─── Segal Build — Parametric Unit Library ─────────────────────────────────── * Rawlinsons 2025 methodology rates — labour + materials per unit, ex GST. * All rates are EDITABLE DEFAULTS — verify against current Rawlinsons edition * or supplier quotes before issuing to clients. * ─────────────────────────────────────────────────────────────────────────── */
export type PhaseKey = 'preparation' | 'structure' | 'services' | 'finishes' | 'external';
export type ParametricUnit = {
  id: string;
  categoryId: string;
  label: string;
  description: string;
  unit: 'each' | 'lm' | 'm2' | 'allow';
  rate: number;
  trade: string;
  defaultQty?: number;
  complianceRef?: string;
  phase?: PhaseKey;
  includes?: string[];
  excludes?: string[];
};
export const PARAMETRIC_UNITS: ParametricUnit[] = [
  // ─── ELECTRICAL (services) ─────────────────────────────────────────────────
  { id: 'el-gpo-double', categoryId: 'electrical', label: 'Double GPO (power point)', description: 'Supply & install double GPO', unit: 'each', rate: 110, trade: 'Electrical', defaultQty: 4, phase: 'services' },
  { id: 'el-gpo-usb', categoryId: 'electrical', label: 'USB GPO (double + USB)', description: 'Supply & install double GPO with USB charging', unit: 'each', rate: 145, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-downlight', categoryId: 'electrical', label: 'LED Downlight', description: 'Supply & install dimmable LED downlight', unit: 'each', rate: 85, trade: 'Electrical', defaultQty: 6, phase: 'services' },
  { id: 'el-switch', categoryId: 'electrical', label: 'Light Switch (single)', description: 'Supply & install single gang light switch', unit: 'each', rate: 65, trade: 'Electrical', defaultQty: 2, phase: 'services' },
  { id: 'el-switch-2g', categoryId: 'electrical', label: 'Light Switch (double gang)', description: 'Supply & install double gang light switch', unit: 'each', rate: 75, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-exhaust-fan', categoryId: 'electrical', label: 'Exhaust Fan (ducted)', description: 'Supply & install exhaust fan ducted to outside', unit: 'each', rate: 350, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-heat-lamp', categoryId: 'electrical', label: 'Bathroom Heat Lamp / Fan Unit', description: 'Supply & install 3-in-1 heat lamp, fan, light', unit: 'each', rate: 450, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-smoke-alarm', categoryId: 'electrical', label: 'Smoke Alarm (240V)', description: '240V photoelectric interconnected smoke alarm', unit: 'each', rate: 150, trade: 'Electrical', defaultQty: 2, phase: 'services' },
  { id: 'el-data-cat6', categoryId: 'electrical', label: 'Data Point (Cat6)', description: 'Cat6 data point — wired to patch panel', unit: 'each', rate: 195, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-tv-point', categoryId: 'electrical', label: 'TV Antenna Point', description: 'Supply & install TV antenna outlet', unit: 'each', rate: 120, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-outside-light', categoryId: 'electrical', label: 'External Light Point', description: 'Supply & install external light fitting', unit: 'each', rate: 195, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-sensor-light', categoryId: 'electrical', label: 'Sensor Light (security)', description: 'Supply & install motion sensor security light', unit: 'each', rate: 220, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-switchboard', categoryId: 'electrical', label: 'Switchboard Upgrade', description: 'Upgrade switchboard with safety switches', unit: 'allow', rate: 2200, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'el-circuit', categoryId: 'electrical', label: 'New Power Circuit', description: 'Run new dedicated power circuit from board', unit: 'each', rate: 380, trade: 'Electrical', defaultQty: 1, phase: 'services' },

  // ─── PLUMBING & DRAINAGE (services) ────────────────────────────────────────
  { id: 'pl-water-pt', categoryId: 'plumbing', label: 'Water Point (Rough-In)', description: 'Rough-in hot or cold water service point', unit: 'each', rate: 180, trade: 'Plumbing', defaultQty: 3, phase: 'services' },
  { id: 'pl-drain-pt', categoryId: 'plumbing', label: 'Drainage Point (Rough-In)', description: 'Rough-in waste drainage point', unit: 'each', rate: 220, trade: 'Plumbing', defaultQty: 3, phase: 'services' },
  { id: 'pl-toilet-suite', categoryId: 'plumbing', label: 'Toilet Suite (Back-to-Wall)', description: 'Supply & install back-to-wall toilet suite', unit: 'each', rate: 650, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-shower-mixer', categoryId: 'plumbing', label: 'Shower Mixer + Rose', description: 'Supply & install shower mixer tap + shower rose', unit: 'each', rate: 380, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-basin-mixer', categoryId: 'plumbing', label: 'Basin Mixer Tap', description: 'Supply & install basin mixer tapware', unit: 'each', rate: 280, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-floor-waste', categoryId: 'plumbing', label: 'Floor Waste', description: 'Supply & install chrome floor waste grate', unit: 'each', rate: 120, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-hw-sys', categoryId: 'plumbing', label: 'Hot Water System (26L Gas)', description: 'Supply & install continuous flow gas HW system', unit: 'allow', rate: 2500, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-hw-elec', categoryId: 'plumbing', label: 'Hot Water System (Electric)', description: 'Supply & install electric storage HW system', unit: 'allow', rate: 1800, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-pressure-test', categoryId: 'plumbing', label: 'Pressure Test', description: 'Pressure test all new plumbing lines', unit: 'allow', rate: 250, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-garden-tap', categoryId: 'plumbing', label: 'Garden Tap (External)', description: 'Supply & install external garden tap hose cock', unit: 'each', rate: 180, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-washing-taps', categoryId: 'plumbing', label: 'Washing Machine Taps', description: 'Supply & install cold + hot washing machine taps', unit: 'each', rate: 220, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'pl-isolation-valve', categoryId: 'plumbing', label: 'Isolation Valve', description: 'Supply & install inline isolation valve', unit: 'each', rate: 85, trade: 'Plumbing', defaultQty: 2, phase: 'services' },
  { id: 'pl-gas-bayonet', categoryId: 'plumbing', label: 'Gas Bayonet Point', description: 'Supply & install gas bayonet outlet', unit: 'each', rate: 280, trade: 'Plumbing', defaultQty: 1, phase: 'services' },

  // ─── TILING (finishes) ─────────────────────────────────────────────────────
  { id: 'tl-floor-std', categoryId: 'tiling', label: 'Floor Tile (Standard Ceramic)', description: 'Supply & lay standard ceramic floor tiles', unit: 'm2', rate: 95, trade: 'Tiling', defaultQty: 5, phase: 'finishes' },
  { id: 'tl-floor-prem', categoryId: 'tiling', label: 'Floor Tile (Rectified Porcelain)', description: 'Supply & lay rectified porcelain floor tiles', unit: 'm2', rate: 145, trade: 'Tiling', defaultQty: 5, phase: 'finishes' },
  { id: 'tl-wall-std', categoryId: 'tiling', label: 'Wall Tile (Standard Ceramic)', description: 'Supply & lay standard ceramic wall tiles', unit: 'm2', rate: 105, trade: 'Tiling', defaultQty: 10, phase: 'finishes' },
  { id: 'tl-wall-prem', categoryId: 'tiling', label: 'Wall Tile (Large Format Premium)', description: 'Supply & lay large format premium wall tiles', unit: 'm2', rate: 165, trade: 'Tiling', defaultQty: 10, phase: 'finishes' },
  { id: 'tl-waterproof', categoryId: 'tiling', label: 'Waterproofing Membrane', description: 'Class III liquid membrane per AS3740', unit: 'm2', rate: 55, trade: 'Tiling', defaultQty: 5, phase: 'finishes' },
  { id: 'tl-tile-trim', categoryId: 'tiling', label: 'Tile Trim / Edge Strip', description: 'Supply & install aluminium tile trim', unit: 'lm', rate: 25, trade: 'Tiling', defaultQty: 6, phase: 'finishes' },
  { id: 'tl-grout-seal', categoryId: 'tiling', label: 'Grout Sealer', description: 'Apply grout sealer to all tiled surfaces', unit: 'm2', rate: 12, trade: 'Tiling', defaultQty: 10, phase: 'finishes' },
  { id: 'tl-shower-screen', categoryId: 'tiling', label: 'Frameless Shower Screen', description: 'Supply & install frameless shower screen', unit: 'each', rate: 1800, trade: 'Tiling', defaultQty: 1, phase: 'finishes' },

  // ─── ROOFING (external) ────────────────────────────────────────────────────
  { id: 'rf-clean-prep',    categoryId: 'roofing', label: 'Roof Clean & Prepare', description: 'Clean roof surface, remove moss/debris, prep substrate', unit: 'm2', rate: 15, trade: 'Roofing', defaultQty: 100, phase: 'preparation' },
  { id: 'rf-sarking',       categoryId: 'roofing', label: 'Sarking Installation', description: 'Install reflective sarking under roof sheeting', unit: 'm2', rate: 18, trade: 'Roofing', defaultQty: 100, phase: 'structure' },
  { id: 'rf-battens',       categoryId: 'roofing', label: 'Roof Battens (treated)', description: 'Supply & install treated pine roof battens', unit: 'lm', rate: 12, trade: 'Roofing', defaultQty: 200, phase: 'structure' },
  { id: 'rf-valley',        categoryId: 'roofing', label: 'Valley Gutter Installation', description: 'Supply & install valley gutter flashing', unit: 'lm', rate: 45, trade: 'Roofing', defaultQty: 8, phase: 'structure' },
  { id: 'rf-ridge-cap',     categoryId: 'roofing', label: 'Ridge Capping', description: 'Supply & install ridge/hip capping', unit: 'lm', rate: 35, trade: 'Roofing', defaultQty: 15, phase: 'structure' },
  { id: 'rf-flashing',      categoryId: 'roofing', label: 'Flashing (wall/penetration)', description: 'Supply & install custom flashings', unit: 'lm', rate: 40, trade: 'Roofing', defaultQty: 10, phase: 'structure' },
  { id: 'rf-fascia',        categoryId: 'roofing', label: 'Fascia Board Replacement', description: 'Supply & install primed timber fascia', unit: 'lm', rate: 55, trade: 'Roofing', defaultQty: 20, phase: 'structure' },
  { id: 'rf-gutter',        categoryId: 'roofing', label: 'Gutter Replacement', description: 'Supply & install Colorbond gutter', unit: 'lm', rate: 45, trade: 'Roofing', defaultQty: 20, phase: 'external' },
  { id: 'rf-downpipe',      categoryId: 'roofing', label: 'Downpipe Replacement', description: 'Supply & install round downpipe', unit: 'lm', rate: 35, trade: 'Roofing', defaultQty: 10, phase: 'external' },
  { id: 'rf-leaf-guard',    categoryId: 'roofing', label: 'Leaf Guard / Mesh', description: 'Supply & install gutter leaf guard mesh', unit: 'lm', rate: 22, trade: 'Roofing', defaultQty: 20, phase: 'external' },

  // ─── STRUCTURAL (structure) ────────────────────────────────────────────────
  { id: 'st-beam-steel',    categoryId: 'structural', label: 'Steel Beam (per m)', description: 'Supply & install structural steel beam (150UB)', unit: 'lm', rate: 450, trade: 'Structural', defaultQty: 4, phase: 'structure' },
  { id: 'st-beam-lvl',      categoryId: 'structural', label: 'LVL Beam (per m)', description: 'Supply & install LVL beam (300x63)', unit: 'lm', rate: 180, trade: 'Structural', defaultQty: 4, phase: 'structure' },
  { id: 'st-column',        categoryId: 'structural', label: 'Steel Column', description: 'Supply & install steel column (100x100 SHS)', unit: 'each', rate: 650, trade: 'Structural', defaultQty: 2, phase: 'structure' },
  { id: 'st-engineer',      categoryId: 'structural', label: 'Engineer Report', description: 'Structural engineer inspection & report', unit: 'allow', rate: 2500, trade: 'Structural', defaultQty: 1, phase: 'preparation' },

  // ─── INTERNAL WALLS (structure) ────────────────────────────────────────────
  { id: 'iw-stud-90',       categoryId: 'internalWalls', label: 'Stud Wall Frame (90mm)', description: 'Construct 90mm timber stud wall frame', unit: 'm2', rate: 55, trade: 'Carpentry', defaultQty: 12, phase: 'structure' },
  { id: 'iw-stud-70',       categoryId: 'internalWalls', label: 'Stud Wall Frame (70mm)', description: 'Construct 70mm timber stud wall frame', unit: 'm2', rate: 45, trade: 'Carpentry', defaultQty: 12, phase: 'structure' },
  { id: 'iw-plasterboard',  categoryId: 'internalWalls', label: 'Plasterboard (10mm)', description: 'Supply & install 10mm standard plasterboard', unit: 'm2', rate: 28, trade: 'Carpentry', defaultQty: 12, phase: 'structure' },
  { id: 'iw-setting',       categoryId: 'internalWalls', label: 'Plaster Setting (3 coat)', description: '3 coat plaster set ready for paint', unit: 'm2', rate: 18, trade: 'Carpentry', defaultQty: 12, phase: 'finishes' },

  // ─── DECKING (external) ────────────────────────────────────────────────────
  { id: 'dk-merbau',        categoryId: 'decking', label: 'Merbau Decking', description: 'Supply & lay merbau decking boards', unit: 'm2', rate: 380, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
  { id: 'dk-composite',     categoryId: 'decking', label: 'Composite Decking', description: 'Supply & lay composite decking boards', unit: 'm2', rate: 420, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
  { id: 'dk-spotted-gum',   categoryId: 'decking', label: 'Spotted Gum Decking', description: 'Supply & lay spotted gum decking', unit: 'm2', rate: 440, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
  { id: 'dk-oiling',         categoryId: 'decking', label: 'Deck Oil / Stain', description: 'Apply decking oil or stain (1 coat)', unit: 'm2', rate: 18, trade: 'Carpentry', defaultQty: 15, phase: 'finishes' },
  { id: 'dk-handrail',      categoryId: 'decking', label: 'Timber Handrail', description: 'Supply & install timber handrail', unit: 'lm', rate: 120, trade: 'Carpentry', defaultQty: 6, phase: 'structure' },

  // ─── FENCING (external) ────────────────────────────────────────────────────
  { id: 'fn-paling',        categoryId: 'fencing', label: 'Timber Paling Fence (1.8m)', description: 'Supply & install timber paling fence', unit: 'lm', rate: 120, trade: 'Carpentry', defaultQty: 20, phase: 'external' },
  { id: 'fn-colorbond',     categoryId: 'fencing', label: 'Colorbond Fence (1.8m)', description: 'Supply & install Colorbond fence', unit: 'lm', rate: 150, trade: 'Carpentry', defaultQty: 20, phase: 'external' },
  { id: 'fn-pool',          categoryId: 'fencing', label: 'Pool Safety Fence', description: 'Supply & install compliant pool fence', unit: 'lm', rate: 175, trade: 'Carpentry', defaultQty: 20, phase: 'external' },
  { id: 'fn-gate',          categoryId: 'fencing', label: 'Gate (timber/steel)', description: 'Supply & install fence gate', unit: 'each', rate: 350, trade: 'Carpentry', defaultQty: 1, phase: 'external' },

  // ─── CONCRETING (external) ─────────────────────────────────────────────────
  { id: 'co-slab-100',      categoryId: 'concreting', label: 'Concrete Slab (100mm)', description: 'Supply & pour 100mm reinforced slab', unit: 'm2', rate: 110, trade: 'Concreting', defaultQty: 20, phase: 'structure' },
  { id: 'co-slab-150',      categoryId: 'concreting', label: 'Concrete Slab (150mm)', description: 'Supply & pour 150mm reinforced slab', unit: 'm2', rate: 135, trade: 'Concreting', defaultQty: 20, phase: 'structure' },
  { id: 'co-path',          categoryId: 'concreting', label: 'Concrete Path (1m wide)', description: 'Supply & pour concrete path 1m wide', unit: 'lm', rate: 95, trade: 'Concreting', defaultQty: 10, phase: 'external' },
  { id: 'co-footing',       categoryId: 'concreting', label: 'Strip Footing (300mm)', description: 'Excavate & pour strip footing 300mm wide', unit: 'lm', rate: 85, trade: 'Concreting', defaultQty: 20, phase: 'structure' },
  { id: 'co-pump-hire',     categoryId: 'concreting', label: 'Concrete Pump Hire', description: 'Hire concrete pump for slab pour', unit: 'allow', rate: 650, trade: 'Concreting', defaultQty: 1, phase: 'structure' },

  // ─── LANDSCAPING (external) ────────────────────────────────────────────────
  { id: 'ls-turf',          categoryId: 'landscaping', label: 'Turf Supply & Lay', description: 'Supply & lay turf including prep', unit: 'm2', rate: 25, trade: 'Landscaping', defaultQty: 40, phase: 'external' },
  { id: 'ls-garden-bed',    categoryId: 'landscaping', label: 'Garden Bed Establishment', description: 'Prepare & plant garden beds', unit: 'm2', rate: 85, trade: 'Landscaping', defaultQty: 10, phase: 'external' },
  { id: 'ls-mulch',         categoryId: 'landscaping', label: 'Mulch Supply & Spread', description: 'Supply & spread hardwood mulch', unit: 'm2', rate: 12, trade: 'Landscaping', defaultQty: 20, phase: 'external' },
  { id: 'ls-irrigation',    categoryId: 'landscaping', label: 'Irrigation System', description: 'Supply & install drip irrigation system', unit: 'allow', rate: 1800, trade: 'Landscaping', defaultQty: 1, phase: 'external' },
  { id: 'ls-tree-remove',   categoryId: 'landscaping', label: 'Tree Removal', description: 'Remove tree up to 6m, including stump grind', unit: 'each', rate: 800, trade: 'Landscaping', defaultQty: 1, phase: 'preparation' },

  // ─── RENDERING (finishes) ──────────────────────────────────────────────────
  { id: 're-cement',        categoryId: 'rendering', label: 'Cement Render (bagged)', description: 'Supply & apply cement render 2 coat', unit: 'm2', rate: 65, trade: 'Carpentry', defaultQty: 20, phase: 'finishes' },
  { id: 're-acrylic',       categoryId: 'rendering', label: 'Acrylic Render', description: 'Supply & apply acrylic render finish', unit: 'm2', rate: 75, trade: 'Carpentry', defaultQty: 20, phase: 'finishes' },
  { id: 're-texture',       categoryId: 'rendering', label: 'Texture Coat', description: 'Supply & apply texture coating', unit: 'm2', rate: 55, trade: 'Carpentry', defaultQty: 20, phase: 'finishes' },

  // ─── CLADDING (external) ───────────────────────────────────────────────────
  { id: 'cl-wb',            categoryId: 'cladding', label: 'Weatherboard (timber)', description: 'Supply & install timber weatherboard', unit: 'm2', rate: 110, trade: 'Carpentry', defaultQty: 20, phase: 'external' },
  { id: 'cl-fc',            categoryId: 'cladding', label: 'Fibre Cement Cladding', description: 'Supply & install fibre cement sheet', unit: 'm2', rate: 95, trade: 'Carpentry', defaultQty: 20, phase: 'external' },
  { id: 'cl-metal',         categoryId: 'cladding', label: 'Metal Wall Cladding', description: 'Supply & install metal wall cladding', unit: 'm2', rate: 120, trade: 'Carpentry', defaultQty: 20, phase: 'external' },

  // ─── CEILINGS (structure) ──────────────────────────────────────────────────
  { id: 'cl-plasterboard',  categoryId: 'ceilings', label: 'Plasterboard Ceiling', description: 'Supply & install 10mm plasterboard ceiling', unit: 'm2', rate: 55, trade: 'Carpentry', defaultQty: 20, phase: 'structure' },
  { id: 'cl-bulkhead',      categoryId: 'ceilings', label: 'Bulkhead (per lm)', description: 'Construct plasterboard bulkhead', unit: 'lm', rate: 120, trade: 'Carpentry', defaultQty: 6, phase: 'structure' },
  { id: 'cl-cornice',       categoryId: 'ceilings', label: 'Cornice Installation', description: 'Supply & install plaster cornice', unit: 'lm', rate: 22, trade: 'Carpentry', defaultQty: 20, phase: 'finishes' },
  { id: 'cl-setting',       categoryId: 'ceilings', label: 'Ceiling Setting', description: 'Set ceiling joints & corners 3 coat', unit: 'm2', rate: 15, trade: 'Carpentry', defaultQty: 20, phase: 'finishes' },

  // ─── DEMOLITION (preparation) ──────────────────────────────────────────────
  { id: 'dm-internal',      categoryId: 'demolition', label: 'Internal Strip-Out', description: 'Strip internal fittings and linings', unit: 'm2', rate: 150, trade: 'Demo', defaultQty: 20, phase: 'preparation' },
  { id: 'dm-partial',       categoryId: 'demolition', label: 'Partial Demolition', description: 'Selective demolition of walls/fittings', unit: 'm2', rate: 220, trade: 'Demo', defaultQty: 10, phase: 'preparation' },
  { id: 'dm-saw-cut',       categoryId: 'demolition', label: 'Saw-Cut Concrete', description: 'Saw-cut concrete slab for opening', unit: 'lm', rate: 45, trade: 'Demo', defaultQty: 10, phase: 'preparation' },

  // ─── PAVING (external) ─────────────────────────────────────────────────────
  { id: 'pv-paver',         categoryId: 'paving', label: 'Pavers (clay/concrete)', description: 'Supply & lay clay or concrete pavers', unit: 'm2', rate: 160, trade: 'Concreting', defaultQty: 20, phase: 'external' },
  { id: 'pv-exposed',       categoryId: 'paving', label: 'Exposed Aggregate', description: 'Supply & pour exposed aggregate', unit: 'm2', rate: 145, trade: 'Concreting', defaultQty: 20, phase: 'external' },
  { id: 'pv-base',          categoryId: 'paving', label: 'Paving Base Prep', description: 'Excavate, compact & lay roadbase', unit: 'm2', rate: 35, trade: 'Concreting', defaultQty: 20, phase: 'preparation' },

  // ─── PERGOLA (external) ────────────────────────────────────────────────────
  { id: 'pg-timber',        categoryId: 'pergola', label: 'Timber Pergola', description: 'Construct timber pergola structure', unit: 'm2', rate: 350, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
  { id: 'pg-steel',         categoryId: 'pergola', label: 'Steel Patio', description: 'Construct steel patio structure', unit: 'm2', rate: 450, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
  { id: 'pg-roof',          categoryId: 'pergola', label: 'Pergola Roof (polycarbonate)', description: 'Install polycarbonate roof sheeting', unit: 'm2', rate: 85, trade: 'Carpentry', defaultQty: 15, phase: 'external' },
];
// Part 2 units (waterproofing, painting, flooring, kitchen, cabinetry, windows, HVAC, fire, smart, insulation)
import { PARAMETRIC_UNITS_PART2 } from './parametricUnitsPart2';
const COMPLIANCE_BY_CATEGORY: Record<string, string> = {
  electrical: 'AS/NZS 3000',
  plumbing: 'VBA Plumbing Compliance',
  tiling: 'AS 3958',
  waterproofing: 'AS 3740',
  painting: 'Manufacturer System + Site Safety',
  flooring: 'Manufacturer Install Standards',
  kitchen: 'NCC + Trade Coordination',
  cabinetry: 'AS/NZS 4386 / Manufacturer Standards',
  windowsDoors: 'NCC Glazing / Egress',
  showerScreens: 'AS 1288 / AS 2208',
  mirrors: 'AS 1288 / AS 2208',
  glassSplashbacks: 'AS 1288 / AS 2208',
  hvac: 'NCC + Manufacturer Commissioning',
  fireSafety: 'AS 3786 / VBA',
  smartHome: 'AS/NZS 3000 + Data Standards',
  insulation: 'NCC Section J',
  roofing: 'HB 39 / NCC',
  structural: 'AS 4100 / AS 1684',
  internalWalls: 'AS 2589 / NCC',
  decking: 'AS 1684 / NCC',
  fencing: 'NCC / Relevant Australian Standard',
  concreting: 'AS 3600 / NCC',
  landscaping: 'NCC / Relevant Australian Standard',
  rendering: 'AS/NZS 2589 / NCC',
  cladding: 'NCC / AS 1530',
  ceilings: 'NCC / AS 2589',
  demolition: 'Waste Management / Site Safety',
  paving: 'AS 3727 / NCC',
  pergola: 'NCC / Relevant Australian Standard',
};
function getDefaultComplianceRef(unit: ParametricUnit): string {
  if (unit.id === 'tl-waterproof' || unit.id.startsWith('wp-')) return 'AS 3740';
  if (unit.id === 'el-smoke-alarm' || unit.id === 'fs-smoke') return 'AS 3786';
  return COMPLIANCE_BY_CATEGORY[unit.categoryId] || 'Relevant VBA / NCC Standard';
}
function withComplianceRef(unit: ParametricUnit): ParametricUnit {
  return unit.complianceRef ? unit : { ...unit, complianceRef: getDefaultComplianceRef(unit) };
}
const RATE_INCLUDES_BY_CATEGORY: Record<string, string[]> = {
  electrical: ['Licensed electrician labour', 'Standard fittings and consumables', 'Fit-off and testing'],
  plumbing: ['Licensed plumber labour', 'Standard fittings and consumables', 'Connection and pressure testing'],
  tiling: ['Tiler labour', 'Adhesive, grout and standard trims', 'Set-out, cutting and trade clean-up'],
  waterproofing: ['Surface preparation', 'Membrane system materials', 'Application to nominated area'],
  painting: ['Painter labour', 'Standard paint system materials', 'Masking, preparation and clean-up'],
  flooring: ['Floor layer labour', 'Standard installation materials', 'Basic trims and trade clean-up'],
  roofing: ['Roofer labour', 'Standard fixings and consumables', 'Installation to nominated area or length'],
  concreting: ['Concrete trade labour', 'Standard materials for nominated item', 'Basic placement and finishing'],
  decking: ['Carpentry labour', 'Standard fixings', 'Installation to nominated area or length'],
  fencing: ['Post, rail and panel installation labour', 'Standard fixings', 'Installation to nominated lineal metres'],
  landscaping: ['Landscape labour', 'Standard preparation and installation', 'Trade clean-up'],
  cabinetry: ['Cabinetry or joinery labour', 'Standard hardware and fixings', 'Installation and adjustment'],
  windowsDoors: ['Carpentry installation labour', 'Standard fixings and packers', 'Basic fit-off'],
  showerScreens: ['Glazier labour', 'Toughened safety glass', 'Standard channels, hinges and seals'],
  mirrors: ['Glazier labour', 'Mirror supply', 'Standard fixing method'],
  glassSplashbacks: ['Site measure and template', 'Toughened glass supply', 'Installation and standard sealant'],
};

const RATE_EXCLUDES_BY_CATEGORY: Record<string, string[]> = {
  electrical: ['Switchboard upgrades unless itemised', 'Wall patching or painting', 'Concrete chasing or difficult access'],
  plumbing: ['Major drainage rework unless itemised', 'Builder make-good works', 'Unknown concealed defects'],
  tiling: ['Tile supply if treated as PC item', 'Waterproofing unless itemised', 'Substrate repairs or levelling'],
  waterproofing: ['Tiling over membrane', 'Structural substrate repairs', 'Failed-test remediation'],
  painting: ['Major plaster repairs', 'Lead paint or hazardous coating removal', 'Colour consultant fees'],
  flooring: ['Removal of existing flooring unless itemised', 'Major floor levelling', 'Premium product upgrades'],
  roofing: ['Scaffolding or edge protection unless itemised', 'Structural roof framing repairs', 'Asbestos or hazardous materials'],
  concreting: ['Engineering design', 'Major excavation or spoil removal', 'Pump hire unless itemised'],
  decking: ['Council permits', 'Major excavation', 'Balustrades or stairs unless itemised'],
  fencing: ['Removal of existing fence', 'Rock excavation', 'Survey or boundary disputes'],
  landscaping: ['Premium plant selections', 'Irrigation unless itemised', 'Retaining walls or drainage'],
  cabinetry: ['Appliances', 'Electrical or plumbing inside cabinetry', 'Stone benchtops unless itemised'],
  windowsDoors: ['Structural alterations for openings', 'Painting or plaster repairs', 'Security screens or flyscreens unless itemised'],
  showerScreens: ['Waterproofing or tiling repairs', 'Wall reinforcement', 'Non-standard hardware upgrades'],
  mirrors: ['Electrical demisters or lighting', 'Wall repairs', 'Custom cabinetry'],
  glassSplashbacks: ['Power point relocation', 'Wall preparation', 'Cabinet or rangehood alterations'],
};

function withRateTransparency(unit: ParametricUnit): ParametricUnit {
  return {
    ...unit,
    includes: unit.includes ?? RATE_INCLUDES_BY_CATEGORY[unit.categoryId] ?? ['Trade labour', 'Standard materials', 'Standard fixings or consumables'],
    excludes: unit.excludes ?? RATE_EXCLUDES_BY_CATEGORY[unit.categoryId] ?? ['Latent conditions', 'Permit fees', 'Works not specifically itemised'],
  };
}
// Combined array — all units in one place for lookups
const ALL_UNITS: ParametricUnit[] = [...PARAMETRIC_UNITS, ...PARAMETRIC_UNITS_PART2].map(withComplianceRef).map(withRateTransparency);
// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getUnitsForCategory(categoryId: string): ParametricUnit[] {
  return ALL_UNITS.filter((u) => u.categoryId === categoryId);
}
export function getUnitById(unitId: string): ParametricUnit | undefined {
  return ALL_UNITS.find((u) => u.id === unitId);
}
export function getComplianceRefByUnitId(unitId: string): string | undefined {
  return getUnitById(unitId)?.complianceRef;
}
export function hasParametricUnits(categoryId: string): boolean {
  return ALL_UNITS.some((u) => u.categoryId === categoryId);
}
export function calcParametricTotal(items: { rate: number; quantity: number }[]): number {
  return items.reduce((sum, it) => sum + (it.rate * it.quantity), 0);
}
export function getAllParametricUnits(): ParametricUnit[] {
  return ALL_UNITS;
}
// Re-export part 2 for direct access if needed
export { PARAMETRIC_UNITS_PART2 };
