# 18 - Field Readiness Implementation Plan

> AI instruction: Use this plan to continue the estimator rollout without jumping ahead. Work one section at a time, save every file immediately, run `build_project`, update handover notes, then stop for review.

---

## Current Status

Segal Build is usable as a builder-assisted quoting tool, but it is not yet a fully autonomous estimator. The current app can detect many common trades, generate editable BoQ lines, price scopes, and export customer-facing documents. The remaining work is about broadening the smart logic, improving dimensional reasoning, and marking high-risk work for estimator review.

---

## Non-Negotiable Rules

1. Keep all React/source files under 300 lines. If a file grows past 300 lines, split it before adding more logic.
2. Read before editing.
3. Save every change to disk immediately.
4. Run `build_project` after each implementation block.
5. Update the relevant handover file after every completed block.
6. Do not claim official QS, HIA, MBA, Rawlinsons, or Cordell certification unless a licensed dataset is supplied.
7. Keep rates as editable defaults with transparent inclusions/exclusions.

---

## Immediate Technical Debt Before Feature Work

### A. Split Oversized Files

`src/components/variationBuilder/Editors.tsx` was over the 300-line target after recent UI additions. It has now been split.

Completed split:
- `Editors.tsx` - shell and composition only (99 lines)
- `DimensionModeInputs.tsx` - area / linear / wall / item / roof / none controls (70 lines)
- `ScopeDescriptionPanel.tsx` - category-scope polish/reset UI (58 lines)
- keep `ParametricEditor.tsx`, `PCItemEditor.tsx`, `EditableList.tsx` as-is

Acceptance:
- All new files under 300 lines ✅
- `build_project` passes ✅

---

## Block 1 - Expand Smart Contextual Trade Chains

Goal: Move from a few smart scenarios to all major field scenarios.

File focus:
- `src/utils/ai/smartItemSelector.ts`
- `src/utils/ai/tradeAnalyser.ts`
- `src/utils/pricing/tradeChain.ts`

Add contextual chains for:
- kitchen renovation
- laundry renovation
- toilet / WC renovation
- pools
- pergola / patio
- retaining walls
- underpinning
- steel framing
- second storey
- granny flat
- multi-unit
- cladding / rendering / roof repairs / gutters

Acceptance:
- A rough scope mentioning each scenario produces the expected priced trade categories.
- Room assemblies remain context/manual templates, not auto-priced assemblies.
- `build_project` passes.

Status: ✅ Completed first pass for kitchen, laundry, toilet/WC, pools, pergola/patio, retaining walls, underpinning, steel framing, second storey, granny flat, multi-unit, cladding/rendering and roof repairs/gutters. `tradeChain.ts` now has expanded preceding/following suggestions for those categories.

---

## Block 2 - Expand Smart BoQ Item Selection

Goal: For each detected trade, select likely BoQ items from the text, not just generic defaults.

File focus:
- `src/utils/ai/smartItemSelector.ts`
- `src/utils/pricing/parametricUnits.ts`
- `src/utils/pricing/parametricUnitsPart2.ts`

Priority examples:
- retaining wall: excavation, posts, sleepers/blocks, drainage aggregate, ag pipe, footings, engineering note if high
- pool: excavation, shell, filtration, coping, fencing, electrical, landscaping
- kitchen: cabinetry, benchtop, sink/tap, appliance connection, splashback, painting, flooring if mentioned
- laundry/toilet: plumbing, waterproofing, tiling, cabinetry, electrical where needed
- roof repairs/gutters: flashing, ridge cap, gutters, downpipes, sarking, access/safety

Acceptance:
- At least one test phrase per major scenario returns the correct BoQ items.
- No glass splashback items route to `windowsDoors`.
- `build_project` passes.

Status: ✅ Completed first pass. `smartItemSelector.ts` now selects BoQ items for major scenarios above. `parametricUnitsPart2.ts` now includes retaining wall, underpinning, steel framing, pool, second storey, granny flat and multi-unit items. `src/utils/pricing/smartItemSelection.ts` re-exports the selector for pricing-layer imports.

---

## Block 3 - Improve Dimension Propagation

Goal: Dimensions should carry through related trades intelligently.

File focus:
- `src/components/VariationBuilder.tsx`
- `src/components/variationBuilder/scopePricing.ts`
- future `DimensionModeInputs.tsx`

Rules to implement:
- bathroom floor area feeds tiling, waterproofing, painting, plumbing fixture assumptions differently
- garage conversion area feeds flooring, internal walls, insulation, painting, electrical defaults
- roof uses pitch-adjusted surface area for roofing items
- fencing uses linear metres
- retaining walls use length x height
- painting distinguishes wall area, ceiling area, and trim count

Acceptance:
- Editing one relevant scope updates compatible related scopes without overwriting incompatible modes.
- `build_project` passes.

Status: ✅ Completed and internally test-covered. Added `src/utils/pricing/dimensionPropagation.ts` to map source dimensions into related scopes and update parametric item quantities. `VariationBuilder.tsx` now uses it when a scope changes. `createScopeFromCategory.ts` now applies dimension-driven quantities on scope creation. Results saved in `handover/19-estimator-test-results.md`.

---

## Block 4 - Add Estimator Review Flags

Goal: High-risk work must be visibly marked before quote issue.

File focus:
- new `src/utils/pricing/reviewFlags.ts`
- `src/components/variationBuilder/PricingStep.tsx`
- report components later

Flags:
- structural review required
- engineering required
- permit likely
- supplier quote required
- site inspection required
- high variance / provisional estimate

Trigger examples:
- structural, underpinning, retainingWalls over threshold, pools, secondStorey, multiUnit, grannyFlat
- difficult access
- unknown quantities
- premium / custom selections

Acceptance:
- Flags show in builder view before save.
- Flags do not block saving, but warn clearly.
- `build_project` passes.

Status: ✅ Completed first pass. Added `src/utils/pricing/reviewFlags.ts`, surfaced flags in `PricingStep.tsx` before save, and summarized flags in `BuilderView.tsx`. Flags warn without blocking.

---

## Block 5 - Improve Customer-Facing Transparency

Goal: Customer output should be clear without overwhelming them.

File focus:
- `src/components/report/CustomerViewParts.tsx`
- `src/utils/pdfGenerator.ts`
- `src/components/report/BuilderView.tsx`

Improve:
- group inclusions, exclusions, assumptions, PC items, and BoQ lines cleanly
- simplify customer wording
- retain detailed notes in builder view

Acceptance:
- Customer view reads professionally.
- PDF includes key inclusions/exclusions without becoming too long.
- `build_project` passes.

---

## Block 6 - Internal Test Suite

Goal: Build repeatable scenario checks for estimator logic.

File focus:
- new `src/utils/ai/smartItemSelector.testData.ts` or similar no-runtime helper

Scenarios:
- bathroom renovation
- kitchen renovation
- laundry renovation
- toilet renovation
- garage conversion
- deck
- fence
- roof replacement
- retaining wall
- pool
- second-storey extension
- granny flat

Acceptance:
- Each scenario documents expected trade categories and expected BoQ items.
- Manual output report is produced after running/inspecting the helper.
- `build_project` passes.

---

## Recommended Order

1. Split oversized files.
2. Expand contextual trade chains.
3. Expand BoQ item selection.
4. Improve dimension propagation.
5. Add estimator review flags.
6. Improve customer output.
7. Add/maintain internal test scenarios.
