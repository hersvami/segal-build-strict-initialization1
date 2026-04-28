# 04 — Pricing Categories (43 Total)

> **⚠️ STOP — CRITICAL RULES:**
> 1. **You do NOT have access to the code** — you MUST ask the user for files
> 2. **NEVER create from scratch** — ask "Please provide: [filename]" first
> 3. **READ before editing** — never overwrite without reading
> 4. **Only work on pricing files** — don't touch unrelated modules
>
> **AI INSTRUCTION:** Read this module if you need to work on construction pricing categories.

---

## Other Modules You May Need
- Data types for categories: `handover/06-data-types.md`
- AI scope recognition: `handover/05-ai-gemini.md`

## Files To Request
- `src/utils/categories/types.ts`
- `src/utils/categories/core.ts`
- `src/utils/categories/extended.ts`
- `src/utils/pricing/scopeRecogniser.ts`

---

## Rate Source
All rates are Rawlinsons/Cordell 2024/2025 base rates for Australian residential construction.

## All 43 Categories

### 🚿 Wet Areas & Interior
| # | Category | ID | Key Rates |
|---|---|---|---|
| 1 | Bathroom / Wet Areas | wet-areas | Demo $180/m², Tile $95/m², Waterproof $55/m² |
| 2 | Kitchen | kitchen | Demo $150/m², Plumbing rough-in $2,200, Electrical $1,500 |
| 3 | Laundry | laundry | Demo $120/m², Plumbing rough-in $1,800, Tiling $85/m² |
| 4 | Toilet / WC | toilet | Demo $120/m², Plumbing rough-in $1,200 |
| 5 | Flooring | flooring | Timber $120/m², Tiles $95/m², Carpet $65/m² |
| 6 | Painting | painting | Interior $18/m², Exterior $22/m² |

### 🏗️ Structural & Build
| # | Category | ID | Key Rates |
|---|---|---|---|
| 7 | Demolition | demolition | Internal $150/m², Partial $220/m² |
| 8 | Structural | structural | Beam install $4,500-$8,500 |
| 9 | Internal Walls | internal-walls | Stud wall $85/m², Plasterboard $45/m² |
| 10 | Ceilings | ceilings | Plasterboard $55/m², Bulkhead $120/lm |

### 🔧 Trades & Services
| # | Category | ID | Key Rates |
|---|---|---|---|
| 11 | Electrical | electrical | Switchboard $2,200, Rewire $85/point |
| 12 | Plumbing & Drainage | plumbing | HW system $2,500, Rough-in $1,800 |
| 13 | HVAC | hvac | Split $2,800, Ducted $12,500 |
| 14 | Waterproofing | waterproofing | Membrane $55/m² |
| 15 | Insulation | insulation | Ceiling batts $18/m², Wall $25/m² |

### 🏡 External & Landscape
| # | Category | ID | Key Rates |
|---|---|---|---|
| 16 | Decking | decking | Merbau $380/m², Composite $420/m² |
| 17 | Paving & Driveways | paving | Concrete $130/m², Pavers $160/m² |
| 18 | Concreting | concreting | Slab $110/m², Paths $95/m² |
| 19 | Fencing & Gates | fencing | Timber $120/lm, Colorbond $150/lm |
| 20 | Landscaping | landscaping | Turf $25/m², Garden beds $85/m² |

### 🏠 Roofing & Exterior
| # | Category | ID | Key Rates |
|---|---|---|---|
| 21 | Roofing | roofing | Colorbond $120/m², Tile $95/m² |
| 22 | Rendering | rendering | Cement $65/m², Acrylic $75/m² |
| 23 | Cladding | cladding | Weatherboard $110/m², Fibre cement $95/m² |

### 🪟 Doors, Windows & Joinery
| # | Category | ID | Key Rates |
|---|---|---|---|
| 24 | Windows & Doors | windows-doors | Window $850/unit, Door $650/unit |
| 25 | Cabinetry & Joinery | cabinetry | BIR $2,200, Custom $3,500 |

### 📡 Specialist
| # | Category | ID | Key Rates |
|---|---|---|---|
| 26 | Fire & Safety | fire-safety | Smoke alarms $150/unit |

## Category Data Structure
Each category contains:
- `id`, `label`, `icon`, `group`
- `archetype`: 'assembly' | 'trade' | 'element' | 'compliance'
- `dimensionMode`: controls dimension fields
- `usesParametric`: when true, shows BoQ unit picker
- `supportsPcItems`: when false, PC Items table hidden
- `questions[]`, `stages[]`, `relations[]`
- `inclusions[]`, `exclusions[]`, `pcItems[]`