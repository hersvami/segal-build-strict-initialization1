/* ─── Segal Build — Parametric Units Part 2 ────────────────────────────────── * Rawlinsons 2025 methodology rates — labour + materials per unit, ex GST. * All rates are EDITABLE DEFAULTS — verify against current Rawlinsons edition * or supplier quotes before issuing to clients. * ─────────────────────────────────────────────────────────────────────────── */
import type { ParametricUnit } from './parametricUnits';

export const PARAMETRIC_UNITS_PART2: ParametricUnit[] = [

  // ─── WATERPROOFING (finishes) ──────────────────────────────────────────────
  { id: 'wp-liquid-mem',    categoryId: 'waterproofing', label: 'Liquid Membrane (Class III)', description: 'Liquid membrane per AS3740 — floor + junctions', unit: 'm2',   rate: 55,   trade: 'Waterproofing', defaultQty: 8, phase: 'finishes' },
  { id: 'wp-sheet-mem',     categoryId: 'waterproofing', label: 'Sheet Membrane',              description: 'Sheet membrane for wet area floor',             unit: 'm2',    rate: 65,   trade: 'Waterproofing', defaultQty: 5, phase: 'finishes' },
  { id: 'wp-bond-breaker',  categoryId: 'waterproofing', label: 'Bond Breaker Tape',           description: 'Bond breaker tape at wall/floor junctions',     unit: 'lm',    rate: 18,   trade: 'Waterproofing', defaultQty: 10, phase: 'finishes' },
  { id: 'wp-flood-test',    categoryId: 'waterproofing', label: 'Flood Test',                  description: 'Flood test all waterproofed areas',             unit: 'allow', rate: 180,  trade: 'Waterproofing', defaultQty: 1, phase: 'finishes' },

  // ─── PAINTING (finishes) ───────────────────────────────────────────────────
  { id: 'pt-walls-int',     categoryId: 'painting', label: 'Interior Wall Paint (2 coat)',    description: 'Two coats premium acrylic — walls',              unit: 'm2',    rate: 18,   trade: 'Painting',    defaultQty: 40, phase: 'finishes' },
  { id: 'pt-ceiling',       categoryId: 'painting', label: 'Ceiling Paint (2 coat)',          description: 'Two coats ceiling white — ceilings',             unit: 'm2',    rate: 15,   trade: 'Painting',    defaultQty: 15, phase: 'finishes' },
  { id: 'pt-trim-door',     categoryId: 'painting', label: 'Door + Trim Paint',               description: 'Paint doors, architraves, skirting',             unit: 'each',  rate: 120,  trade: 'Painting',    defaultQty: 2, phase: 'finishes' },
  { id: 'pt-walls-ext',     categoryId: 'painting', label: 'Exterior Wall Paint (2 coat)',    description: 'Two coats exterior acrylic — external walls',    unit: 'm2',    rate: 28,   trade: 'Painting',    defaultQty: 20, phase: 'finishes' },
  { id: 'pt-prep',          categoryId: 'painting', label: 'Surface Prep & Fill',             description: 'Prep, fill, sand all surfaces before paint',     unit: 'm2',    rate: 8,    trade: 'Painting',    defaultQty: 40, phase: 'preparation' },

  // ─── FLOORING (finishes) ───────────────────────────────────────────────────
  { id: 'fl-carpet',        categoryId: 'flooring', label: 'Carpet + Underlay',               description: 'Supply & lay carpet with premium underlay',      unit: 'm2',    rate: 65,   trade: 'Flooring',    defaultQty: 12, phase: 'finishes' },
  { id: 'fl-timber-eng',    categoryId: 'flooring', label: 'Engineered Timber Floor',         description: 'Supply & lay engineered timber flooring',        unit: 'm2',    rate: 120,  trade: 'Flooring',    defaultQty: 15, phase: 'finishes' },
  { id: 'fl-vinyl-plank',   categoryId: 'flooring', label: 'Vinyl Plank (LVP)',               description: 'Supply & lay luxury vinyl plank flooring',       unit: 'm2',    rate: 75,   trade: 'Flooring',    defaultQty: 15, phase: 'finishes' },
  { id: 'fl-tile',          categoryId: 'flooring', label: 'Floor Tiles (Flooring)',          description: 'Supply & lay ceramic/porcelain floor tiles',     unit: 'm2',    rate: 95,   trade: 'Flooring',    defaultQty: 10, phase: 'finishes' },
  { id: 'fl-subfloor-prep', categoryId: 'flooring', label: 'Subfloor Prep & Levelling',       description: 'Prepare and level subfloor before covering',     unit: 'm2',    rate: 35,   trade: 'Flooring',    defaultQty: 15, phase: 'preparation' },

  // ─── KITCHEN (mixed phases) ────────────────────────────────────────────────
  { id: 'kt-cabinetry',     categoryId: 'kitchen', label: 'Base + Wall Cabinetry',            description: 'Supply & install modular kitchen cabinetry',     unit: 'lm',    rate: 1100, trade: 'Cabinetry',   defaultQty: 4, phase: 'structure' },
  { id: 'kt-bench-lam',     categoryId: 'kitchen', label: 'Laminate Benchtop',                description: 'Supply & install laminate benchtop',             unit: 'lm',    rate: 280,  trade: 'Cabinetry',   defaultQty: 4, phase: 'structure' },
  { id: 'kt-bench-stone',   categoryId: 'kitchen', label: 'Stone Benchtop (Caesarstone)',     description: 'Supply & install 20mm Caesarstone benchtop',     unit: 'lm',    rate: 850,  trade: 'Cabinetry',   defaultQty: 4, phase: 'structure' },
  { id: 'kt-sink',          categoryId: 'kitchen', label: 'Kitchen Sink (Undermount)',         description: 'Supply & install undermount kitchen sink',        unit: 'each',  rate: 450,  trade: 'Plumbing',    defaultQty: 1, phase: 'services' },
  { id: 'kt-tap',           categoryId: 'kitchen', label: 'Kitchen Mixer Tap',                description: 'Supply & install kitchen mixer tapware',          unit: 'each',  rate: 280,  trade: 'Plumbing',    defaultQty: 1, phase: 'services' },
  { id: 'kt-appliance-con', categoryId: 'kitchen', label: 'Appliance Connection',             description: 'Connect oven, cooktop or dishwasher',            unit: 'each',  rate: 220,  trade: 'Electrical',  defaultQty: 2, phase: 'services' },
  { id: 'kt-splashback',    categoryId: 'kitchen', label: 'Tile Splashback',                  description: 'Supply & lay tile splashback behind bench',       unit: 'm2',    rate: 160,  trade: 'Tiling',      defaultQty: 2, phase: 'finishes' },

  // ─── CABINETRY & JOINERY (structure) ───────────────────────────────────────
  { id: 'cb-bir',           categoryId: 'cabinetry', label: 'Built-in Robe (BIR)',            description: 'Supply & install built-in wardrobe',             unit: 'lm',    rate: 750,  trade: 'Cabinetry',   defaultQty: 2, phase: 'structure' },
  { id: 'cb-vanity',        categoryId: 'cabinetry', label: 'Bathroom Vanity Unit',           description: 'Supply & install vanity unit with basin',        unit: 'each',  rate: 1200, trade: 'Cabinetry',   defaultQty: 1, phase: 'structure' },
  { id: 'cb-mirror',        categoryId: 'cabinetry', label: 'Bathroom Mirror / Cabinet',      description: 'Supply & install bathroom mirror or cabinet',    unit: 'each',  rate: 350,  trade: 'Cabinetry',   defaultQty: 1, phase: 'structure' },
  { id: 'cb-shelving',      categoryId: 'cabinetry', label: 'Adjustable Shelving',            description: 'Supply & install adjustable shelf system',       unit: 'lm',    rate: 180,  trade: 'Cabinetry',   defaultQty: 3, phase: 'structure' },

  // ─── WINDOWS & DOORS (structure) ───────────────────────────────────────────
  { id: 'wd-door-int',      categoryId: 'windowsDoors', label: 'Internal Door (Flush Panel)', description: 'Supply & install internal flush panel door',    unit: 'each',  rate: 650,  trade: 'Carpentry',   defaultQty: 2, phase: 'structure' },
  { id: 'wd-door-ext',      categoryId: 'windowsDoors', label: 'External Door (Solid Core)',  description: 'Supply & install solid core external door',     unit: 'each',  rate: 1200, trade: 'Carpentry',   defaultQty: 1, phase: 'structure' },
  { id: 'wd-window-alum',   categoryId: 'windowsDoors', label: 'Aluminium Window (Single)',   description: 'Supply & install aluminium framed window',      unit: 'each',  rate: 850,  trade: 'Carpentry',   defaultQty: 2, phase: 'structure' },
  { id: 'wd-window-dg',     categoryId: 'windowsDoors', label: 'Window (Double Glazed)',      description: 'Supply & install double glazed window unit',    unit: 'each',  rate: 1400, trade: 'Carpentry',   defaultQty: 1, phase: 'structure' },
  { id: 'wd-sliding-door',  categoryId: 'windowsDoors', label: 'Sliding Door (Alum Frame)',   description: 'Supply & install aluminium sliding door',       unit: 'each',  rate: 2200, trade: 'Carpentry',   defaultQty: 1, phase: 'structure' },

  // ─── GLASS: SHOWER SCREENS, MIRRORS & SPLASHBACKS ─────────────────────────
  { id: 'ss-framed',          categoryId: 'showerScreens', label: 'Framed Shower Screen',        description: 'Supply & install framed glass shower screen',       unit: 'each', rate: 650,  trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'ss-semi-frameless',  categoryId: 'showerScreens', label: 'Semi-Frameless Shower Screen', description: 'Supply & install semi-frameless shower screen',       unit: 'each', rate: 950,  trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'ss-frameless',       categoryId: 'showerScreens', label: 'Frameless Shower Screen',      description: 'Supply & install frameless toughened glass screen',  unit: 'each', rate: 1800, trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'ss-fixed-panel',     categoryId: 'showerScreens', label: 'Fixed Shower Glass Panel',     description: 'Supply & install fixed walk-in shower glass panel', unit: 'each', rate: 850,  trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'mr-bathroom',        categoryId: 'mirrors', label: 'Bathroom Mirror',         description: 'Supply & install standard bathroom mirror',       unit: 'each', rate: 350, trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'mr-shaving-cabinet', categoryId: 'mirrors', label: 'Mirrored Shaving Cabinet', description: 'Supply & install mirrored shaving cabinet',       unit: 'each', rate: 650, trade: 'Glazing', defaultQty: 1, phase: 'finishes' },
  { id: 'mr-custom',          categoryId: 'mirrors', label: 'Custom Mirror',            description: 'Supply & install custom cut mirror',             unit: 'm2',   rate: 280, trade: 'Glazing', defaultQty: 1.5, phase: 'finishes' },
  { id: 'gs-kitchen',         categoryId: 'glassSplashbacks', label: 'Glass Kitchen Splashback',   description: 'Template, supply & install toughened glass splashback', unit: 'm2', rate: 450, trade: 'Glazing', defaultQty: 3, phase: 'finishes' },
  { id: 'gs-mirrored',        categoryId: 'glassSplashbacks', label: 'Mirrored Glass Splashback',  description: 'Template, supply & install mirrored glass splashback',  unit: 'm2', rate: 550, trade: 'Glazing', defaultQty: 3, phase: 'finishes' },
  { id: 'gs-template',        categoryId: 'glassSplashbacks', label: 'Glass Template & Measure',  description: 'Site measure and template for custom glass',           unit: 'allow', rate: 350, trade: 'Glazing', defaultQty: 1, phase: 'preparation' },

  // ─── HVAC (services) ───────────────────────────────────────────────────────
  { id: 'hvac-split',       categoryId: 'hvac', label: 'Split System (2.5kW)',         description: 'Supply & install split system air conditioner',   unit: 'each',  rate: 2800, trade: 'HVAC', defaultQty: 1, phase: 'services' },
  { id: 'hvac-split-large', categoryId: 'hvac', label: 'Split System (7.0kW)',         description: 'Supply & install large split system',           unit: 'each',  rate: 3500, trade: 'HVAC', defaultQty: 1, phase: 'services' },
  { id: 'hvac-ducted',      categoryId: 'hvac', label: 'Ducted System',                description: 'Supply & install ducted reverse cycle',         unit: 'allow', rate: 12500,trade: 'HVAC', defaultQty: 1, phase: 'services' },
  { id: 'hvac-evap',        categoryId: 'hvac', label: 'Evaporative Cooling',          description: 'Supply & install evaporative cooler',             unit: 'allow', rate: 4500, trade: 'HVAC', defaultQty: 1, phase: 'services' },
  { id: 'hvac-gas-heater',  categoryId: 'hvac', label: 'Gas Space Heater',             description: 'Supply & install gas ducted/space heater',        unit: 'each',  rate: 3200, trade: 'HVAC', defaultQty: 1, phase: 'services' },
  { id: 'hvac-electric',    categoryId: 'hvac', label: 'Electric Space Heater',        description: 'Supply & install electric panel/strip heater',    unit: 'each',  rate: 1200, trade: 'HVAC', defaultQty: 1, phase: 'services' },

  // ─── FIRE SAFETY (compliance) ──────────────────────────────────────────────
  { id: 'fs-smoke',         categoryId: 'fireSafety', label: 'Smoke Alarm (240V Hardwired)', description: 'Supply & install interconnected 240V smoke alarm per AS3786', unit: 'each', rate: 240, trade: 'Electrical', defaultQty: 3, phase: 'services' },
  { id: 'fs-smoke-lithium', categoryId: 'fireSafety', label: 'Smoke Alarm (10yr Lithium)',   description: 'Supply & install 10-year lithium smoke alarm',    unit: 'each', rate: 85,  trade: 'Electrical', defaultQty: 3, phase: 'services' },
  { id: 'fs-fire-door',     categoryId: 'fireSafety', label: 'Fire Door (60/30/30)',         description: 'Supply & install 60/30/30 fire-rated door',       unit: 'each', rate: 2500,trade: 'Carpentry',  defaultQty: 1, phase: 'structure' },

  // ─── SMART HOME (services) ─────────────────────────────────────────────────
  { id: 'sh-cctv',          categoryId: 'smartHome', label: 'CCTV System (4 Camera)',    description: 'Supply & install 4-camera CCTV system with NVR',    unit: 'allow', rate: 3500, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'sh-intercom',      categoryId: 'smartHome', label: 'Video Intercom',            description: 'Supply & install video intercom system',              unit: 'each',  rate: 1500, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'sh-network',       categoryId: 'smartHome', label: 'Network Cabinet Setup',     description: 'Setup network cabinet with patch panel & switch',     unit: 'allow', rate: 1200, trade: 'Electrical', defaultQty: 1, phase: 'services' },
  { id: 'sh-automation',    categoryId: 'smartHome', label: 'Home Automation Hub',       description: 'Supply & install smart home automation hub',        unit: 'allow', rate: 2000, trade: 'Electrical', defaultQty: 1, phase: 'services' },

  // ─── INSULATION (structure) ────────────────────────────────────────────────
  { id: 'in-ceiling',       categoryId: 'insulation', label: 'Ceiling Batts (R4.0)',    description: 'Supply & install ceiling insulation batts R4.0',      unit: 'm2', rate: 18, trade: 'Insulation', defaultQty: 80, phase: 'structure' },
  { id: 'in-wall',          categoryId: 'insulation', label: 'Wall Batts (R2.5)',       description: 'Supply & install wall insulation batts R2.5',         unit: 'm2', rate: 25, trade: 'Insulation', defaultQty: 60, phase: 'structure' },
  { id: 'in-underfloor',    categoryId: 'insulation', label: 'Underfloor Batts (R2.0)', description: 'Supply & install underfloor insulation batts R2.0',   unit: 'm2', rate: 22, trade: 'Insulation', defaultQty: 50, phase: 'structure' },
  { id: 'in-acoustic',      categoryId: 'insulation', label: 'Acoustic Panel (R1.5)',   description: 'Supply & install acoustic insulation panels',       unit: 'm2', rate: 35, trade: 'Insulation', defaultQty: 20, phase: 'structure' },

  // ─── RETAINING WALLS / UNDERPINNING / STEEL ───────────────────────────────
  { id: 'rw-excavate', categoryId: 'retainingWalls', label: 'Retaining Wall Excavation', description: 'Excavate trench and prepare wall line', unit: 'lm', rate: 95, trade: 'Landscaping', defaultQty: 12, phase: 'preparation' },
  { id: 'rw-concrete-sleeper', categoryId: 'retainingWalls', label: 'Concrete Sleeper Wall', description: 'Supply & install concrete sleeper retaining wall', unit: 'm2', rate: 280, trade: 'Carpentry', defaultQty: 10, phase: 'structure' },
  { id: 'rw-posts', categoryId: 'retainingWalls', label: 'Steel Retaining Posts', description: 'Supply & set steel posts in concrete', unit: 'each', rate: 320, trade: 'Carpentry', defaultQty: 6, phase: 'structure' },
  { id: 'rw-ag-pipe', categoryId: 'retainingWalls', label: 'Ag Pipe Drainage', description: 'Supply & install slotted ag pipe', unit: 'lm', rate: 22, trade: 'Landscaping', defaultQty: 12, phase: 'structure' },
  { id: 'rw-drainage-gravel', categoryId: 'retainingWalls', label: 'Drainage Aggregate', description: 'Supply & place drainage aggregate behind wall', unit: 'lm', rate: 55, trade: 'Landscaping', defaultQty: 12, phase: 'structure' },
  { id: 'rw-engineer', categoryId: 'retainingWalls', label: 'Retaining Wall Engineering', description: 'Engineering review / design allowance', unit: 'allow', rate: 1800, trade: 'Structural', defaultQty: 1, phase: 'preparation' },
  { id: 'up-engineer', categoryId: 'underpinning', label: 'Underpinning Engineering', description: 'Engineer inspection and design for underpinning', unit: 'allow', rate: 2500, trade: 'Structural', defaultQty: 1, phase: 'preparation' },
  { id: 'up-excavate', categoryId: 'underpinning', label: 'Underpinning Excavation', description: 'Careful excavation to footing bays', unit: 'lm', rate: 180, trade: 'Concreting', defaultQty: 6, phase: 'preparation' },
  { id: 'up-underpin-bay', categoryId: 'underpinning', label: 'Underpinning Bay', description: 'Form, reinforce and pour underpinning bay', unit: 'each', rate: 1800, trade: 'Concreting', defaultQty: 3, phase: 'structure' },
  { id: 'up-restump', categoryId: 'underpinning', label: 'Restumping Point', description: 'Replace stump and relevel bearer', unit: 'each', rate: 650, trade: 'Carpentry', defaultQty: 6, phase: 'structure' },
  { id: 'sf-engineer', categoryId: 'steelFraming', label: 'Steel Engineering', description: 'Engineering design and certificate for steel framing', unit: 'allow', rate: 1800, trade: 'Structural', defaultQty: 1, phase: 'preparation' },
  { id: 'sf-beam', categoryId: 'steelFraming', label: 'Structural Steel Beam', description: 'Supply & install structural steel beam', unit: 'lm', rate: 480, trade: 'Structural', defaultQty: 4, phase: 'structure' },
  { id: 'sf-post', categoryId: 'steelFraming', label: 'Steel Post / Column', description: 'Supply & install steel post / column', unit: 'each', rate: 750, trade: 'Structural', defaultQty: 2, phase: 'structure' },
  { id: 'sf-crane', categoryId: 'steelFraming', label: 'Crane / Material Lift', description: 'Crane or mechanical lift allowance', unit: 'allow', rate: 1200, trade: 'Structural', defaultQty: 1, phase: 'structure' },

  // ─── POOLS / BUILD PACKAGES ────────────────────────────────────────────────
  { id: 'po-excavation', categoryId: 'pools', label: 'Pool Excavation', description: 'Excavate pool shell and remove spoil allowance', unit: 'allow', rate: 25000, trade: 'Concreting', defaultQty: 1, phase: 'preparation' },
  { id: 'po-shell', categoryId: 'pools', label: 'Concrete Pool Shell', description: 'Steel fix and shotcrete / concrete pool shell', unit: 'allow', rate: 30000, trade: 'Concreting', defaultQty: 1, phase: 'structure' },
  { id: 'po-filtration', categoryId: 'pools', label: 'Pool Filtration System', description: 'Pump, filter and equipment installation', unit: 'allow', rate: 5000, trade: 'Plumbing', defaultQty: 1, phase: 'services' },
  { id: 'po-coping', categoryId: 'pools', label: 'Pool Coping / Waterline Tile', description: 'Coping and waterline tile allowance', unit: 'allow', rate: 8000, trade: 'Tiling', defaultQty: 1, phase: 'finishes' },
  { id: 'us-engineer', categoryId: 'secondStorey', label: 'Upper Storey Engineering', description: 'Engineering and design allowance', unit: 'allow', rate: 8000, trade: 'Structural', defaultQty: 1, phase: 'preparation' },
  { id: 'us-strengthen', categoryId: 'secondStorey', label: 'Existing Structure Strengthening', description: 'Strengthen existing frame/foundations', unit: 'allow', rate: 25000, trade: 'Structural', defaultQty: 1, phase: 'structure' },
  { id: 'us-frame', categoryId: 'secondStorey', label: 'Upper Storey Frame to Lock-up', description: 'Frame, roof and lock-up package allowance', unit: 'allow', rate: 85000, trade: 'Carpentry', defaultQty: 1, phase: 'structure' },
  { id: 'gf-slab', categoryId: 'grannyFlat', label: 'Granny Flat Slab', description: 'Site prep and slab for DPU / granny flat', unit: 'allow', rate: 22000, trade: 'Concreting', defaultQty: 1, phase: 'structure' },
  { id: 'gf-frame', categoryId: 'grannyFlat', label: 'Granny Flat Frame to Lock-up', description: 'Frame, roof and lock-up allowance', unit: 'allow', rate: 45000, trade: 'Carpentry', defaultQty: 1, phase: 'structure' },
  { id: 'gf-services', categoryId: 'grannyFlat', label: 'Granny Flat Services', description: 'Electrical, plumbing and service connection allowance', unit: 'allow', rate: 18000, trade: 'Services', defaultQty: 1, phase: 'services' },
  { id: 'gf-fitout', categoryId: 'grannyFlat', label: 'Granny Flat Fit-out', description: 'Internal fit-out and finishes allowance', unit: 'allow', rate: 35000, trade: 'Carpentry', defaultQty: 1, phase: 'finishes' },
  { id: 'mu-siteworks', categoryId: 'multiUnit', label: 'Multi-Unit Site Works', description: 'Site cut, civil and foundation preparation', unit: 'allow', rate: 80000, trade: 'Concreting', defaultQty: 1, phase: 'preparation' },
  { id: 'mu-construction', categoryId: 'multiUnit', label: 'Multi-Unit Construction', description: 'Multi-unit construction package allowance', unit: 'allow', rate: 250000, trade: 'Carpentry', defaultQty: 1, phase: 'structure' },
];
