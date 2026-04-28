# 16 — Universal Estimator Engine

> **AI INSTRUCTION:** This is the core architectural spec for the reusable logic layer. Every category (trade, assembly, build package) must pass through this engine. Do not use trade-specific templates.

---

## The Pivot: Logic Over Templates

The app is moving away from "bathroom templates" or "decking templates". Instead, it uses a **Universal Estimator Engine** that applies the same reasoning to all categories:

1.  **Input:** Category ID + Attributes (archetype, dimensionMode).
2.  **Logic:** Identify missing pricing variables (quality, access, removal, compliance).
3.  **UI:** Ask only relevant questions to fill those variables.
4.  **Pricing:** Base Rate × Qty × Generic Multipliers (Quality/Access/Complexity).
5.  **Output:** Main trades + individual priced support trades (invisible works).

---

## Universal Pricing Variables

Every priced scope should ideally know:
- **Basis:** each, m², lm, allowance
- **Mode:** supply only, install only, supply and install
- **Quality:** standard, mid, premium, high-end
- **Access:** easy, moderate, difficult
- **Condition:** good, minor prep, major prep, removal required
- **Lifecycle:** testing, inspection, certification, waste, cleaning

---

## Supporting Work Rules (Generic)

These rules apply across **all** categories:

| Trigger | Auto-Generated Support Scopes |
|---|---|
| `existingRemoval === yes` | Demolition + Skip Hire + Cleaning |
| `isWetArea === yes` | Waterproofing + Flood Test + Caulking |
| `isLicensedTrade === yes` | Compliance Certificate + Final Inspection |
| `isExternal === yes` | Site Access/Safety + Rubbish Disposal |
| `requiresFinish === yes` | Caulking + Trade Clean |

---

## Implementation Rules

1.  **Separate Costs:** Support works must never be hidden inside another trade. They must be separate customer-visible priced items.
2.  **No Certainty Without Inputs:** If key variables (like area or quality) are missing, the scope must be marked "Needs estimator inputs" and pricing should wait.
3.  **Generic Multipliers:** Quality and Access loading must apply to the base rate calculation of all items.
4.  **Reusable Formulas:** Use a shared math layer for area/linear calculations so that Decks, Garages, and Extensions use the same logic.

---

## Status: Starting Phase 2 Step 2
- Engine file: `src/utils/pricing/estimatorEngine.ts` ✅ DONE
- UI Wiring: `CategoryQuestions.tsx` ✅ DONE — generic estimator questions render from archetype/dimension metadata and contextual scope signals.
- Multiplier Wiring: `scopePricing.ts` ✅ DONE — material quality / supply-install mode multipliers apply to stage pricing.
- Dimension-Aware UI: `Editors.tsx` ✅ DONE — area, linear, wall, room, item, roof and none modes render different inputs. Roof mode captures pitch/material/condition.
- Smart Item Selection: `src/utils/ai/smartItemSelector.ts` ✅ EXPANDED — covers bathroom/wet-area, kitchen, laundry, toilet/WC, garage conversion, fencing, decking, roofing, glass splashbacks, pools, pergola, retaining walls, underpinning, steel framing, second storey, granny flat, multi-unit and cladding/rendering scenarios.
- Rate Transparency: `parametricUnits.ts` ✅ DONE — units now expose category-level inclusions/exclusions for builder/customer transparency.

## Remaining Engine Work
- Add deeper regression tests for smart trade-chain and BoQ item selection scenarios.
- Dimension Propagation: `src/utils/pricing/dimensionPropagation.ts` ✅ DONE — maps dimensions across related scopes, updates parametric quantities, and includes internal self-tests for retaining wall, pitched roof and garage conversion cases.
- Estimator Review Flags: `src/utils/pricing/reviewFlags.ts` ✅ DONE first pass — flags engineering, permits, supplier quotes, site inspection, high value/provisional scope and missing quantities.
