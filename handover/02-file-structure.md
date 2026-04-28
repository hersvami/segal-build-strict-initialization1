# 02 — File Structure

> **⚠️ STOP — CRITICAL RULES:**
> 1. **You do NOT have access to the code** — you MUST ask the user for files
> 2. **NEVER create from scratch** — ask "Please provide: [filename]" first
> 3. **READ before editing** — never overwrite without reading
> 4. **Only work on files in your task scope** — don't touch unrelated files
> 5. **UPDATE THIS DOCUMENT** — if you create/delete a file, add/remove it here
>
> **AI INSTRUCTION:** This module lists every file in the project. Use this to know which files to ASK THE USER for when working on a specific area.

---

## Other Modules You May Need
- What features exist: `handover/03-features.md`
- Data types: `handover/06-data-types.md`
- This is 1 of 14 modules — see `handover/00-index.md` for the full list

## Files To Request
- Request files based on the section below that matches your task
- For the full app: see `handover/12-final-assembly.md`

---

## Root Files
| File | Purpose |
|---|---|
| `index.html` | Entry HTML with Segal Build title |
| `firebase.json` | Firebase hosting config with no-cache headers (deploy only) |
| `.firebaserc` | Links to Firebase project: segal-build-app (deploy only) |
| `package.json` | Dependencies and scripts |
| `vite.config.ts` | Vite config with singlefile plugin |
| `tsconfig.json` | TypeScript configuration |

## Source Files

### Entry Points
| File | Purpose |
|---|---|
| `src/main.tsx` | React DOM entry point |
| `src/index.css` | Tailwind CSS v4 import |
| `src/App.tsx` | **Main app** — routing, state, project/variation management (~280 lines) |

### Types
| File | Purpose |
|---|---|
| `src/types/domain.ts` | All data types: Project, Variation, QuoteScope, PCItem, ParametricItem (~210 lines) |
| `src/types/appState.ts` | Application state shape (~15 lines) |

### Constants
| File | Purpose |
|---|---|
| `src/constants/companies.ts` | Company configs: Segal Build + Segval (~45 lines) |

### Logic
| File | Purpose |
|---|---|
| `src/logic/state.ts` | localStorage persistence, project CRUD, variation management (~120 lines) |

### Utilities
| File | Purpose |
|---|---|
| `src/utils/helpers.ts` | UUID generator, currency formatter, export, cn() (~50 lines) |
| `src/utils/cn.ts` | cn() utility (re-export) |
| `src/utils/services.ts` | Gemini AI (free cascade), Cloudinary upload (~200 lines) |
| `src/utils/pdfGenerator.ts` | jsPDF + autotable generator for customer-facing PDF export |

### AI
| File | Purpose |
|---|---|
| `src/utils/ai/tradeAnalyser.ts` | Gemini trade recognition + keyword fallback, pre-fills parametric items (~250 lines) |
| `src/utils/ai/tradeNormaliser.ts` | Trade ID normalisation, scope summary builder, deduplication (~80 lines) |
| `src/utils/ai/smartItemSelector.ts` | Smart contextual trade chains and BoQ item selection logic |

### Categories (5 files — split for 300-line rule)
| File | Purpose |
|---|---|
| `src/utils/categories/types.ts` | `CategoryArchetype`, `cat()` (backwards-compat), `catX()` (explicit archetype) (~155 lines) |
| `src/utils/categories/core.ts` | Core categories + imports Part2/Part3/Builds (~120 lines) |
| `src/utils/categories/corePart2.ts` | 10 more core categories (~200 lines) |
| `src/utils/categories/corePart3.ts` | Final 6 + 4 build categories (~150 lines) |
| `src/utils/categories/extended.ts` | Extended categories + ALL_CATEGORIES + getCategoryById + searchCategories (~200 lines) |

### Pricing (12 files)
| File | Purpose |
|---|---|
| `src/utils/pricing/engine.ts` | Solution generator + scope-total helpers (~120 lines) |
| `src/utils/pricing/quoteCalculator.ts` | OH + Profit + Contingency + GST (~60 lines) |
| `src/utils/pricing/scopeRecogniser.ts` | Keyword scope classification + category relations (~120 lines) |
| `src/utils/pricing/estimatorEngine.ts` | Universal Estimator Engine logic for all categories (~150 lines) |
| `src/utils/pricing/parametricUnits.ts` | Parametric unit library Part 1 + helpers + rate transparency (~250 lines) |
| `src/utils/pricing/parametricUnitsPart2.ts` | Parametric unit library Part 2 (~116 lines) |
| `src/utils/pricing/baselineMultipliers.ts` | Project baseline → scaffolding cost + site access labour multiplier (~80 lines) |
| `src/utils/pricing/tradeChain.ts` | Trade chain suggestions — preceding/following trades for 15+ categories (~130 lines) |
| `src/utils/pricing/smartItemSelection.ts` | Pricing-layer re-export for smart trade-chain and BoQ item selector |
| `src/utils/pricing/dimensionPropagation.ts` | Maps source dimensions into related scopes and updates BoQ quantities (~149 lines) |
| `src/utils/pricing/reviewFlags.ts` | Generates non-blocking estimator review warnings for high-risk scopes |
| `src/utils/pricing/estimatorScenarioTests.ts` | Deterministic internal test suite for estimator scenarios |

### Testing
| File | Purpose |
|---|---|
| `src/utils/testing/testRunner.ts` | Aggregates all internal scenario tests into one callable runner |

### Handover Additions
| File | Purpose |
|---|---|
| `handover/17-session-boot-sequence.md` | Strict repo sync instructions using GitHub API base64 fetches |
| `handover/18-field-readiness-plan.md` | Workable plan for field-readiness rollout and remaining estimator logic |
| `handover/19-estimator-test-results.md` | Internal estimator scenario test results and build status |

### Components (root level — 10 files)
| File | Purpose |
|---|---|
| `src/components/Sidebar.tsx` | Left panel — company logo, switcher, project list, quote/variation buttons (~150 lines) |
| `src/components/WelcomeScreen.tsx` | Landing page with company branding and features grid (~80 lines) |
| `src/components/ProjectForm.tsx` | New project form with hero photo capture (~85 lines) |
| `src/components/ProjectChat.tsx` | Internal notes + contact customer tabs (~80 lines) |
| `src/components/VariationBuilder.tsx` | 5-step wizard shell — wires all state, handlers, step navigation (~244 lines) |
| `src/components/PhotoCapture.tsx` | Upload/Take Photo component with Cloudinary + base64 fallback (~120 lines) |
| `src/components/LoadingSpinner.tsx` | Reusable spinner (~15 lines) |
| `src/components/ExternalQuoteModal.tsx` | External quote baseline for non-app jobs (~85 lines) |
| `src/components/SendWelcomeEmailModal.tsx` | 5-channel welcome message sender with preview (~120 lines) |
| `src/components/welcomeMessages.ts` | Email + SMS message builders (~135 lines) |

### Variation Builder Sub-Components (22 files)
| File | Purpose |
|---|---|
| `src/components/variationBuilder/builderShared.ts` | Step types, default baseline, category grouping, moveStep, readGeminiKey (~50 lines) |
| `src/components/variationBuilder/builderDraft.ts` | Builder draft load/save/clear for local persistence (~40 lines) |
| `src/components/variationBuilder/BuilderHeader.tsx` | Wizard header, step pills, baseline summary (~55 lines) |
| `src/components/variationBuilder/BuilderStepContent.tsx` | Routes each wizard step to the right sub-component (~120 lines) |
| `src/components/variationBuilder/BaselineStep.tsx` | Project baseline step (area, storeys, access, ceiling height) (~100 lines) |
| `src/components/variationBuilder/ScopeStep.tsx` | Step 2 container — assembles input, detected trades, browser, added scopes (~90 lines) |
| `src/components/variationBuilder/ScopeInputPanel.tsx` | Scope textarea, recognise/polish buttons, Gemini key UI, variation meta (~170 lines) |
| `src/components/variationBuilder/TradeAnalysisPanel.tsx` | Detected trade summary cards with Add / Remove / Add All (~140 lines) |
| `src/components/variationBuilder/CategoryBrowserPanel.tsx` | Browse-all UI with manual template labels and pricing badges (~100 lines) |
| `src/components/variationBuilder/AddedScopesPanel.tsx` | Scope-step review of already-added scopes (~55 lines) |
| `src/components/variationBuilder/CategoryInfoPanel.tsx` | Expandable "What's inside this category?" panel (~80 lines) |
| `src/components/variationBuilder/Editors.tsx` | ScopeDetailEditor — shell, stages, phase BoQ, inclusions/exclusions (~100 lines) |
| `src/components/variationBuilder/DimensionModeInputs.tsx` | Dimension-mode renderer for area, linear, wall, room, item, roof and none inputs (~70 lines) |
| `src/components/variationBuilder/ScopeDescriptionPanel.tsx` | Category-scope description editor with polish/reset actions (~58 lines) |
| `src/components/variationBuilder/CategoryQuestions.tsx` | Renders category-specific and estimator questions in Details (~70 lines) |
| `src/components/variationBuilder/ParametricEditor.tsx` | Bill-of-Quantities unit picker with table UI (~145 lines) |
| `src/components/variationBuilder/EditableList.tsx` | Shared editable Inclusion / Exclusion list (~85 lines) |
| `src/components/variationBuilder/PCItemEditor.tsx` | PC items table with add/remove (~55 lines) |
| `src/components/variationBuilder/DimensionInput.tsx` | Numeric m / lm input (~20 lines) |
| `src/components/variationBuilder/PricingStep.tsx` | Pricing step with estimator review flags panel |
| `src/components/variationBuilder/createScopeFromCategory.ts` | Creates QuoteScope from category metadata with smart defaults |
| `src/components/variationBuilder/scopePricing.ts` | Stage cost calc with estimator multiplier support |

### Report Components (6 files)
| File | Purpose |
|---|---|
| `src/components/report/VariationReport.tsx` | Report wrapper — tabs, PDF, send, status badge |
| `src/components/report/BuilderView.tsx` | Internal builder view — costs, flags, notes |
| `src/components/report/CustomerView.tsx` | Customer-facing document preview |
| `src/components/report/CustomerViewParts.tsx` | BoQ, inclusions, exclusions, PC items for customer view |
| `src/components/report/ProgressHub.tsx` | Progress photos and updates |
| `src/components/report/ReportSendModal.tsx` | 5-channel quote delivery |
