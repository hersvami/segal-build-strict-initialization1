# 15 — Handover to Next AI Session
_Last updated: End of Session 10 — Phase 2 + PDF Export complete_

> **AI INSTRUCTION — READ THIS FIRST, IN FULL, BEFORE TOUCHING ANYTHING.**

---

## 🚨 CRITICAL RULES — DO NOT BREAK THESE

1. **Work in 8-minute windows.** When time is up, STOP, give a report, and wait for next green light.
2. **Save every change to disk immediately.** Never batch saves. Use `create_file` or `edit_file` after every change.
3. **Files must be under 300 lines.** Split into modules if needed (see how `core.ts` → `corePart2.ts` + `corePart3.ts` is done).
4. **Always run `build_project` after a change.** Never claim a build passed without running the tool.
5. **Update handover docs immediately after every change.** Do not let the docs drift from the code.
6. **Acknowledge instructions and wait for green light.** Do not start work without explicit approval.
7. **Read before editing.** Use `read_file` to check current state before any `edit_file`.
8. **Never invent file paths.** Use `list_files` to verify what exists.

---

## 🎯 What This App Is

**Segal Build** is a professional construction quoting and variation management app for Victorian Australian domestic builders.

- **Live URL:** https://segal-build-app.web.app
- **Repo:** https://github.com/hersvami/phase-2-rollout-execution
- **Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + Firebase Hosting
- **AI:** Google Gemini FREE tier only (cascade with keyword fallback)
- **State:** localStorage (no Firebase database yet)
- **Build output:** Single-file HTML (~1.2MB with PDF library)

---

## 📥 Fetching Files from the Repo

**If a file is missing from disk, fetch it from the GitHub repo before recreating it.**

### Repo URL Pattern
```
https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/main/{path-to-file}
```

### Examples
- `https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/main/src/App.tsx`
- `https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/main/src/utils/categories/core.ts`
- `https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/main/handover/00-index.md`

### How to Fetch
Use the `web_fetch` tool with the raw GitHub URL:
```
web_fetch:
  url: https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/main/src/utils/ai/tradeAnalyser.ts
  format: text
```

### Rules When Fetching
1. **Verify the file is actually missing** — use `list_files` first
2. **Do not fetch files that exist on disk** — read them with `read_file` instead
3. **Some files may be too large to fetch in one call** — if truncated, ask the user to provide them directly
4. **The repo may be ahead of or behind your disk** — when in doubt, ask the user which is the source of truth
5. **The repo's handover/ folder may be older than your disk** — Session 10's restructured handover (with this file) may not yet be pushed
6. **Do not push to the repo** — you do not have permission. Only the user does that.

### When to Ask the User Instead
- If the file fetch returns garbled/truncated content
- If the file path doesn't exist in the repo
- If the user has a newer version they want to provide directly
- If you're unsure whether disk or repo is the truth source

---

## 📂 Where to Start

### Step 1: Read these handover files in order
1. `handover/00-index.md` — Master index
2. `handover/01-overview.md` — What the app is
3. `handover/02-file-structure.md` — Every file on disk
4. `handover/03-features.md` — Built vs planned
5. `handover/11-phase2-roadmap.md` — Current roadmap status
6. `handover/12-feedback-log.md` — All past decisions (DO NOT REPEAT MISTAKES)
7. `handover/13-required-fixes.md` — Must-not-regress rules
8. `handover/14-estimator-spec.md` — Strategic Victorian Estimator direction

### Step 2: Verify the build still works
```
build_project
```
Expected: ✅ Pass with `dist/index.html` ~1.2MB

### Step 3: Ask the user what they want to work on
Do NOT assume. Ask first.

---

## ✅ What Is COMPLETE (as of Session 10)

### Core Application
- ✅ Multi-company support (Segal Build + Segval)
- ✅ Project CRUD with hero photo
- ✅ 5-channel welcome message system
- ✅ 5-step variation wizard (Baseline → Scope → Details → Pricing → Review)
- ✅ AI trade recognition (Gemini cascade + keyword fallback)
- ✅ 33+ trade categories (4 migrated to Phase 2 catX archetype system)
- ✅ Parametric BoQ with 50+ Rawlinsons-aligned units
- ✅ OH + Profit + Contingency + GST pricing pipeline
- ✅ Project baseline (area, storeys, access, ceiling height)
- ✅ Baseline multipliers (scaffolding, site access surcharge)
- ✅ External quote baseline (for non-app jobs)
- ✅ 3-tab report view (Builder / Customer / Progress)
- ✅ Progress photos and updates

### Phase 2 Architectural Steps (Steps A-E)
- ✅ **Step A:** Victorian Estimator system prompt in `tradeAnalyser.ts`
- ✅ **Step B:** Trade Chain logic in `tradeChain.ts` + UI suggestions
- ✅ **Step C:** Compliance refs on all parametric units (AS 3740, AS/NZS 3000, etc.)
- ✅ **Step D:** Phase Grouping in BoQ (Preparation/Structure/Services/Finishes/External)
- ✅ **Step E:** Rate Override Mechanism with persistent justification notes

### Beyond Phase 2
- ✅ ReportSendModal — 5-channel quote delivery (Gmail, Mail, Copy, WhatsApp, SMS)
- ✅ PDF Export with company letterhead, phase-grouped BoQ, T&Cs
- ✅ Phase field on all parametric units (explicit grouping)

---

## 🔜 What Remains (Optional Next Steps)

### High Value
1. **Improve Customer-Facing Transparency** — review flags and BoQ transparency exist; customer/PDF wording needs polish.
   - Files: `CustomerViewParts.tsx`, `pdfGenerator.ts`, `BuilderView.tsx`
   - Effort: 1-2 × 8-min blocks

2. **Full Rawlinsons VIC 2025 Rate Audit** — current rates are reasonable but not officially audited
   - Files: `parametricUnits.ts`, `parametricUnitsPart2.ts`, `core.ts`, `corePart2.ts`, `corePart3.ts`
   - Effort: 3+ × 8-min blocks (large)

3. **BuilderView Enhancement** — full action log with inline notes input
   - File: `src/components/report/BuilderView.tsx`
   - Effort: 1-2 × 8-min blocks

### Completed Technical Debt
1. **Split Oversized Details Editor** — completed.
   - Files: `src/components/variationBuilder/Editors.tsx`, new `DimensionModeInputs.tsx`, new `ScopeDescriptionPanel.tsx`

2. **Expand Smart Estimator Chains + BoQ Selection** — completed first pass for kitchen, laundry, toilet/WC, pools, pergola, retaining walls, underpinning, steel framing, second storey, granny flat, multi-unit, cladding/rendering and roof repairs/gutters.
   - Files: `src/utils/ai/smartItemSelector.ts`, `src/utils/pricing/smartItemSelection.ts`, `src/utils/pricing/tradeChain.ts`, `src/utils/pricing/parametricUnitsPart2.ts`

3. **Dimension Propagation First Pass** — completed.
   - Files: `src/utils/pricing/dimensionPropagation.ts`, `src/components/VariationBuilder.tsx`, `src/components/variationBuilder/createScopeFromCategory.ts`

4. **Dimension Propagation Internal Tests** — completed for retaining walls, pitched roof and garage conversion in `runDimensionPropagationSelfTest()`.

5. **Estimator Review Flags** — completed first pass.
   - Files: `src/utils/pricing/reviewFlags.ts`, `src/components/variationBuilder/PricingStep.tsx`, `src/components/report/BuilderView.tsx`

### Medium Value
5. **Bundle Hiding Logic** — when assembly is added, hide bundled trades from suggestions
   - Files: AI scope detection + UI filtering
   - Effort: 1-2 × 8-min blocks

6. **Comprehensive Trade Chain for All 43 Categories** — current chain only covers 15 categories
   - File: `src/utils/pricing/tradeChain.ts`
   - Effort: 1-2 × 8-min blocks

7. **Migrate Remaining 39 Categories to catX()** — only 4 are migrated
   - Files: `core.ts`, `corePart2.ts`, `corePart3.ts`, `extended.ts`
   - Effort: 3+ × 8-min blocks

### Future Phases
7. **Firebase Firestore** — replace localStorage with cloud database
8. **Authentication** — builder vs customer roles
9. **Customer Portal** — view/approve quotes online
10. **Variation cost tracking** — running total vs original quote
11. **CPI auto-escalation** — ABS quarterly rate updates
12. **Xero/MYOB integration**
13. **Offline mode** — service worker for field use

---

## 🗂️ File Structure Quick Reference

### Entry Points
- `src/main.tsx` — React DOM entry
- `src/App.tsx` — Main app routing + state

### Types
- `src/types/domain.ts` — All domain types (Project, Variation, QuoteScope, etc.)
- `src/types/appState.ts` — App state shape

### State + Logic
- `src/logic/state.ts` — localStorage persistence + CRUD helpers
- `src/utils/helpers.ts` — UUID, currency, exports
- `src/utils/services.ts` — Gemini cascade + Cloudinary

### Categories (43 total, split for 300-line rule)
- `src/utils/categories/types.ts` — `cat()` and `catX()` factories
- `src/utils/categories/core.ts` — 10 core categories
- `src/utils/categories/corePart2.ts` — 10 more
- `src/utils/categories/corePart3.ts` — 6 + 4 builds
- `src/utils/categories/extended.ts` — 7 extended

### Pricing
- `src/utils/pricing/parametricUnits.ts` — Unit library type + electrical/plumbing/tiling
- `src/utils/pricing/parametricUnitsPart2.ts` — All other parametric units
- `src/utils/pricing/quoteCalcul