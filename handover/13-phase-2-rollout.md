# Phase 2 Rollout Plan — The Bathroom Problem

## The Problem
The approved direction is now:
1. Do not hide or block trades just because they commonly relate to an assembly.
2. Keep `bundles` only as **soft AI hints / metadata**, not as UI control logic.
3. Use **one intelligent recognition pass** to detect all relevant trades for the specific project.
4. Pre-fill each detected trade with project-specific items, then let the builder edit.
5. Generate a **trade-specific scope** for each trade card.
6. Respect completely different dimension models per archetype.

## 6-Step Execution Plan (Greenlit)

**Step 1: Trade Recognition, Add Flow & Scope Specificity** (✅ Completed)
- One AI recognition call returns all relevant trades
- `bundles` remain as soft AI hints only
- Detected trade IDs normalised against category registry
- Duplicate detections merged
- Each trade gets a short trade-specific scope

**Step 2: Universal Estimator Engine (Pivoted)**
- Create `src/utils/pricing/estimatorEngine.ts` to handle generic estimating logic
- Replace static trade templates with reusable logic for all categories (decks, garages, new builds, etc.)
- Auto-generate supporting works (waste, cleaning, compliance) for every trade
- Ensure all items mentioned in scope are priced and customer-visible

**Step 3: Archetype-Aware UI & Question System**
- Replace generic dimension form with logic-aware renderer
- Ask only relevant questions based on pricing variables (area, linear, supply/install, etc.)
- Mark scopes as "Needs estimator inputs" before pricing

**Step 4: Project Scope vs Category Scope Separation**
- Global "Project Scope" field for overall narrative
- Unique "Category Scope" generated from specific logic/answers
- AI "Polish Category Scope" button per item

**Step 5: Realistic Rate Library & Audit**
- Expand all categories with verified 2025 Australian market rates
- Implement Material Quality Multiplier (Standard/Mid/Premium)

**Step 6: BoQ, Variations & PDF Polish**
- Support variations with before/after diffs
- PDF export with full transparency of all support trades
- Final end-to-end documentation audit

**Workflow Discipline**
- One focused commit per step
- After each step: run `npm run build`, verify, update handover, then STOP
