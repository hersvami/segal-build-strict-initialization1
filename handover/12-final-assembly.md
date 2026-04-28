# 12 — Final Assembly

> **⚠️ STOP — THIS IS THE FINAL ASSEMBLY MODULE. READ EVERY WORD BEFORE DOING ANYTHING:**
>
> **CRITICAL RULES — DO NOT IGNORE:**
> 1. **You do NOT have access to the code** — you MUST ask the user for every file
> 2. **NEVER create files from scratch** — always ask "Please parametric: [filename]" first
> 3. **READ each file before editing** — never overwrite without reading the existing content
> 4. **ASK for files in the exact order below**
> 5. **BUILD after each phase** — verify it compiles before moving to the next phase
> 6. **If a file already exists, READ it first** — don't recreate
> 7. **Only touch files listed in each phase**
>
> **AI INSTRUCTION:** This module tells you how to build the COMPLETE Segal Build application.

---

## Assembly Order (Build in this exact sequence)

### Phase 1: Foundation
**Ask user for these files:**
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `index.html`
- `src/main.tsx`
- `src/index.css`

**What you're building:** The project skeleton.

---

### Phase 2: Types & Constants
**Ask user for these files:**
- `src/types/domain.ts`
- `src/types/appState.ts`
- `src/constants/companies.ts`

**Key rules:**
- `Variation.documentType` must be `'quote' | 'variation'`
- `Project` must have: heroPhoto optional field

---

### Phase 3: Utilities & Logic
**Ask user for these files:**
- `src/utils/helpers.ts`
- `src/utils/services.ts`
- `src/logic/state.ts`

**Key rules:**
- Gemini cascade: flash → flash-lite → 1.5-flash → keyword fallback
- NO paid Gemini models
- State version check: APP_VERSION = "2.0"

---

### Phase 4: Pricing Engine
**Ask user for these files:**
- `src/utils/categories/types.ts`
- `src/utils/categories/core.ts`
- `src/utils/categories/extended.ts`
- `src/utils/pricing/engine.ts`
- `src/utils/pricing/quoteCalculator.ts`
- `src/utils/pricing/scopeRecogniser.ts`

**Key rules:**
- Formula: Trade Cost → +OH% → +Profit% → +Contingency% → +GST 10% → Total
- Default OH: 12%, Profit: 15%

---

### Phase 5: Core Components
**Ask user for these files:**
- `src/components/Sidebar.tsx`
- `src/components/WelcomeScreen.tsx`
- `src/components/ProjectForm.tsx`

---

### Phase 6: Variation Builder
**Ask user for these files:**
- `src/components/VariationBuilder.tsx`

---

### Phase 7: Report Views
**Ask user for these files:**
- `src/components/report/VariationReport.tsx`
- `src/components/report/BuilderView.tsx`
- `src/components/report/CustomerView.tsx`
- `src/components/report/ProgressHub.tsx`
- `src/components/report/ReportSendModal.tsx`

---

### Phase 8: Main App
**Ask user for these files:**
- `src/App.tsx`

**Verify:** `npm run build` succeeds.
