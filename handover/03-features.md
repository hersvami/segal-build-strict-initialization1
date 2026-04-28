# Current Features

## Phase 1.0 — Complete
- Multi-line project scope textarea with AI "Polish with Gemini" button
- Persistent Gemini API key input (saved to localStorage with "Restored from previous session" badge)
- Baseline project stepper (Quoted Area, Storeys, Site Access Difficulty, Default Ceiling Height)
- Parametric units library for trade-first BoQ pricing (m², lm, ea, allow)
- Full BoQ (Bill of Quantities) editor with add/remove lines, rates, subtotals
- Basic pricing engine wired to parametric library
- "Recognise Categories" button that suggests relevant Work Categories from scope text
- Add Category with archetype awareness (but UI not yet fully consuming it)
- **Welcome Message System:** 5-channel delivery (Gmail, Mail App, Copy, WhatsApp, SMS) with approved professional email body including company header (ABN, Licence), project details, customer email as project/login address, portal access credentials, "What Happens Next" workflow, and portal features list.

## Phase 2 Foundation — Complete
- New archetype system: 'assembly' | 'trade' | 'element' | 'compliance'
- Extended WorkCategory interface with:
  - dimensionMode
  - usesParametric
  - supportsPcItems
  - bundles: string[] (kept only as soft AI metadata)
- New `catX()` constructor for Phase 2 categories
- 4 pilot categories fully defined:
  - Bathroom Renovation (manual room template / assembly archetype)
  - Electrical Services (trade)
  - Internal Wall Linings (element)
  - Fire Safety Compliance (compliance)

## Phase 2 Architectural Alignment (Locked In)
- **Trade-First Recognition:** AI detects independent priced trades only
- **Trade-Specific Scope Text:** Each trade gets its own focused scope summary
- **Manual Room Templates:** Assemblies remain available for planning notes
- **Baseline Height:** Project baseline includes default ceiling height
- **Bathroom Question Coverage:** Bathroom details explicitly ask for shower-screen type
- **Victorian Estimator Prompt:** trade recognition prompt now explicitly lists the 9 trades that must be returned for a full bathroom renovation (demolition, plumbing, electrical, internalWalls, waterproofing, tiling, painting, cabinetry, windowsDoors), invisible trades (skip hire, caulking, cleaning, flood test, inspection, compliance certificates), and the exact output format from handover #14. Duplicate prompt code was removed so the active prompt now has valid category/unit context.
- **Trade Chain Suggestions:** detected trades now surface related preceding/following trade cards from `tradeChain.ts` with one-click add actions
- **Generic Lifecycle Support Works:** invisible/supporting works are now real priced categories across the app (`skipHire`, `caulking`, `cleaning`, `floodTesting`, `finalInspection`, `complianceCertificates`, `makeGood`) and are surfaced through lifecycle rules, AI fallback keywords, app-wide scope recognition, and Add All actions so they become separate customer-visible priced scopes.
- **Rate Override Notes:** pricing step now includes editable note field per stage; notes display in Builder View (rateOverrideNote on JobStage)
- **PDF Export:** jsPDF + autotable generator with company letterhead, phase-grouped BoQ, rate override notes, and T&Cs. Download button added to VariationReport. Build size now ~1.23MB.
- **AI Polish Feedback:** polish action now reports success, missing-key state, or Gemini failure instead of silently returning unchanged text.
- **Universal Estimator Engine Wiring:** generic estimator questions now render in Details from category archetype, dimension mode and parametric support. Material-quality and supply/install answers now feed pricing multipliers through `scopePricing.ts`.
- **Archetype-Aware Dimensions:** Details now renders dimension controls by `dimensionMode` (`area`, `linear`, `wall`, `room`, `item`, `roof`, `none`). Roof mode includes pitch, material and condition with live plan-area versus roof-surface calculations.
- **Project Scope vs Category Scope:** Step 2 is clearly the global Project Scope. Each category/trade has its own customer-facing Category Scope in Details with per-category polish and reset.
- **Rate Transparency:** Parametric units now expose automatic inclusions/exclusions by category. BoQ editor, Customer View and PDF output show concise included/excluded work notes.
- **Expanded Editable Rate Library:** Parametric defaults were expanded for roofing, structural, internal walls, decking, fencing, concreting, landscaping, rendering, cladding, ceilings, demolition, paving and pergola while keeping rates as editable defaults.
- **Smart Item Selection:** `smartItemSelector.ts` adds reusable contextual trade chains and BoQ selection for bathroom/wet-area, garage conversion, fencing, decking, roofing, kitchen, laundry, toilet/WC, pools, pergola, retaining walls, underpinning, steel framing, second storey, granny flat, multi-unit, cladding/rendering and glass splashback scenarios. Glass is split into `windowsDoors`, `showerScreens`, `mirrors` and `glassSplashbacks`.
- **Dimension Propagation:** dimension changes now flow through `dimensionPropagation.ts`, mapping area, wall, linear, roof and package quantities into related scopes and updating parametric BoQ quantities. Internal self-test coverage exists for retaining wall, pitched roof and garage conversion propagation.
- **Estimator Review Flags:** high-risk scopes now show non-blocking warnings for engineering review, permits, site inspection, supplier/subcontractor quotes, provisional/high-value scopes and missing quantities. Flags appear in Pricing, Builder View and PDF.

## Not Yet Implemented
- Full trade-by-trade enrichment pass for every category
- Full Rawlinsons or QS-grade rate audit
- UI-level QA for builder workflow
- Firebase Firestore
- Authentication
- Customer Portal

See 13-phase-2-rollout.md for the exact next steps.
